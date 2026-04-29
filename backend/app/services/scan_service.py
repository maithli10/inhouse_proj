import subprocess
from datetime import datetime
from app.database.db import db
from app.models.scan_model import Scan
from app.models.port_model import Port
from concurrent.futures import ThreadPoolExecutor, as_completed


def discover_devices(subnet):

    print("\nStarting device discovery...\n")

    result = subprocess.run(
        ["nmap", "-sn", subnet],
        capture_output=True,
        text=True
    )

    output = result.stdout
    devices = []

    for line in output.split("\n"):

        if "Nmap scan report for" in line:
            ip = line.split(" ")[-1]
            devices.append(ip)

    print("Discovered devices:", devices)
    print("Total devices found:", len(devices), "\n")

    return devices

def scan_single_device(device_ip):
    results = []

    print(f"Scanning device: {device_ip}")

    # FAST SCAN
    fast_scan = subprocess.run(
        ["nmap", "-F", device_ip],
        capture_output=True,
        text=True
    )

    if "open" not in fast_scan.stdout:
        print("No open ports on", device_ip)
        return results

    print("Open ports → deep scan:", device_ip)

    # DEEP SCAN
    deep_scan = subprocess.run(
        ["nmap", "-sV", device_ip],
        capture_output=True,
        text=True
    )

    output = deep_scan.stdout

    for line in output.split("\n"):
        if "/tcp" in line and "open" in line:
            try:
                parts = line.split()

                if len(parts) >= 3:
                    port_number = int(parts[0].split("/")[0])
                    state = parts[1]
                    service = parts[2]

                    version = ""
                    if len(parts) > 3:
                        version = " ".join(parts[3:])

                    results.append({
                        "device_ip": device_ip,
                        "port": port_number,
                        "service": service,
                        "version": version,
                        "state": state
                    })

            except:
                continue

    return results


def run_nmap_scan(app, scan_id, target_ip):

    with app.app_context():

        try:

            # Detect if input is subnet or single IP
            if "/" in target_ip:
                devices = discover_devices(target_ip)
            else:
                devices = [target_ip]

            

            # -------------------------------
            # SCAN LIMIT PROTECTION
            # -------------------------------

            MAX_DEVICES = 50

            if len(devices) > MAX_DEVICES:
                print(f"Large network detected ({len(devices)} devices).")
                print(f"Limiting scan to first {MAX_DEVICES} devices.")
                devices = devices[:MAX_DEVICES]

            scan = Scan.query.get(scan_id)
            scan.total_devices = len(devices)
            scan.scanned_devices = 0
            db.session.commit()    

            print("\nStarting parallel scanning...\n")

            all_results = []

            with ThreadPoolExecutor(max_workers=5) as executor:

                futures = [executor.submit(scan_single_device, ip) for ip in devices]

                scan = Scan.query.get(scan_id)

                for future in as_completed(futures):
                    try:
                        device_results = future.result()
                        all_results.extend(device_results)

                        scan.scanned_devices += 1
                        db.session.commit()
                    except Exception as e:
                        print(f"Error scanning device: {e}")
                        scan.scanned_devices +=1
                        db.session.commit()    



            print("\nSaving results to database...\n")

            for result in all_results:

                existing = Port.query.filter_by(
                    scan_id=scan_id,
                    device_ip=result["device_ip"],
                    port_number=result["port"]
                ).first()

                if existing:
                    continue

                new_port = Port(
                    scan_id=scan_id,
                    device_ip=result["device_ip"],
                    port_number=result["port"],
                    service=result["service"],
                    version=result["version"],
                    state=result["state"]
                )

                db.session.add(new_port)

            # Save all ports
            db.session.commit()

            # Mark scan completed
            scan = Scan.query.get(scan_id)
            scan.status = "completed"
            scan.completed_at = datetime.utcnow()

            db.session.commit()

            print("\nSCAN COMPLETED SUCCESSFULLY\n")

        except Exception as e:

            print("\nSCAN FAILED:", e)

            scan = Scan.query.get(scan_id)
            scan.status = "failed"

            db.session.commit()