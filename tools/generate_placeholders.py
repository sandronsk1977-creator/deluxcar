"""Gera imagens provisórias premium para a DELUXCAR.

Uso: python tools/generate_placeholders.py
Requisito: pip install pillow

Substitua os arquivos gerados por fotografias reais quando estiverem disponíveis.
"""

from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
IMAGES = PUBLIC / "images"
IMAGES.mkdir(parents=True, exist_ok=True)

FONT_BOLD = "C:/Windows/Fonts/arialbd.ttf"
FONT_REG = "C:/Windows/Fonts/arial.ttf"

BLACK = "#080808"
RED = "#E50914"
GOLD = "#FFC400"
GRAY = "#A7A7A7"

CAR_BODY = "M232 472 C222 412 258 380 328 364 L422 326 C466 284 516 264 606 264 C700 264 748 288 790 328 L884 364 C948 382 972 412 960 472 L940 494 L262 494 Z"
WINDOWS = "M446 328 C482 290 526 280 606 280 C682 280 724 292 758 330 Z"


def font(size: int, bold: bool = True):
    return ImageFont.truetype(FONT_BOLD if bold else FONT_REG, size)


def make_og():
    w, h = 1200, 630
    img = Image.new("RGB", (w, h), BLACK)
    d = ImageDraw.Draw(img)

    for i in range(0, w, 10):
        d.line((i, h, i + h, 0), fill=(20, 14, 14), width=2)
    d.ellipse((760, -220, 1340, 360), fill=(92, 6, 12))
    d.ellipse((850, -150, 1290, 290), outline=(255, 196, 0), width=8)
    d.rectangle((0, 0, w, 14), fill=RED)
    d.rectangle((0, h - 14, w, h), fill=GOLD)

    d.text((78, 118), "DELUXCAR", font=font(118), fill=(255, 255, 255))
    d.text((80, 250), "FUNILARIA E PINTURA", font=font(48), fill=GOLD)
    d.text((80, 390), "Seu carro com aparência de novo.", font=font(40, False), fill=(167, 167, 167))
    d.text((80, 470), "Solicite seu orçamento pelo WhatsApp", font=font(30, False), fill=(220, 220, 220))

    img.save(IMAGES / "og-preview.jpg", quality=88)
    print("og-preview.jpg ok")


def car_group(paint_id: str, accent: str, damaged: bool) -> str:
    damage = ""
    shine = ""

    if damaged:
        damage = """
    <path d="M470 372 l34 -14 26 20 -12 38 -42 6 -18 -24 Z" fill="#242428" stroke="#8a8a8a" stroke-width="3"/>
    <path d="M820 386 l46 10 -8 26 -44 -8 Z" fill="#242428" stroke="#8a8a8a" stroke-width="3"/>
    <g stroke="#d8d8d8" stroke-opacity=".35" stroke-width="2" fill="none">
      <path d="M600 308 l18 14 -10 16 22 10"/><path d="M700 400 l30 12 -12 18"/>
    </g>
    <circle cx="497" cy="394" r="52" fill="none" stroke="#E50914" stroke-width="3" stroke-dasharray="8 10"/>
"""
    else:
        shine = """
    <path d="M262 420 C420 372 760 372 944 420 L940 462 C740 416 440 414 264 458 Z" fill="#ffffff" opacity=".10"/>
    <path d="M300 392 C460 352 740 352 900 392" stroke="#ffffff" stroke-opacity=".32" stroke-width="4" fill="none"/>
    <circle cx="300" cy="330" r="3" fill="#ffffff"/><circle cx="920" cy="348" r="4" fill="#FFC400"/>
"""

    return f"""
  <ellipse cx="600" cy="508" rx="390" ry="34" fill="#000" opacity=".65" filter="url(#soft)"/>
  <path d="{CAR_BODY}" fill="url(#{paint_id})" stroke="#050505" stroke-width="5"/>
  <path d="{WINDOWS}" fill="url(#glass)" stroke="{accent}" stroke-opacity=".4" stroke-width="3"/>
  <path d="M602 280 V330" stroke="{accent}" stroke-opacity=".35" stroke-width="3"/>
  <path d="M252 466 H948" stroke="#000" stroke-opacity=".5" stroke-width="4"/>
  {damage}{shine}
  <g>
    <circle cx="400" cy="492" r="62" fill="#070707" stroke="{accent}" stroke-width="5"/>
    <circle cx="400" cy="492" r="27" fill="#2a2a2d" stroke="#a7a7a7" stroke-opacity=".5" stroke-width="3"/>
    <circle cx="816" cy="492" r="62" fill="#070707" stroke="{accent}" stroke-width="5"/>
    <circle cx="816" cy="492" r="27" fill="#2a2a2d" stroke="#a7a7a7" stroke-opacity=".5" stroke-width="3"/>
  </g>
"""


