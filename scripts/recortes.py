"""Recortes de la escuela para las tarjetas de celular. Uso: python scripts/recortes.py (necesita Chrome y Pillow)."""
import pathlib, subprocess, tempfile
from PIL import Image

RAIZ = pathlib.Path(__file__).resolve().parent.parent / 'public' / 'escuela'
CHROME = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
ESCALA = 2
# nombre: x, y, ancho, alto en unidades del dibujo (el dibujo empieza en x = -70)
RECORTES = {
    'campus': (350, 90, 400, 192),
    'orientacion': (500, 535, 390, 187),
    'noticias': (-62, 215, 330, 158),
    'biblioteca': (735, 215, 400, 192),
}

with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
    tmp = pathlib.Path(tmp)
    html, png = tmp / 'e.html', tmp / 'e.png'
    html.write_text(f'<body style="margin:0;background:#0f1830"><img src="{(RAIZ / "escuela.svg").as_uri()}" style="display:block">', encoding='utf-8')
    subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--hide-scrollbars', f'--user-data-dir={tmp / "p"}',
                    '--window-size=1270,890', f'--force-device-scale-factor={ESCALA}', f'--screenshot={png}', html.as_uri()],
                   check=True, stderr=subprocess.DEVNULL, timeout=60)
    todo = Image.open(png).convert('RGB')
    for nombre, (x, y, w, h) in RECORTES.items():
        x += 70
        r = todo.crop(tuple(v * ESCALA for v in (x, y, x + w, y + h)))
        r.resize((760, 365), Image.LANCZOS).save(RAIZ / f'{nombre}.webp', quality=82, method=6)
