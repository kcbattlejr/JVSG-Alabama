"""Write a local AddAdowLogo.ts with the approved ADOW logo embedded.

The output goes under the git-ignored temp/ folder; never commit it.
"""

import base64
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
REPO = HERE.parents[1]
DEFAULT_LOGO = REPO / "temp" / "ADOW Branded Kit" / "logos" / "ADOW-Type-Horizontal-White.png"
OUTPUT = REPO / "temp" / "AddAdowLogo.local.ts"


def main(logo: Path = DEFAULT_LOGO) -> None:
    template = (HERE / "office-scripts" / "AddAdowLogo.ts").read_text(encoding="utf-8")
    encoded = base64.b64encode(logo.read_bytes()).decode("ascii")
    marker = 'const LOGO_BASE64 = "";'
    if marker not in template:
        raise SystemExit("Template placeholder not found.")
    OUTPUT.write_text(
        template.replace(marker, f'const LOGO_BASE64 = "{encoded}";'), encoding="utf-8"
    )
    print(f"Wrote {OUTPUT} ({OUTPUT.stat().st_size // 1024} KB). Do not commit it.")


if __name__ == "__main__":
    main(Path(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_LOGO)
