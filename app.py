
from flask import Flask, jsonify, render_template, request
from threading import Lock

app = Flask(__name__)

table_status = {
    "T1": "free",
    "T2": "free",
    "T3": "free",
    "T4": "free",
    "T5": "free",
    "T6": "free"
}

status_lock = Lock()

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/api/status")
def status():
    with status_lock:
        return jsonify(table_status)

@app.route("/api/update", methods=["POST"])
def update_status():
    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({"error": "invalid data"}), 400

    with status_lock:
        for table in table_status:
            if data.get(table) in ["free", "occupied"]:
                table_status[table] = data[table]

        result = table_status.copy()

    return jsonify({"success": True, "tables": result})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
