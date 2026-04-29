from app.database.db import db

class Port(db.Model):

    __tablename__ = "ports"

    id = db.Column(db.Integer, primary_key=True)

    scan_id = db.Column(db.Integer, db.ForeignKey("scans.id"))

    device_ip = db.Column(db.String(50))

    port_number = db.Column(db.Integer)

    service = db.Column(db.String(50))

    version = db.Column(db.String(200))

    state = db.Column(db.String(20))
    
