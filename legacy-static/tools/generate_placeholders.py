"""Gera os placeholders locais (logo, OG e fotos) enquanto as artes reais nao chegam.

Uso: python tools/generate_placeholders.py
Requisito: pip install pillow
"""

from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
IMG = ROOT / "assets" / "img"
IMG.mkdir(parents=True, exist_ok=True)

FONT_BOLD = "C:/Windows/Fonts/arialbd.ttf"
FONT_REG = "C:/Windows/Fonts/arial.ttf"


def font(size: int, bold: bool = True):
    return ImageFont.truetype(FONT_BOLD if bold else FONT_REG, size)


def centered(draw, y, text, fnt, fill, width):
    box = draw.textbbox((0, 0), text, font=fnt)
    draw.text(((width - (box[2] - box[0])) / 2, y), text, font=fnt, fill=fill)


def make_logo():
    size = 512
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)

    d.rounded_rectangle((18, 18, 494, 494), radius=96, fill=(12, 13, 17, 255))
    for i in range(6):
        t = i / 5
        color = (int(250 - 35 * t), int(204 - 110 * t), int(21 + 100 * t), 255)
        inset = 18 + i * 2
        d.rounded_rectangle(
            (inset, inset, size - inset, size - inset),
            radius=96 - i * 2,
            outline=color,
            width=3,
        )

    shield = [(256, 58), (428, 122), (414, 300), (256, 424), (98, 300), (84, 122)]
    d.polygon(shield, fill=(24, 26, 33, 255), outline=(250, 204, 21, 255), width=8)
    inner = [(256, 82), (400, 138), (388, 290), (256, 392), (124, 290), (112, 138)]
    d.line(inner + [inner[0]], fill=(239, 68, 68, 220), width=4, joint="curve")

    # faixa diagonal metálica
    band = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    bd = ImageDraw.Draw(band)
    bd.polygon([(70, 300), (430, 110), (470, 160), (110, 360)], fill=(250, 204, 21, 42))
    mask = Image.new("L", (size, size), 0)
    ImageDraw.Draw(mask).polygon(shield, fill=255)
    img.paste(band, (0, 0), mask)

    centered(d, 150, "DC", font(150), (250, 204, 21, 255), size)
    centered(d, 318, "GARAGE", font(46), (203, 213, 225, 255), size)
    d.rectangle((160, 384, 352, 388), fill=(239, 68, 68, 255))

    img.save(ROOT / "logo-deluxcar.png")
    print("logo-deluxcar.png ok")


def make_og():
    w, h = 1200, 630
    img = Image.new("RGB", (w, h), (10, 10, 12))
    d = ImageDraw.Draw(img)
    for i in range(0, w, 8):
        d.line((i, h, i + h, 0), fill=(26, 24, 18), width=2)
    d.ellipse((760, -180, 1320, 380), fill=(60, 45, 8))
    d.ellipse((820, -120, 1260, 320), outline=(250, 204, 21), width=6)
    d.rectangle((0, 0, w, 12), fill=(250, 204, 21))
    d.rectangle((0, 618, w, h), fill=(239, 68, 68))
    d.text((80, 120), "DELUX CAR", font=font(112), fill=(255, 255, 255))
    d.text((80, 250), "GARAGE", font=font(112), fill=(250, 204, 21))
    d.text((80, 410), "Funilaria e Pintura Automotiva em Trindade - GO", font=font(38, False), fill=(203, 213, 225))
    d.text((80, 470), "Setor Maysa 1  |  (62) 99238-0125", font=font(30, False), fill=(148, 158, 172))
    img.save(IMG / "og-preview.jpg", quality=88)
    print("og-preview.jpg ok")


CAR_BODY = "M238 474 C226 414 260 382 330 366 L424 328 C468 286 516 266 606 266 C700 266 748 290 790 330 L884 366 C948 384 972 414 960 474 L940 496 L262 496 Z"
WINDOWS = "M446 330 C482 292 526 282 606 282 C682 282 724 294 758 332 Z"


def svg_scene(name, title, subtitle, accent, damaged=False, body=CAR_BODY, windows=WINDOWS, dull=False):
    paint = "#4b4f57" if dull else accent
    paint_light = "#767b84" if dull else accent
    damage = ""
    shine = ""

    if damaged:
        damage = """
  <!-- DANO (placeholder) -->
  <path d="M470 372 l34 -14 26 20 -12 38 -42 6 -18 -24 Z" fill="#2c3037" stroke="#9aa2ad" stroke-width="3"/>
  <path d="M474 380 l24 14 26 -12 M492 372 l-4 30" stroke="#cbd5e1" stroke-opacity=".55" stroke-width="2" fill="none"/>
  <path d="M820 386 l46 10 -8 26 -44 -8 Z" fill="#2c3037" stroke="#9aa2ad" stroke-width="3"/>
  <g stroke="#e2e8f0" stroke-opacity=".45" stroke-width="2" fill="none">
   <path d="M600 308 l18 14 -10 16 22 10"/>
   <path d="M700 400 l30 12 -12 18 26 8"/>
   <path d="M330 430 l40 8 -8 14"/>
  </g>
  <circle cx="497" cy="394" r="52" fill="none" stroke="#ef4444" stroke-width="3" stroke-dasharray="8 10" opacity=".8"/>
  <circle cx="842" cy="400" r="42" fill="none" stroke="#ef4444" stroke-width="3" stroke-dasharray="8 10" opacity=".8"/>
"""
    else:
        shine = """
  <!-- REFLEXO ESPELHADO (placeholder) -->
  <path d="M262 420 C420 372 760 372 944 420 L940 462 C740 416 440 414 264 458 Z" fill="#ffffff" opacity=".09"/>
  <path d="M300 392 C460 352 740 352 900 392" stroke="#ffffff" stroke-opacity=".35" stroke-width="4" fill="none"/>
  <g fill="#ffffff" opacity=".8">
   <circle cx="300" cy="330" r="3"/><circle cx="920" cy="348" r="4"/><circle cx="860" cy="292" r="2"/>
  </g>
"""

    svg = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" role="img" aria-label="{title}">
