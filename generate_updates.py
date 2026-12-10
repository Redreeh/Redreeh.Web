import json
import subprocess
from pathlib import Path

# Get the last 5 commits
result = subprocess.run(
    [
        "git",
        "log",
        "-5",
        "--pretty=format:%s%x1f%cs",
    ],
    capture_output=True,
    text=True,
    check=True,
)

commits = []

for line in result.stdout.splitlines():
    if not line:
        continue

    message, date = line.split("\x1f", 1)

    commits.append({
        "message": message,
        "date": date,
    })

# Generate JSON
output = Path("Data/updates.json")
output.parent.mkdir(parents=True, exist_ok=True)

output.write_text(
    json.dumps(commits, indent=2, ensure_ascii=False) + "\n",
    encoding="utf-8",
)

print(f"Generated updates.json with {len(commits)} commits.")