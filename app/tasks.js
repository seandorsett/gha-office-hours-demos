// A trivial "task" that simulates real CI work (lint / build / package) by
// doing a bit of busy work for a fixed number of seconds. This makes the
// wall-clock difference between SEQUENTIAL and PARALLEL step execution visible
// in the Actions logs.
//
// Usage: node tasks.js <name> <seconds>
const [, , name = "task", secondsRaw = "5"] = process.argv;
const seconds = Number(secondsRaw);

const start = Date.now();
console.log(`▶ ${name}: starting (~${seconds}s of work)`);

// Busy-ish wait that yields periodically so logs flush.
await new Promise((resolve) => {
  const tick = () => {
    const elapsed = (Date.now() - start) / 1000;
    if (elapsed >= seconds) return resolve();
    setTimeout(tick, 500);
  };
  tick();
});

const elapsed = ((Date.now() - start) / 1000).toFixed(1);
console.log(`✔ ${name}: done in ${elapsed}s`);
