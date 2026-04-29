from flask import Flask
from config import Config
from app.database.db import db
from flask_cors import CORS

# Import models BEFORE create_all()
from app.models.user_model import User
from app.models.scan_model import Scan
from app.models.port_model import Port

from app.routes.auth_routes import auth_bp
from app.routes.scan_routes import scan_bp


def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    # Enable CORS HERE ✅
    CORS(app)

    db.init_app(app)

    app.register_blueprint(auth_bp)
    app.register_blueprint(scan_bp)

    return app


app = create_app()

# Create tables AFTER app is created
with app.app_context():
    print("Models loaded:", db.metadata.tables.keys())
    db.create_all()


if __name__ == "__main__":
    app.run(debug=True)