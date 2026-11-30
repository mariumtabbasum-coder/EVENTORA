"""
EVENTORA – Full-Service Event Management, Design & Production Agency
Python Flask Backend Server
"""

import argparse
import json
import os
import re
import sys
import threading
import uuid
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

# Thread lock prevents concurrent JSON write corruption
_data_lock = threading.Lock()

NAME_REGEX = re.compile(r"^[A-Za-zÀ-ÖØ-öø-ÿ\s.'-]{2,80}$")
EMAIL_REGEX = re.compile(r"^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$")
PHONE_REGEX = re.compile(r"^\d{11}$")

ALLOWED_EVENT_TYPES = {
    "Wedding",
    "Engagement",
    "Mehndi / Baraat / Walima",
    "Corporate Event",
    "Birthday",
    "Product Launch",
    "Private Party",
    "Exhibition",
    "Other",
}

ALLOWED_PACKAGES = {
    "Essential Planning",
    "Signature Events",
    "Luxury Experience",
    "Custom Bespoke Proposal",
}

ALLOWED_BUDGETS = {
    "PKR 500,000 – 1,500,000",
    "PKR 1,500,000 – 3,500,000",
    "PKR 3,500,000 – 7,500,000",
    "PKR 7,500,000+",
    "Custom Budget",
}


def _safe_data_path(filename: str) -> str:
    """Confine resolved JSON paths strictly inside DATA_DIR."""
    candidate = os.path.realpath(os.path.join(DATA_DIR, filename))
    if not candidate.startswith(DATA_DIR + os.sep):
        raise ValueError("Invalid data file path.")
    return candidate


def read_json_file(filename: str):
    """Read and parse a JSON array from static/data."""
    filepath = _safe_data_path(filename)
    if not os.path.exists(filepath):
        return []
    with open(filepath, "r", encoding="utf-8") as f:
        return json.load(f)


def write_json_file(filename: str, payload) -> None:
    """Atomically write JSON data to static/data."""
    filepath = _safe_data_path(filename)
    tmp_path = f"{filepath}.{uuid.uuid4().hex}.tmp"
    with open(tmp_path, "w", encoding="utf-8") as f:
        json.dump(payload, f, indent=2, ensure_ascii=False)
    os.replace(tmp_path, filepath)


def _clean_text(value, max_len: int = 500) -> str:
    """Sanitize incoming string input."""
    if not isinstance(value, str):
        return ""
    return value.strip()[:max_len]


@app.route("/", methods=["GET"])
def home():
    """Serve the EVENTORA Full-Service Event Management Agency experience."""
    return render_template("index.html")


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
                if str(prj.get("category", "")).lower() == category.lower()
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


@app.route("/api/inquiries", methods=["POST"])
def submit_inquiry():
    """Validate and save a multi-step event inquiry / quotation request."""
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({"success": False, "message": "Invalid inquiry payload."}), 400

    full_name = _clean_text(data.get("fullName"), 120)
    email = _clean_text(data.get("email"), 160).lower()
    phone = _clean_text(data.get("phone"), 32)
    event_type = _clean_text(data.get("eventType"), 60)
    event_date = _clean_text(data.get("eventDate"), 40)
    location = _clean_text(data.get("location"), 140)
    guests = _clean_text(data.get("guests"), 40)
    preferred_package = _clean_text(data.get("preferredPackage"), 60)
    estimated_budget = _clean_text(data.get("estimatedBudget"), 80)
    custom_budget = _clean_text(data.get("customBudget"), 80)
    event_theme = _clean_text(data.get("eventTheme"), 120)
    venue_status = _clean_text(data.get("venueStatus"), 80)
    additional_details = _clean_text(data.get("additionalDetails"), 2500)

    raw_services = data.get("servicesRequired", [])
    if isinstance(raw_services, list):
        services_required = [_clean_text(str(item), 80) for item in raw_services if _clean_text(str(item), 80)][:12]
    else:
        services_required = []

    errors = {}
    if not NAME_REGEX.match(full_name) or sum(ch.isalpha() for ch in full_name) < 2:
        errors["fullName"] = "Please enter a valid name using letters only (numbers are not allowed)."
    if not EMAIL_REGEX.match(email):
        errors["email"] = "Please enter a valid email address (e.g., name@example.com)."
    if not PHONE_REGEX.match(phone):
        errors["phone"] = "Please enter an exact 11-digit phone number (e.g., 03001234567)."
    if event_type not in ALLOWED_EVENT_TYPES:
        errors["eventType"] = "Please choose a valid event type."
    if len(event_date) < 4:
        errors["eventDate"] = "Please select your preferred event date."
    if len(location) < 2 or sum(ch.isalpha() for ch in location) < 2:
        errors["location"] = "Please enter a valid city or venue location."
    if not guests:
        errors["guests"] = "Please enter your estimated guest count."
    if preferred_package and preferred_package not in ALLOWED_PACKAGES:
        errors["preferredPackage"] = "Please select a valid planning package."
    if estimated_budget and estimated_budget not in ALLOWED_BUDGETS:
        errors["estimatedBudget"] = "Please select a valid budget tier."
    if estimated_budget == "Custom Budget" and len(custom_budget) < 2:
        errors["customBudget"] = "Please specify your custom budget range."
    if len(services_required) == 0:
        errors["servicesRequired"] = "Please select at least one service required."

    if errors:
        return jsonify({
            "success": False,
            "message": "Please review the highlighted inquiry fields.",
            "errors": errors,
        }), 400

    final_budget = custom_budget if estimated_budget == "Custom Budget" else estimated_budget

    try:
        with _data_lock:
            inquiries = read_json_file("inquiries.json")
            if not isinstance(inquiries, list):
                inquiries = []

            reference_id = f"INQ-{datetime.now(timezone.utc).strftime('%y%m')}-{uuid.uuid4().hex[:6].upper()}"
            record = {
                "referenceId": reference_id,
                "fullName": full_name,
                "email": email,
                "phone": phone,
                "eventType": event_type,
                "eventDate": event_date,
                "location": location,
                "guests": guests,
                "preferredPackage": preferred_package or "Custom Bespoke Proposal",
                "estimatedBudget": final_budget or "To be discussed during consultation",
                "eventTheme": event_theme or "Tailored studio recommendation",
                "venueStatus": venue_status or "Exploring venues",
                "servicesRequired": services_required,
                "additionalDetails": additional_details,
                "submittedAt": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
            }
            inquiries.append(record)
            write_json_file("inquiries.json", inquiries)

        return jsonify({
            "success": True,
            "message": "Your event inquiry has been recorded. Our planning studio will respond with a tailored consultation proposal.",
            "inquiry": record,
        }), 201
    except Exception:
        return jsonify({
            "success": False,
            "message": "Unable to submit your inquiry right now.",
        }), 500


