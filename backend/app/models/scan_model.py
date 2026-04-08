from app.database.db import db
from datetime import datetime


class Scan(db.Model):
    __tablename__ = "scans"

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, nullable=False)
    target_ip = db.Column(db.String(50), nullable=False)
    status = db.Column(db.String(50), default="running")
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    completed_at = db.Column(db.DateTime, nullable=True)
    total_devices = db.Column(db.Integer, default=0)
    scanned_devices = db.Column(db.Integer, default=0)