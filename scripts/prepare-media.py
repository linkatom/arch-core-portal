"""Prepare web-sized media for the portal from studio source files.

Usage (from portal/):  python scripts/prepare-media.py
Sources live in the parent office workspace; outputs go to
public/portal-assets/media/<group>/ as compressed WebP images and silent H.264 loops.
Re-running is idempotent (existing outputs are overwritten).
"""
from __future__ import annotations

import subprocess
from pathlib import Path

from PIL import Image

PORTAL = Path(__file__).resolve().parents[1]
OFFICE = PORTAL.parent
OUT = PORTAL / "public" / "portal-assets" / "media"

IMAGES = [
    # (source relative to office root, output group, output name, max width)
    ("super-agent-office-diagram-v8.png", "muse-office", "office-diagram-v8.webp", 1600),
    ("SUPER AGENT 多智能体协作架构 V2.0.png", "muse-office", "architecture-v2.webp", 1600),
    ("studies/muse-wardrobe/lineup.webp", "muse-character", "wardrobe-lineup.webp", 1400),
    ("studies/muse-chief/standing-views.webp", "muse-character", "chief-standing-views.webp", 1200),
    ("studies/muse-chief/profile-comparison.webp", "muse-character", "chief-profile-comparison.webp", 1200),
    ("muse指挥.webp", "muse-character", "chief-portrait.webp", 1000),
    ("studies/window-office/blocking/交接分镜.webp", "window-office", "handoff-storyboard.webp", 1400),
    # Presentation screenshots from sibling visualization repos
    ("../report/visualize/presentation/media/gev-coverage-global.png", "joint-observation", "coverage-global.webp", 1440),
    ("../report/visualize/presentation/media/gev-geolocation-track.png", "joint-observation", "geolocation-track.webp", 1440),
    ("../report/visualize/presentation/media/gev-antenna-link.png", "joint-observation", "antenna-link.webp", 1440),
    ("../report/visualize/presentation/media/gev-isochrones.png", "joint-observation", "isochrones.webp", 1440),
    ("../report/visualize/presentation/media/ch-digital-hypervolume.png", "earth-hypervolume", "digital-hypervolume.webp", 1280),
    ("../report/visualize/presentation/media/ch-twin-quantum.png", "earth-hypervolume", "twin-dual-world.webp", 1280),
    ("../report/visualize/presentation/media/ch-slice-analysis.png", "earth-hypervolume", "slice-analysis.webp", 1280),
    ("../report/visualize/presentation/media/ch-cislunar.png", "earth-hypervolume", "cislunar-orbit.webp", 1280),
]

VIDEOS = [
    ("studies/muse-chief/walk/muse-walk.mp4", "muse-character", "chief-walk-cycle", 944),
    ("studies/window-office/handoff/窗边办公室·送稿与取稿.mp4", "window-office", "handoff-loop", 864),
    ("studies/muse-motion-kit/办公动作试演.mp4", "window-office", "motion-kit-demo", 640),
]


def prepare_image(src: Path, dst: Path, max_w: int) -> None:
    im = Image.open(src)
    im = im.convert("RGBA" if im.mode in ("RGBA", "LA", "P") else "RGB")
    if im.width > max_w:
        im = im.resize((max_w, round(im.height * max_w / im.width)), Image.LANCZOS)
    dst.parent.mkdir(parents=True, exist_ok=True)
    im.save(dst, "WEBP", quality=82, method=6)
    print(f"img  {dst.relative_to(PORTAL)}  {im.width}x{im.height}  {dst.stat().st_size // 1024}KB")


def prepare_video(src: Path, dst_stem: Path, max_w: int) -> None:
    dst_stem.parent.mkdir(parents=True, exist_ok=True)
    mp4 = dst_stem.with_suffix(".mp4")
    poster = dst_stem.with_suffix(".webp")
    scale = f"scale='min({max_w},iw)':-2"
    subprocess.run(
        ["ffmpeg", "-y", "-v", "error", "-i", str(src), "-an", "-vf", scale,
         "-c:v", "libx264", "-preset", "slow", "-crf", "27", "-pix_fmt", "yuv420p",
         "-movflags", "+faststart", str(mp4)],
        check=True,
    )
    subprocess.run(
        ["ffmpeg", "-y", "-v", "error", "-ss", "0.5", "-i", str(src), "-frames:v", "1",
         "-vf", scale, "-c:v", "libwebp", "-quality", "80", str(poster)],
        check=True,
    )
    print(f"vid  {mp4.relative_to(PORTAL)}  {mp4.stat().st_size // 1024}KB  (+poster {poster.stat().st_size // 1024}KB)")


def main() -> None:
    for rel, group, name, max_w in IMAGES:
        src = (OFFICE / rel).resolve()
        if not src.exists():
            print(f"skip missing {src}")
            continue
        prepare_image(src, OUT / group / name, max_w)
    for rel, group, stem, max_w in VIDEOS:
        src = (OFFICE / rel).resolve()
        if not src.exists():
            print(f"skip missing {src}")
            continue
        prepare_video(src, OUT / group / stem, max_w)


if __name__ == "__main__":
    main()