@app.route("/api/contact", methods=["POST"])
def submit_contact():
    """Validate and save a general consultation or contact message."""
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({"success": False, "message": "Invalid request payload."}), 400

    name = _clean_text(data.get("name"), 120)
    email = _clean_text(data.get("email"), 160).lower()
    phone = _clean_text(data.get("phone"), 32)
    event_type = _clean_text(data.get("eventType"), 80)
    preferred_date = _clean_text(data.get("preferredDate"), 40)
    message = _clean_text(data.get("message"), 2000)

    errors = {}
    if not NAME_REGEX.match(name) or sum(ch.isalpha() for ch in name) < 2:
        errors["name"] = "Please enter a valid name using letters only (numbers are not allowed)."
    if not EMAIL_REGEX.match(email):
        errors["email"] = "Please enter a valid email address (e.g., name@example.com)."
    if not PHONE_REGEX.match(phone):
        errors["phone"] = "Please enter an exact 11-digit phone number (e.g., 03001234567)."
    if len(event_type) < 2:
        errors["eventType"] = "Please choose an event type."
    if len(message) < 10:
        errors["message"] = "Please share a few details about your event (at least 10 characters)."

    if errors:
        return jsonify({
            "success": False,
            "message": "Please complete the required consultation fields.",
            "errors": errors,
        }), 400

    try:
        with _data_lock:
            messages = read_json_file("contact_messages.json")
            if not isinstance(messages, list):
                messages = []

            inquiry_id = f"CON-{uuid.uuid4().hex[:8].upper()}"
            messages.append({
                "id": inquiry_id,
                "name": name,
                "email": email,
                "phone": phone,
                "eventType": event_type,
                "preferredDate": preferred_date,
                "message": message,
                "submittedAt": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
            })
            write_json_file("contact_messages.json", messages)

        return jsonify({
            "success": True,
            "message": "Your consultation request has been received. Our studio team will be in touch within one business day.",
            "inquiryId": inquiry_id,
        }), 201
    except Exception:
        return jsonify({
            "success": False,
            "message": "Unable to submit your consultation request right now.",
        }), 500


@app.route("/api/newsletter", methods=["POST"])
def subscribe_newsletter():
    """Validate and save a newsletter subscriber."""
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({"success": False, "message": "Invalid request payload."}), 400

    email = _clean_text(data.get("email"), 160).lower()
    if not EMAIL_REGEX.match(email):
        return jsonify({
            "success": False,
            "message": "Please enter a valid email address.",
        }), 400

    try:
        with _data_lock:
            subscribers = read_json_file("newsletter_subscribers.json")
            if not isinstance(subscribers, list):
                subscribers = []

            if any(isinstance(sub, dict) and sub.get("email") == email for sub in subscribers):
                return jsonify({
                    "success": True,
                    "alreadySubscribed": True,
                    "message": "You are already subscribed to the Eventora seasonal journal.",
                }), 200

            subscribers.append({
                "id": f"SUB-{uuid.uuid4().hex[:8].upper()}",
                "email": email,
                "subscribedAt": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
            })
            write_json_file("newsletter_subscribers.json", subscribers)

        return jsonify({
            "success": True,
            "alreadySubscribed": False,
            "message": "Subscribed. Seasonal styling notes and studio lookbooks will arrive in your inbox.",
        }), 201
    except Exception:
        return jsonify({
            "success": False,
            "message": "Unable to subscribe right now.",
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
