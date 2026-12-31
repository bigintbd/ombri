#!/usr/bin/env python3
"""Draws Ombri's sample pictures and sample video (src/img/scene-*.webp, src/media/hills.*), so the pages that show
pictures and video need nothing from outside. Flat layered hills under a sky, in three palettes; the video rocks
the clouds and lifts the sun over eight seconds. Needs Pillow, and ffmpeg with libvpx-vp9 and libx264 for the video.

    python3 tools/sample-media.py            pictures and video
"""
import math
import os
import subprocess
import sys
import tempfile

from PIL import Image, ImageDraw, ImageFilter

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src')

PALETTES = {
    # sky top, sky bottom, sun, hills from far to near, cloud
    'dawn': ((250, 205, 170), (253, 236, 214), (255, 246, 222),
             [(236, 170, 150), (210, 128, 120), (160, 86, 96), (104, 52, 74)], (255, 240, 230)),
    'lake': ((150, 196, 230), (220, 236, 246), (255, 252, 236),
             [(140, 176, 206), (96, 140, 180), (60, 104, 146), (30, 66, 104)], (250, 252, 255)),
    'forest': ((178, 222, 196), (232, 244, 226), (255, 250, 220),
               [(132, 190, 150), (84, 152, 112), (44, 112, 84), (20, 72, 58)], (248, 252, 244)),
}


def lerp(a, b, t):
    return tuple(round(x + (y - x) * t) for x, y in zip(a, b))


def ridge(w, base, amp, seed, x):
    """The height of a hill line at x: a few soft waves added together"""
    return base + amp * (0.55 * math.sin(x / w * 2.1 * math.pi + seed)
                         + 0.3 * math.sin(x / w * 4.3 * math.pi + seed * 1.7)
                         + 0.15 * math.sin(x / w * 9.1 * math.pi + seed * 2.3))


def scene(name, w, h, t=0.0, p=0.0):
    sky_top, sky_bot, sun_c, hills, cloud_c = PALETTES[name]
    s = 2  # drawn at twice the size, then halved, for smooth edges
    W, H = w * s, h * s
    img = Image.new('RGB', (W, H))
    d = ImageDraw.Draw(img)
    for y in range(H):
        d.line([(0, y), (W, y)], fill=lerp(sky_top, sky_bot, y / H))
    # sun, with a soft glow
    sx, sy, sr = W * 0.68, H * (0.42 - 0.05 * t), H * 0.09
    glow = Image.new('L', (W, H), 0)
    ImageDraw.Draw(glow).ellipse([sx - sr * 2.6, sy - sr * 2.6, sx + sr * 2.6, sy + sr * 2.6], fill=110)
    glow = glow.filter(ImageFilter.GaussianBlur(sr))
    img.paste(Image.new('RGB', (W, H), sun_c), (0, 0), glow)
    d.ellipse([sx - sr, sy - sr, sx + sr, sy + sr], fill=sun_c)
    # clouds: rows of overlapping rounded blobs that drift with t
    for i, (cx, cy, cw) in enumerate([(0.18, 0.2, 0.16), (0.52, 0.13, 0.12), (0.86, 0.26, 0.14)]):
        x0 = (cx + 0.025 * math.sin(2 * math.pi * p + i * 2)) * W
        y0, cwp = cy * H, cw * W
        for k in range(5):
            bx = x0 + (k - 2) * cwp * 0.22
            br = cwp * (0.16 + 0.07 * (2 - abs(k - 2)))
            d.ellipse([bx - br, y0 - br * 0.7, bx + br, y0 + br * 0.5], fill=cloud_c)
        d.rectangle([x0 - cwp * 0.5, y0, x0 + cwp * 0.5, y0 + cwp * 0.08], fill=cloud_c)
    # hills, far to near
    shift = list(PALETTES).index(name) * 1.9  # each palette gets its own hill lines
    for i, col in enumerate(hills):
        base = H * (0.52 + 0.12 * i)
        amp = H * (0.07 - 0.008 * i)
        pts = [(x, ridge(W, base, amp, 1.3 + i * 2.1 + shift, x)) for x in range(0, W + 8, 8)]
        d.polygon(pts + [(W, H), (0, H)], fill=col)
    return img.resize((w, h), Image.LANCZOS)


def pictures():
    out = os.path.join(ROOT, 'img')
    os.makedirs(out, exist_ok=True)
    for name in PALETTES:
        scene(name, 1200, 800).save(os.path.join(out, f'scene-{name}.webp'), quality=74, method=6)
    print('pictures: img/scene-dawn.webp, scene-lake.webp, scene-forest.webp')


def video():
    out = os.path.join(ROOT, 'media')
    os.makedirs(out, exist_ok=True)
    w, h, fps, secs = 960, 540, 24, 8
    with tempfile.TemporaryDirectory() as tmp:
        n = fps * secs
        for f in range(n):
            # one smooth loop: the sun rises and settles back, so the video can repeat without a jump
            t = 0.5 - 0.5 * math.cos(2 * math.pi * f / n)
            scene('lake', w, h, t, f / n).save(os.path.join(tmp, f'f{f:04d}.png'))
        src = ['-framerate', str(fps), '-i', os.path.join(tmp, 'f%04d.png')]
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *src, '-c:v', 'libvpx-vp9', '-b:v', '0', '-crf', '44',
                        '-row-mt', '1', '-pix_fmt', 'yuv420p', '-an', os.path.join(out, 'hills.webm')], check=True)
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *src, '-c:v', 'libx264', '-crf', '30', '-preset', 'slow',
                        '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', os.path.join(out, 'hills.mp4')],
                       check=True)
        scene('lake', w, h, 0).save(os.path.join(out, 'hills-poster.webp'), quality=72, method=6)
    print('video: media/hills.webm, hills.mp4, hills-poster.webp')


if __name__ == '__main__':
    pictures()
    if '--no-video' not in sys.argv:
        video()
