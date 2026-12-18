import os
code = "// JSON Cleanup: keep first record per id, sort by id numerically.\nconst chunks = [];\nprocess.stdin.on('data', c => chunks.push(c));\nprocess.stdin.on('end', () => {\n  const input = Buffer.concat(chunks).toString('utf8').trim();\n  const records = input ? JSON.parse(input) : [];\n  const seen = new Set();\n  const kept = [];\n  for (const record of records) {\n    if (!seen.has(record.id)) {\n      seen.add(record.id);\n      kept.push(record);\n    }\n  }\n  kept.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));\n  process.stdout.write(JSON.stringify(kept));\n});\n"
os.makedirs("/output", exist_ok=True)
with open("/output/entry.txt", "w", encoding="utf-8") as f:
    f.write(code)