<defs>
 <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#0a0a0c"/><stop offset=".55" stop-color="#15171d"/><stop offset="1" stop-color="#0a0a0c"/></linearGradient>
 <radialGradient id="spot"><stop stop-color="{accent}" stop-opacity=".22"/><stop offset="1" stop-color="{accent}" stop-opacity="0"/></radialGradient>
 <linearGradient id="paint" x1="0" y1="0" x2="0" y2="1"><stop stop-color="{paint_light}"/><stop offset=".45" stop-color="{paint}"/><stop offset="1" stop-color="#14161b"/></linearGradient>
 <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#3b4655"/><stop offset="1" stop-color="#0d1117"/></linearGradient>
 <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#1b1d23"/><stop offset="1" stop-color="#08090b"/></linearGradient>
 <filter id="soft"><feGaussianBlur stdDeviation="30"/></filter>
</defs>
<rect width="1200" height="675" fill="url(#bg)"/>
<ellipse cx="600" cy="290" rx="560" ry="300" fill="url(#spot)"/>
<g stroke="#ffffff" stroke-opacity=".045" stroke-width="2">
 <path d="M100 0 V520 M300 0 V520 M500 0 V520 M700 0 V520 M900 0 V520 M1100 0 V520"/>
 <path d="M0 120 H1200 M0 260 H1200 M0 400 H1200"/>
</g>
<rect y="500" width="1200" height="175" fill="url(#floor)"/>
<g stroke="{accent}" stroke-opacity=".12" stroke-width="2">
 <path d="M0 560 H1200 M0 620 H1200 M600 500 L120 675 M600 500 L1080 675 M600 500 L600 675"/>
</g>
<ellipse cx="600" cy="508" rx="390" ry="34" fill="#000" opacity=".6" filter="url(#soft)"/>
<path d="{body}" fill="url(#paint)" stroke="#0b0c10" stroke-width="5"/>
<path d="{windows}" fill="url(#glass)" stroke="{accent}" stroke-opacity=".35" stroke-width="3"/>
<path d="M602 282 V330" stroke="{accent}" stroke-opacity=".35" stroke-width="3"/>
<path d="M252 466 H948" stroke="#000" stroke-opacity=".45" stroke-width="4"/>
{damage}{shine}
<g>
 <circle cx="400" cy="492" r="62" fill="#0b0c10" stroke="{accent}" stroke-width="5"/>
 <circle cx="400" cy="492" r="28" fill="#2a2e36" stroke="#cbd5e1" stroke-opacity=".5" stroke-width="3"/>
 <circle cx="816" cy="492" r="62" fill="#0b0c10" stroke="{accent}" stroke-width="5"/>
 <circle cx="816" cy="492" r="28" fill="#2a2e36" stroke="#cbd5e1" stroke-opacity=".5" stroke-width="3"/>
</g>
<rect x="46" y="42" width="352" height="62" rx="12" fill="#0a0a0c" fill-opacity=".82" stroke="{accent}" stroke-opacity=".65"/>
<text x="70" y="84" fill="#ffffff" font-family="Arial, sans-serif" font-size="28" font-weight="bold">{title}</text>
<text x="46" y="642" fill="#94a3b8" font-family="Arial, sans-serif" font-size="20">{subtitle}</text>
<text x="1154" y="642" text-anchor="end" fill="{accent}" font-family="Arial, sans-serif" font-size="18" font-weight="bold">DELUX CAR GARAGE</text>
</svg>
"""
    (IMG / name).write_text(svg, encoding="utf-8")
    print(name + " ok")


def main():
    make_logo()
    make_og()
    svg_scene(
        "antes.svg", "ANTES · placeholder", "PLACEHOLDER — troque por uma foto real da batida/arranhao",
        "#ef4444", damaged=True, dull=True,
    )
    svg_scene(
        "depois.svg", "DEPOIS · placeholder", "PLACEHOLDER — troque pela foto real do carro restaurado",
        "#facc15", damaged=False,
    )
    galeria = [
        ("galeria-1.svg", "PINTURA COMPLETA", "#facc15"),
        ("galeria-2.svg", "FUNILARIA E LANTERNAGEM", "#ef4444"),
        ("galeria-3.svg", "POLIMENTO CRISTALIZADO", "#38bdf8"),
        ("galeria-4.svg", "RODAS E PARA-CHOQUES", "#a3e635"),
        ("galeria-5.svg", "RETOQUE DE PINTURA", "#fb923c"),
        ("galeria-6.svg", "ESTETICA AUTOMOTIVA", "#c084fc"),
    ]
    for i, (name, label, color) in enumerate(galeria):
        svg_scene(name, label + " · placeholder", "PLACEHOLDER — troque por foto real do serviço concluído", color, damaged=False)


if __name__ == "__main__":
    main()
