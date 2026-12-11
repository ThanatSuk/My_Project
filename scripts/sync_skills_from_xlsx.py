from __future__ import annotations

import argparse
import json
from pathlib import Path

from openpyxl import load_workbook


SYSTEM_SKILLS = {
    "create-statusline",
    "imagegen",
    "match-settings-to-the-task",
    "openai-docs",
    "review-agent",
    "skill-creator",
    "skill-installer",
}


def read_rows(xlsx_path: Path) -> list[dict[str, str]]:
    wb = load_workbook(xlsx_path)
    ws = wb.active

    headers: dict[str, int] = {}
    for c in range(1, ws.max_column + 1):
        value = ws.cell(1, c).value
        if value:
            headers[str(value).strip().lower()] = c

    skill_col = headers.get("skill name", 1)
    desc_col = headers.get("description", 2)
    meaning_col = headers.get("meaning", 3)
    example_col = headers.get("example", 4)
    group_col = headers.get("group")

    rows: list[dict[str, str]] = []
    seen: set[tuple[str, str, str, str, str]] = set()

    for r in range(2, ws.max_row + 1):
        name = str(ws.cell(r, skill_col).value or "").strip()
        if not name:
            continue

        description = str(ws.cell(r, desc_col).value or "").strip()
        meaning = str(ws.cell(r, meaning_col).value or "").strip()
        example = str(ws.cell(r, example_col).value or "").strip()
        group = str(ws.cell(r, group_col).value or "").strip() if group_col else ""

        if example.lower().startswith("example:"):
            example = example.split(":", 1)[1].strip()

        key = (name, description, meaning, example, group)
        if key in seen:
            continue
        seen.add(key)

        rows.append(
            {
                "name": name,
                "description": description,
                "meaning": meaning,
                "example": example,
                "group": group,
            }
        )

    return rows


def categorize(name: str, description: str, group: str) -> str:
    n = name.strip().lower()
    d = description.strip().lower()
    g = group.strip().lower()

    if g == "system":
        return "System Skills"
    if g == "tc":
        return "User-Created Skills"

    if n in SYSTEM_SKILLS:
        if n == "openai-docs":
            # Two skills share this name; keep the system one in System Skills.
            if d.startswith("api first-timers"):
                return "System Skills"
            return "Codex Skills"
        return "System Skills"

    if n.startswith("tc-") or n == "youtube-download-mp4":
        return "User-Created Skills"

    return "Codex Skills"


def build_skills(rows: list[dict[str, str]]) -> list[dict[str, str]]:
    items: list[dict[str, str]] = []
    for row in rows:
        items.append(
            {
                "name": row["name"],
                "description": row["description"],
                "meaning": row["meaning"],
                "example": row["example"],
                "category": categorize(row["name"], row["description"], row["group"]),
            }
        )

    order = {"System Skills": 0, "Codex Skills": 1, "User-Created Skills": 2}
    items.sort(key=lambda x: (order.get(x["category"], 9), x["name"].lower(), x["description"].lower()))
    return items


def update_navigator_js(js_path: Path, skills: list[dict[str, str]]) -> None:
    text = js_path.read_text(encoding="utf-8")
    marker = "const sidebar = document.getElementById('sidebar');"
    idx = text.find(marker)
    if idx < 0:
        raise RuntimeError("Cannot find sidebar marker in navigator.js")

    suffix = text[idx:]
    data_block = "const skills = " + json.dumps(skills, ensure_ascii=False, indent=2) + ";\n\n"
    js_path.write_text(data_block + suffix, encoding="utf-8", newline="\n")


def main() -> int:
    parser = argparse.ArgumentParser(description="Sync publish_repo/navigator.js from skill-installer-list.xlsx")
    parser.add_argument("--xlsx", required=True, type=Path, help="Path to skill-installer-list.xlsx")
    parser.add_argument("--js", required=True, type=Path, help="Path to navigator.js")
    args = parser.parse_args()

    xlsx_path = args.xlsx.resolve()
    js_path = args.js.resolve()
    if not xlsx_path.exists():
        raise FileNotFoundError(f"XLSX not found: {xlsx_path}")
    if not js_path.exists():
        raise FileNotFoundError(f"JS not found: {js_path}")

    rows = read_rows(xlsx_path)
    skills = build_skills(rows)
    update_navigator_js(js_path, skills)
    print(f"Updated: {js_path}")
    print(f"Skills: {len(skills)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
