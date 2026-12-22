"""Static server with SPA-style .html fallback for LAMPTETIAS site.

Usage: python run.py [port]   (default port 8099)
"""
import os
import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

class FallbackHandler(SimpleHTTPRequestHandler):
    def do_GET(self):
        # Strip query string and fragment
        path = self.path.split('?')[0].split('#')[0]
        filepath = self.translate_path(path)
        # If exact path not found and candidate .html exists, serve that
        if not os.path.exists(filepath):
            cand = os.path.join(os.getcwd(), path.lstrip('/') + '.html')
            if os.path.isfile(cand):
                self.path = path + '.html'
        return super().do_GET()

if __name__ == '__main__':
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8099
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    httpd = ThreadingHTTPServer(('0.0.0.0', port), FallbackHandler)
    print(f'Serving on http://localhost:{port}')
    print('Press Ctrl+C to stop.')
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print('\nStopped.')
        httpd.server_close()
