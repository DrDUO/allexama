"""Re-render the diagram and screenshot PNGs from the HTML sources in this folder.
Usage:  pip install playwright && playwright install chromium
        python render.py architecture-3d framework-3d student-3d lecturer-3d
"""
import os, sys
from playwright.sync_api import sync_playwright
here = os.path.dirname(os.path.abspath(__file__)); out = os.path.dirname(here)
names = sys.argv[1:] or ['architecture-3d', 'framework-3d', 'student-3d', 'lecturer-3d']
with sync_playwright() as p:
    b = p.chromium.launch(args=['--allow-file-access-from-files'])
    for n in names:
        pg = b.new_page(viewport={'width': 1920, 'height': 1080}, device_scale_factor=1.5)
        pg.goto('file://' + os.path.join(here, n + '.html')); pg.wait_for_timeout(900)
        pg.screenshot(path=os.path.join(out, n + '.png')); print('rendered', n); pg.close()
    b.close()
