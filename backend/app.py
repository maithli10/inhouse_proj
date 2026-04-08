from flask import Flask, request
from network_discovery.scanner import discover_devices

app = Flask(__name__)

@app.route("/")
def home():
    return {"message": "Backend running successfully"}

@app.route("/discover", methods=["GET"])
def discover():
    network = request.args.get("network")
    if not network:
        return {"error": "Network range is required"}, 400

    output = discover_devices(network)
    return {"scan_output": output}

if __name__ == "__main__":
    app.run(debug=True)
