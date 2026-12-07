// A small pool of worker threads for the analysis scripts, whose work is many independent jobs.
//   in the worker file:  if (!isMainThread) require("../lib/pool.js").serve(task);       task(job) returns a cloneable result
//   in the main part:    const results = await require("../lib/pool.js").run(__filename, jobs, { progress });
// Results come back in the order of the jobs, whatever order they finish in, so sums over them are the same on every run.
// Put the longest jobs first: the pool then ends with short ones instead of waiting for one long one.
"use strict";
const { Worker, parentPort } = require("worker_threads");
const os = require("os");

function serve(task) {
  parentPort.on("message", (m) => parentPort.postMessage({ i: m.i, r: task(m.job) }));
}

function run(file, jobs, opts) {
  opts = opts || {};
  const size = Math.max(1, Math.min(opts.size || os.cpus().length, jobs.length));
  return new Promise((resolve, reject) => {
    const out = new Array(jobs.length), workers = [];
    if (!jobs.length) return resolve(out);
    let next = 0, done = 0;
    const stop = () => workers.forEach((w) => w.terminate());
    const feed = (w) => { if (next < jobs.length) { w.postMessage({ i: next, job: jobs[next] }); next++; } else w.terminate(); };
    for (let k = 0; k < size; k++) {
      const w = new Worker(file);
      workers.push(w);
      w.on("message", ({ i, r }) => {
        out[i] = r; done++;
        if (opts.progress) opts.progress(done, jobs.length);
        if (done === jobs.length) { stop(); resolve(out); } else feed(w);
      });
      w.on("error", (e) => { stop(); reject(e); });
      feed(w);
    }
  });
}

module.exports = { serve, run };