def scene(name: str, label: str, accent: str = GOLD, damaged: bool = False, split: bool = False) -> None:
    if split:
        left = car_group("paint_dull", RED, True)
        right = car_group("paint", GOLD, False)
        cars = f"""
  <g clip-path="url(#leftHalf)">{left}</g>
  <g clip-path="url(#rightHalf)">{right}</g>
  <rect x="598" y="60" width="4" height="440" fill="{GOLD}" opacity=".9"/>
  <rect x="46" y="42" width="170" height="52" rx="8" fill="#080808" fill-opacity=".85" stroke="{RED}"/>
  <text x="62" y="76" fill="#ffffff" font-family="Arial" font-size="24" font-weight="bold">ANTES</text>
  <rect x="984" y="42" width="170" height="52" rx="8" fill="#080808" fill-opacity=".85" stroke="{GOLD}"/>
  <text x="1000" y="76" fill="#ffffff" font-family="Arial" font-size="24" font-weight="bold">DEPOIS</text>
"""
    else:
        cars = car_group("paint_dull" if damaged else "paint", accent, damaged)
        cars += f"""
  <rect x="46" y="42" width="430" height="54" rx="8" fill="#080808" fill-opacity=".85" stroke="{accent}" stroke-opacity=".7"/>
  <text x="66" y="77" fill="#ffffff" font-family="Arial" font-size="24" font-weight="bold">{label}</text>
"""

    svg = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" role="img" aria-label="{label}">
<defs>
  <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#080808"/><stop offset=".55" stop-color="#141416"/><stop offset="1" stop-color="#080808"/></linearGradient>
  <radialGradient id="spot"><stop stop-color="{accent}" stop-opacity=".26"/><stop offset="1" stop-color="{accent}" stop-opacity="0"/></radialGradient>
  <linearGradient id="paint" x1="0" y1="0" x2="0" y2="1"><stop stop-color="{accent}"/><stop offset=".42" stop-color="#4a3b00"/><stop offset="1" stop-color="#0b0b0d"/></linearGradient>
  <linearGradient id="paint_dull" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#5a5a5e"/><stop offset=".5" stop-color="#343438"/><stop offset="1" stop-color="#0b0b0d"/></linearGradient>
  <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#3a3a40"/><stop offset="1" stop-color="#0b0b0e"/></linearGradient>
  <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#171719"/><stop offset="1" stop-color="#050505"/></linearGradient>
  <filter id="soft"><feGaussianBlur stdDeviation="30"/></filter>
  <clipPath id="leftHalf"><rect x="0" y="0" width="600" height="675"/></clipPath>
  <clipPath id="rightHalf"><rect x="600" y="0" width="600" height="675"/></clipPath>
</defs>
<rect width="1200" height="675" fill="url(#bg)"/>
<ellipse cx="600" cy="290" rx="560" ry="300" fill="url(#spot)"/>
<g stroke="#ffffff" stroke-opacity=".04" stroke-width="2">
  <path d="M100 0 V520 M300 0 V520 M500 0 V520 M700 0 V520 M900 0 V520 M1100 0 V520"/>
  <path d="M0 120 H1200 M0 260 H1200 M0 400 H1200"/>
</g>
<rect y="500" width="1200" height="175" fill="url(#floor)"/>
<g stroke="{accent}" stroke-opacity=".12" stroke-width="2">
  <path d="M0 560 H1200 M0 620 H1200 M600 500 L120 675 M600 500 L1080 675"/>
</g>
{cars}
<text x="46" y="642" fill="#a7a7a7" font-family="Arial" font-size="20">IMAGEM PROVISÓRIA — substitua por uma foto real da DELUXCAR</text>
<text x="1154" y="642" text-anchor="end" fill="{accent}" font-family="Arial" font-size="18" font-weight="bold">DELUXCAR</text>
</svg>
"""
    (IMAGES / name).write_text(svg, encoding="utf-8")
    print(name + " ok")


def main():
    make_og()
    scene("about-1.svg", "PREPARO E FUNILARIA", RED, damaged=True)
    scene("about-2.svg", "BRILHO E ACABAMENTO", GOLD)

    for i, (label, accent) in enumerate(
        [
            ("OFICINA AUTOMOTIVA", RED),
            ("OFICINA ALTERNATIVA", GOLD),
            ("LANTERNAGEM E PINTURA", RED),
            ("POLIMENTO SIMPLES AO CRISTALIZADO", GOLD),
        ],
        start=1,
    ):
        scene(f"service-{i}.svg", label, accent)

    gallery = [
        ("gallery-1.svg", "ANTES E DEPOIS", GOLD, True),
        ("gallery-2.svg", "PINTURA AUTOMOTIVA", GOLD, False),
        ("gallery-3.svg", "RECUPERAÇÃO DE VEÍCULO", RED, True),
        ("gallery-4.svg", "DETALHE DE ACABAMENTO", GOLD, False),
        ("gallery-5.svg", "PINTURA EM DETALHES", RED, False),
        ("gallery-6.svg", "RECUPERAÇÃO DE PEÇA", GOLD, True),
    ]
    for name, label, accent, damaged in gallery:
        scene(name, label, accent, damaged=damaged, split=(name == "gallery-1.svg"))


if __name__ == "__main__":
    main()
