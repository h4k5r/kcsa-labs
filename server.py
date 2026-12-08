#!/usr/bin/env python3
"""Lightweight static HTTP server for the KCSA Mock Exam Simulator."""

import functools
import http.server
import os
import socketserver
import sys

PORT = int(os.environ.get("PORT", "8080"))
DIRECTORY = os.path.dirname(os.path.abspath(__file__))


class ReusableTCPServer(socketserver.TCPServer):
    allow_reuse_address = True


def main() -> None:
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=DIRECTORY)
    with ReusableTCPServer(("0.0.0.0", PORT), handler) as httpd:
        print(f"KCSA Quiz App hosted at http://localhost:{PORT}", flush=True)
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nShutting down server.", flush=True)
            sys.exit(0)


if __name__ == "__main__":
    main()
