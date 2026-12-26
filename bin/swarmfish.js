#!/usr/bin/env node
// SwarmFish Free npm wrapper: runs the dependency-free Python simulator.
// Requires Python 3.10+ on PATH (python3, or python on Windows).
const { spawnSync } = require("child_process");
const path = require("path");
const script = path.join(__dirname, "..", "scripts", "swarm.py");
const candidates = process.platform === "win32" ? ["python", "python3", "py"] : ["python3", "python"];
let lastErr;
for (const py of candidates) {
  const r = spawnSync(py, [script, ...process.argv.slice(2)], { stdio: "inherit" });
  if (!r.error) process.exit(r.status ?? 1);
  lastErr = r.error;
}
console.error("SwarmFish needs Python 3.10+ on PATH. Install it, then retry.");
if (lastErr) console.error(String(lastErr.message || lastErr));
process.exit(1);
