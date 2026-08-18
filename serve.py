import http.server
import socketserver

PORT = 8080


class Handler(http.server.SimpleHTTPRequestHandler):
    pass


with socketserver.TCPServer(("", PORT), Handler) as httpd:
    print(f"SERVER_READY http://localhost:{PORT}/index.html", flush=True)
    httpd.serve_forever()
