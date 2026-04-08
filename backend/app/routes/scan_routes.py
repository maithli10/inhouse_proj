from flask import Blueprint, request, jsonify
from app.database.db import db
from app.models.scan_model import Scan
from app.utils.auth_decorator import token_required
from app.services.scan_service import run_nmap_scan
import threading
from flask import current_app
from app.models.port_model import Port
from app.services.device_fingerprint import identify_device
from app.services.cve_service import get_cve_for_service
from app.services.risk_service import calculate_risk
from app.services.recommendation_service import get_recommendations

scan_bp = Blueprint("scan", __name__)


@scan_bp.route("/start-scan", methods=["POST"])
#@token_required
def start_scan():

    data = request.get_json()
    target_ip = data.get("target_ip")

    if not target_ip:
        return jsonify({"error": "Target IP required"}), 400

    # Create scan record
    new_scan = Scan(
        user_id=1,  # for now hardcoded
        target_ip=target_ip,
        status="running"
    )

    db.session.add(new_scan)
    db.session.commit()

    # Start background thread
    thread = threading.Thread(
    target=run_nmap_scan,
    args=(current_app._get_current_object(), new_scan.id, target_ip)
)
    thread.start()

    return jsonify({
        "message": "Scan started",
        "scan_id": new_scan.id
    }), 202

# SCAN STATUS ROUTE
@scan_bp.route("/scan-status/<int:scan_id>", methods=["GET"])
#@token_required
def scan_status(scan_id):

    scan = Scan.query.get(scan_id)

    if not scan:
        return jsonify({"error": "Scan not found"}), 404

    progress = "0/0"

    if scan.total_devices:
        progress = f"{scan.scanned_devices}/{scan.total_devices}"

    return jsonify({
    "scan_id": scan.id,
    "target_ip": scan.target_ip,
    "status": scan.status,
    "progress": progress,
    "started_at": scan.created_at,
    "completed_at": scan.completed_at
})

@scan_bp.route("/scan-results/<int:scan_id>", methods=["GET"])
#@token_required
def scan_results(scan_id):

    scan = Scan.query.get(scan_id)

    if not scan:
        return jsonify({"error": "Scan not found"}), 404

    ports = Port.query.filter_by(scan_id=scan_id).all()

    # Group ports by device
    devices = {}

    for port in ports:

        ip = port.device_ip

        if ip not in devices:
            devices[ip] = []

        devices[ip].append({
            "port": port.port_number,
            "service": port.service,
            "version": port.version,
            "state": port.state
        })

    # ✅ INSIDE FUNCTION
    device_results = []

    for ip, ports in devices.items():

        all_vulnerabilities = []

        for port in ports:

            vulnerabilities = get_cve_for_service(
                port["service"],
                port["version"] or ""
            )

            port["vulnerabilities"] = vulnerabilities

            recommendations = get_recommendations(
                port["service"],
                port["port"],
                vulnerabilities
            )

            port["recommendations"] = recommendations

            all_vulnerabilities.extend(vulnerabilities)

        fingerprint = identify_device(ports)

        # ✅ Calculate real risk based on vulnerabilities
        risk_level = calculate_risk(all_vulnerabilities)

        device_results.append({
                                "device_ip": ip,
                                "device_type": fingerprint["device_type"],
                                "risk_level": risk_level,
                                "total_vulnerabilities": len(all_vulnerabilities),
                                "ports": ports
                                })

    # ✅ RETURN OUTSIDE LOOP
    return jsonify({
        "scan_id": scan.id,
        "target_ip": scan.target_ip,
        "devices": device_results
    })