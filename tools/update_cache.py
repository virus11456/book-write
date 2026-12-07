"""Update the service worker's immutable offline release after editing the site."""
import hashlib
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
files = [
    path for path in ROOT.iterdir()
    if path.is_file() and path.suffix in {".html", ".js", ".css", ".webmanifest"}
    and path.name != "sw.js"
]
for directory in ("assets", "references"):
    files.extend(
        path for path in (ROOT / directory).rglob("*")
        if path.suffix.lower() in {".jpg", ".png", ".svg", ".webp"}
    )

digest = hashlib.sha256()
names = []
for path in sorted(files):
    name = path.relative_to(ROOT).as_posix()
    names.append(name)
    digest.update(name.encode())
    digest.update(path.read_bytes())

worker = ROOT / "sw.js"
source = worker.read_text()
start = source.index("const release =")
end = source.index("const base =", start)
inventory = json.dumps(names, ensure_ascii=False, indent=2)
release = digest.hexdigest()[:12]
worker.write_text(
    source[:start] + f"const release = prefix + '{release}';\n"
    + f"const files = {inventory};\n" + source[end:]
)
print(f"{len(names)} offline assets, release {release}")
