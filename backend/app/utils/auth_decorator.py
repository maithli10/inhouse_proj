from functools import wraps
from flask import request, jsonify, current_app
import jwt


def token_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):

        token = None

        # Token sent in Authorization header
        if "Authorization" in request.headers:
            auth_header = request.headers.get("Authorization")

        if not auth_header:
         return jsonify({"error": "Authorization header missing"}), 401

        parts = auth_header.split(" ")

        if len(parts) != 2:
         return jsonify({"error": "Invalid Authorization header format"}), 401

        token = parts[1]

        if not token:
            return jsonify({"error": "Token is missing"}), 401

        try:
            data = jwt.decode(
                token,
                current_app.config["SECRET_KEY"],
                algorithms=["HS256"]
            )
        except jwt.ExpiredSignatureError:
            return jsonify({"error": "Token expired"}), 401
        except jwt.InvalidTokenError:
            return jsonify({"error": "Invalid token"}), 401

        return f(*args, **kwargs)

    return decorated
