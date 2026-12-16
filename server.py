from http.server import HTTPServer, SimpleHTTPRequestHandler

PORT = 8000

class VerboseHTTPRequestHandler(SimpleHTTPRequestHandler):
    def do_GET(self):
        print("\n--- INCOMING GET REQUEST ---")
        print(f"Path: {self.path}")
        print("Headers:\n" + str(self.headers).strip())
        print("----------------------------\n")
        # Proceed with default file serving
        super().do_GET()

    def do_HEAD(self):
        print("\n--- INCOMING HEAD REQUEST ---")
        print(f"Path: {self.path}")
        print("Headers:\n" + str(self.headers).strip())
        print("-----------------------------\n")
        super().do_HEAD()

if __name__ == "__main__":
    with HTTPServer(("", PORT), VerboseHTTPRequestHandler) as httpd:
        print(f"Serving files at http://localhost:{PORT} (with header logging)")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nShutting down server.")

