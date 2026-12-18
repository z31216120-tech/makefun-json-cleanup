// JSON Cleanup Sprint — Node.js 22, standard library only.
// Reads a JSON array from stdin, keeps the first record per id
// (later duplicates dropped whole), sorts survivors by ascending
// numeric id, writes the JSON array to stdout, fields preserved.
const chunks = [];
process.stdin.on('data', chunk => chunks.push(chunk));
process.stdin.on('end', () => {
  const text = Buffer.concat(chunks).toString('utf8').trim();
  const records = text ? JSON.parse(text) : [];
  const seenIds = new Set();
  const kept = [];
  for (const record of records) {
    if (seenIds.has(record.id)) continue; // first record per id wins
    seenIds.add(record.id);
    kept.push(record);
  }
  // Three-way compare, not a.id - b.id: subtraction loses precision
  // near Number.MAX_SAFE_INTEGER; direct comparison stays exact
  // for negatives and large safe integers alike.
  kept.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  process.stdout.write(JSON.stringify(kept));
});
