"""
EVENTORA – Full-Service Event Management, Design & Production Agency
Basic Python Flask Server (Local & Zero-Config Vercel Compatible)
"""

import argparse
import json
import os
import sys
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from xml.dom import minidom

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
PYDEPS_DIR = os.path.join(BASE_DIR, ".pydeps")
if os.path.isdir(PYDEPS_DIR) and PYDEPS_DIR not in sys.path:
    sys.path.insert(0, PYDEPS_DIR)

from flask import Flask, Response, jsonify, render_template, request

DATA_DIR = os.path.realpath(os.path.join(BASE_DIR, "static", "data"))

app = Flask(
    __name__,
    template_folder=os.path.join(BASE_DIR, "templates"),
    static_folder=os.path.join(BASE_DIR, "static"),
)


def _safe_path_in_dir(base_dir: str, filename: str) -> str:
    """Confine resolved JSON paths strictly inside base_dir."""
    candidate = os.path.realpath(os.path.join(base_dir, filename))
    if not candidate.startswith(base_dir + os.sep):
        raise ValueError("Invalid data file path.")
    return candidate


def read_json_file(filename: str):
    """Read and parse a bundled static JSON catalog file from static/data."""
    filepath = _safe_path_in_dir(DATA_DIR, filename)
    if not os.path.exists(filepath):
        return []
    with open(filepath, "r", encoding="utf-8") as f:
        return json.load(f)


@app.route("/", methods=["GET"])
def home():
    """Serve the EVENTORA Full-Service Event Management Agency experience."""
    return render_template("index.html")


@app.route("/api/health", methods=["GET"])
def health_check():
    """Return runtime status for the simplified Flask app."""
    return jsonify({
        "status": "ok",
        "mode": "frontend-demo",
        "externalDatabaseRequired": False,
    }), 200


@app.route("/api/services", methods=["GET"])
def get_services():
    """Return the agency's event management services."""
    try:
        services = read_json_file("services.json")
        return jsonify({"success": True, "count": len(services), "services": services}), 200
    except Exception:
        return jsonify({
            "success": False,
            "message": "Unable to load services right now.",
        }), 500


@app.route("/api/projects", methods=["GET"])
def get_projects():
    """Return portfolio projects with optional category filter."""
    try:
        projects = read_json_file("projects.json")
        category = request.args.get("category", "").strip()
        if category and category.lower() != "all":
            projects = [
                prj for prj in projects
                if str(prj.get("category", "")).strip().lower() == category.lower()
            ]
        return jsonify({"success": True, "count": len(projects), "projects": projects}), 200
    except Exception:
        return jsonify({
            "success": False,
            "message": "Unable to load portfolio projects right now.",
        }), 500


@app.route("/api/projects.xml", methods=["GET"])
def get_projects_xml():
    """Dynamically build and return a valid XML portfolio feed using xml.etree.ElementTree."""
    try:
        projects = read_json_file("projects.json")
        root = ET.Element("portfolio")
        root.set("agency", "EVENTORA")
        root.set("tagline", "Your Vision. Our Creation. An Unforgettable Experience.")
        root.set("generatedAt", datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"))

        for prj in projects:
            proj_el = ET.SubElement(root, "project")
            proj_el.set("id", str(prj.get("id", "")))
            proj_el.set("category", str(prj.get("category", "")))

            ET.SubElement(proj_el, "title").text = str(prj.get("title", ""))
            ET.SubElement(proj_el, "eventType").text = str(prj.get("eventType", ""))
            ET.SubElement(proj_el, "location").text = str(prj.get("location", ""))
            ET.SubElement(proj_el, "concept").text = str(prj.get("concept", ""))
            ET.SubElement(proj_el, "designInspiration").text = str(prj.get("designInspiration", ""))
            ET.SubElement(proj_el, "decor").text = str(prj.get("decor", ""))
            ET.SubElement(proj_el, "lighting").text = str(prj.get("lighting", ""))
            ET.SubElement(proj_el, "coordination").text = str(prj.get("coordination", ""))

        raw_xml = ET.tostring(root, encoding="utf-8")
        pretty_xml = minidom.parseString(raw_xml).toprettyxml(indent="  ", encoding="utf-8")
        return Response(pretty_xml, status=200, mimetype="application/xml; charset=utf-8")
    except Exception:
        return Response(
            '<?xml version="1.0" encoding="utf-8"?><error>Unable to generate portfolio XML feed.</error>',
            status=500,
            mimetype="application/xml; charset=utf-8",
        )


@app.route("/api/packages", methods=["GET"])
def get_packages():
    """Return event planning packages."""
    try:
        packages = read_json_file("packages.json")
        return jsonify({"success": True, "count": len(packages), "packages": packages}), 200
    except Exception:
        return jsonify({
            "success": False,
            "message": "Unable to load packages right now.",
        }), 500


@app.route("/api/testimonials", methods=["GET"])
def get_testimonials():
    """Return client testimonials."""
    try:
        testimonials = read_json_file("testimonials.json")
        return jsonify({"success": True, "count": len(testimonials), "testimonials": testimonials}), 200
    except Exception:
        return jsonify({
            "success": False,
            "message": "Unable to load testimonials right now.",
        }), 500


@app.route("/api/team", methods=["GET"])
def get_team():
    """Return agency team profiles."""
    try:
        team = read_json_file("team.json")
        return jsonify({"success": True, "count": len(team), "team": team}), 200
    except Exception:
        return jsonify({
            "success": False,
            "message": "Unable to load team profiles right now.",
        }), 500


@app.errorhandler(404)
def not_found(_err):
    if request.path.startswith("/api/"):
        return jsonify({"success": False, "message": "Endpoint not found."}), 404
    return render_template("index.html"), 200


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Run EVENTORA Flask server")
    parser.add_argument("--host", default=os.environ.get("HOST", "0.0.0.0"))
    parser.add_argument("--port", type=int, default=int(os.environ.get("PORT", 3000)))
    args, _unknown = parser.parse_known_args()
    app.run(host=args.host, port=args.port, debug=False)
