# EVENTORA — Full-Service Event Management & Design Agency

*"Your Vision. Our Creation. An Unforgettable Experience."*

EVENTORA is a full-service event planning, event design, coordination, and production agency platform built with **HTML5**, **CSS3**, **Vanilla JavaScript**, **Bootstrap 5**, **jQuery**, **JSON**, **XML**, and **Python Flask**.

## Project Structure

```text
Eventora/
├── app.py
├── .pydeps/
├── README.md
├── templates/
│   └── index.html
└── static/
    ├── css/
    │   └── style.css
    ├── js/
    │   └── app.js
    ├── images/
    └── data/
        ├── services.json
        ├── projects.json
        ├── packages.json
        ├── testimonials.json
        ├── team.json
        ├── inquiries.json
        ├── contact_messages.json
        └── newsletter_subscribers.json
```

## Key Features & Sections

- **Editorial Studio Hero**: Layered warm champagne & ivory aesthetic (`#E8D8C3`, `#F8F5F0`, `#211C1A`, `#743D4B`, `#C9A7A2`) with overlapping floral & reception photography and quick entry into Services or the Inquiry Builder.
- **Event Management Services**: Six curated practice areas (Weddings & Celebrations, Corporate Events, Birthday & Private Events, Product Launches & Brand Events, Exhibitions & Special Events, Event Production & Decor) with interactive inquiry prefill.
- **Portfolio Showcase & XML Feed**: Filterable portfolio across Weddings, Corporate, Private Celebrations, Brand Events, and Exhibitions, plus rich project detail modals and a structured `/api/projects.xml` export.
- **Featured Case Study — The Ivory Wedding**: Editorial magazine storytelling highlighting vision, floral design, table styling, lighting, and hospitality coordination.
- **Planning Process & Interactive Moodboard**: Six-step studio methodology alongside an interactive concept switcher (*Imagine Your Event*) displaying color palettes, florals, lighting, and venue styling.
- **Event Packages & Multi-Step Inquiry Builder**: Custom-quote packages (`Essential Planning`, `Signature Events`, `Luxury Experience`) linked to a validated multi-step Event Inquiry & Quotation Builder persisted to `/api/inquiries`.
- **About, Demo Team, Demo Client Reviews, Gallery, FAQ & Consultation**: Editorial brand story, team profiles, client testimonials slider, masonry gallery with lightbox, jQuery FAQ accordion, consultation form (`/api/contact`), and newsletter dispatch (`/api/newsletter`).

## Running Locally

Flask dependencies are bundled in `.pydeps/` so no separate `pip3` installation is required:

```bash
python3 app.py --port 3000 --host 0.0.0.0
```
