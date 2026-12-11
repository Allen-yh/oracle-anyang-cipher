import os
from PIL import Image, ImageDraw

BG = (11, 11, 13, 255)
GOLD_BORDER = (200, 162, 90, 180)
GOLD_GLOW = (200, 162, 90, 48)
GOLD_BRIGHT = (255, 217, 125, 255)
EMBER = (232, 122, 62, 255)

def render_icon(size: int, round_mask: bool = False, transparent_bg: bool = False) -> Image.Image:
    ss = 4
    w = size * ss
    img = Image.new("RGBA", (w, w), (0, 0, 0, 0) if transparent_bg else BG)
    draw = ImageDraw.Draw(img, "RGBA")

    if not transparent_bg:
        if round_mask:
            draw.ellipse([0, 0, w - 1, w - 1], fill=BG)
        # Subtle warm radial center halo
        cx, cy = w // 2, w // 2
        for r_ratio, alpha in [(0.42, 18), (0.30, 28), (0.18, 38)]:
            r = int(w * r_ratio)
            draw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(200, 162, 90, alpha))
        # Fine museum border
        pad = int(w * 0.06)
        bw = max(2, int(w * 0.012))
        if round_mask:
            draw.ellipse([pad, pad, w - pad, w - pad], outline=GOLD_BORDER, width=bw)
        else:
            rad = int(w * 0.16)
            draw.rounded_rectangle([pad, pad, w - pad, w - pad], radius=rad, outline=GOLD_BORDER, width=bw)

    # Scale padding slightly inward for Android adaptive foreground safe zone
    s = 0.62 if transparent_bg else 0.78
    ox = (w * (1 - s)) / 2
    oy = (w * (1 - s)) / 2
    sw = w * s

    def pt(nx: float, ny: float):
        return (ox + nx * sw, oy + ny * sw)

    stroke_w = max(4, int(sw * 0.065))
    top = pt(0.46, 0.14)
    bottom = pt(0.46, 0.86)
    junction = pt(0.46, 0.46)
    branch = pt(0.76, 0.29)

    # Draw Oracle Bone '卜' divination crack with rounded caps
    draw.line([top, bottom], fill=GOLD_BRIGHT, width=stroke_w)
    draw.line([junction, branch], fill=GOLD_BRIGHT, width=stroke_w)
    cap_r = stroke_w // 2
    for p in (top, bottom, branch):
        draw.ellipse([p[0] - cap_r, p[1] - cap_r, p[0] + cap_r, p[1] + cap_r], fill=GOLD_BRIGHT)

    # Glowing ember focal point at the crack junction
    er = max(3, int(sw * 0.036))
    draw.ellipse([junction[0] - er, junction[1] - er, junction[0] + er, junction[1] + er], fill=EMBER)

    return img.resize((size, size), Image.Resampling.LANCZOS)

def main():
    root = r"d:\安阳APP设计"
    pub = os.path.join(root, "public")
    render_icon(192).save(os.path.join(pub, "icon-192.png"))
    render_icon(512).save(os.path.join(pub, "icon-512.png"))

    res_dir = os.path.join(root, "android", "app", "src", "main", "res")
    if os.path.isdir(res_dir):
        mipmaps = {
            "mipmap-mdpi": 48,
            "mipmap-hdpi": 72,
            "mipmap-xhdpi": 96,
            "mipmap-xxhdpi": 144,
            "mipmap-xxxhdpi": 192,
        }
        fg_sizes = {
            "mipmap-mdpi": 108,
            "mipmap-hdpi": 162,
            "mipmap-xhdpi": 216,
            "mipmap-xxhdpi": 324,
            "mipmap-xxxhdpi": 432,
        }
        for folder, px in mipmaps.items():
            d = os.path.join(res_dir, folder)
            os.makedirs(d, exist_ok=True)
            render_icon(px, round_mask=False).save(os.path.join(d, "ic_launcher.png"))
            render_icon(px, round_mask=True).save(os.path.join(d, "ic_launcher_round.png"))
            render_icon(fg_sizes[folder], transparent_bg=True).save(os.path.join(d, "ic_launcher_foreground.png"))
        bg_xml_dir = os.path.join(res_dir, "values")
        os.makedirs(bg_xml_dir, exist_ok=True)
        bg_path = os.path.join(bg_xml_dir, "ic_launcher_background.xml")
        with open(bg_path, "w", encoding="utf-8") as f:
            f.write('<?xml version="1.0" encoding="utf-8"?>\n<resources>\n  <color name="ic_launcher_background">#0B0B0D</color>\n</resources>\n')
        print("Updated Android mipmap launcher icons + background color.")
    print("Generated PWA icon-192.png & icon-512.png.")

if __name__ == "__main__":
    main()
