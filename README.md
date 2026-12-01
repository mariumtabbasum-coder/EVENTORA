# EVENTORA — Full-Service Event Management & Design Agency

*"Your Vision. Our Creation. An Unforgettable Experience."*

EVENTORA is a full-service event planning, event design, coordination, and production agency website built with **HTML5**, **CSS3**, **Vanilla JavaScript**, **Bootstrap 5**, **jQuery**, **JSON**, **XML**, and **basic Python Flask** — with **zero external databases or secret environment variables required**.

## Project Structure

```text
Eventora/
├── api/
│   └── index.py               # Vercel Python serverless WSGI entrypoint
├── app.py                     # Minimal Flask server for templates, JSON catalogs & XML feed
├── vercel.json                # Zero-config Vercel Python + static routing config
├── .env.example               # Notes zero-config setup (no secrets required)
├── .pydeps/                   # Bundled Flask dependencies (no pip install needed)
├── templates/
│   └── index.html             # Editorial agency HTML template
└── static/
    ├── css/
    │   └── style.css          # Editorial design system & responsive breakpoints
    ├── js/
    │   └── app.js             # Interactive UI, client validation, localStorage demo forms & social config
    ├── images/                # Curated portfolio, gallery, service & team imagery
    └── data/
        ├── services.json
        ├── projects.json      # 18 portfolio case studies across 5 categories
        ├── packages.json
        ├── testimonials.json
        └── team.json
```

## Key Features & Sections

- **Editorial Studio Hero**: Warm champagne & soft ivory aesthetic (`#E8D8C3`, `#F8F5F0`, `#211C1A`, `#743D4B`, `#C9A7A2`) with overlapping floral & reception photography.
- **Event Management Services**: Six curated practice areas (*Weddings & Celebrations*, *Corporate Events*, *Birthday & Private Events*, *Product Launches & Brand Events*, *Exhibitions & Special Events*, *Event Production & Decor*) with interactive inquiry prefill.
- **Expanded Event Portfolio (18 Case Studies)**: Filterable portfolio across *All*, *Weddings*, *Corporate*, *Private Celebrations*, *Brand Events*, and *Exhibitions*, with rich project detail modals and distinct photography for every card.
- **Featured Case Study — The Ivory Wedding**: Editorial storytelling highlighting vision, floral design, table styling, lighting, and hospitality coordination.
- **Planning Process & Interactive Moodboard**: Six-step studio methodology alongside an interactive concept switcher (*Imagine Your Event*).
- **Event Management Packages**: Custom-quote packages (*Essential Planning*, *Signature Events*, *Luxury Experience*) linked directly to the 4-step Event Inquiry & Quotation Builder.
- **Frontend Demo Forms (`localStorage`)**:
  - **Event Inquiry Wizard (`#eventInquiryForm`)**: 4-step validated brief builder saving demo records to `localStorage` (`eventora_demo_inquiries`).
  - **Consultation Form (`#contactConsultationForm`)**: Validated consultation note form saving demo records to `localStorage` (`eventora_demo_contacts`).
  - **Seasonal Journal Newsletter (`#newsletterForm`)**: Email validation, duplicate-entry detection, and demo storage in `localStorage` (`eventora_demo_newsletter`).
  - No fake email delivery claims and no external database keys needed.

## Running Locally

Flask dependencies are bundled in `.pydeps/` so you can run locally right away:

```bash
python3 app.py --port 3000 --host 0.0.0.0
```

Visit `http://localhost:3000`.

## Zero-Config Vercel Deployment

EVENTORA requires **no environment variables, secret keys, Upstash Redis, Vercel KV, or Supabase configuration**:

1. Push or import this repository in Vercel.
2. Skip adding any environment variables — none are needed.
3. `vercel.json` serves `/static/*` assets directly and routes page/catalog requests through `api/index.py` -> `app.py`.
4. All form submissions operate cleanly in the browser using `localStorage` for demonstration purposes.

## Social Media Links Configuration

Footer social icons are centrally configured in `SOCIAL_LINKS_CONFIG` at the top of `static/js/app.js`. Replace the placeholder URLs with your agency links, or set any entry's `url` to `""` to hide that icon.
