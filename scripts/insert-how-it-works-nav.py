#!/usr/bin/env python3
"""One-shot helper: insert the How it works link into every page header.

Adds the link after the About link in both the desktop nav and the mobile
menu of every page that carries the shared inline header, and in
components/site/SiteHeader.jsx. Idempotent: files that already contain
href="/how-it-works/" are skipped.
"""

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

LINK_RE = re.compile(
    r'<Link\b(?=[^>]*\bhref="/about/")([^>]*)>\s*About\s*</Link>',
    re.DOTALL,
)


def make_link(indent: str, desktop: bool) -> str:
    if desktop:
        cls = "nav-link transition hidden lg:inline"
    else:
        cls = (
            "px-3 py-3 text-[15px] font-medium text-white transition "
            "rounded-xl border border-white/10 hover:border-mint/50"
        )
    return (
        f'\n{indent}<Link className="{cls}" href="/how-it-works/">\n'
        f"{indent}  How it works\n"
        f"{indent}</Link>"
    )


def process(path: Path) -> int:
    text = path.read_text()
    if 'href="/how-it-works/"' in text:
        print(f"skip  {path.relative_to(ROOT)} (already has the link)")
        return 0

    inserted = 0

    def repl(match: re.Match) -> str:
        nonlocal inserted
        line_start = text.rfind("\n", 0, match.start()) + 1
        indent = re.match(r"[ \t]*", text[line_start:]).group(0)
        desktop = "nav-link" in match.group(1)
        inserted += 1
        return match.group(0) + make_link(indent, desktop)

    new_text = LINK_RE.sub(repl, text)
    if inserted == 0:
        print(f"SKIP  {path.relative_to(ROOT)} (no About link found)")
        return 0
    path.write_text(new_text)
    print(f"ok    {path.relative_to(ROOT)} ({inserted} link(s))")
    return inserted


def main() -> int:
    total = 0
    targets = [
        p
        for p in (ROOT / "app").rglob("*.jsx")
        if 'aria-label="Main navigation"' in p.read_text()
    ]
    header = ROOT / "components" / "site" / "SiteHeader.jsx"
    if header.exists():
        targets.append(header)
    for path in sorted(targets):
        total += process(path)
    print(f"\nInserted {total} link(s) across {len(targets)} file(s).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
