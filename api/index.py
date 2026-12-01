"""Vercel Python serverless entrypoint exposing the Flask WSGI app."""

from app import app

__all__ = ["app"]
