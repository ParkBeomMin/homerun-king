import fs from 'node:fs'; import { spawnSync } from 'node:child_process';
const FF = '/Users/bmpark/.aside/u/0/projects/yir-night-radio/bin/ffmpeg';
const [,, IN, ...NAMES] = process.argv; const OUT = 'out'; fs.mkdirSync(OUT, { recursive: true });
function detect(db, d) {
  const det = String(spawnSync(FF, ['-i', IN, '-af', `silencedetect=n=${db}dB:d=${d}`, '-f', 'null', '-'], { encoding: 'utf8' }).stderr);
  const total = det.match(/Duration: (\d+):(\d+):([\d.]+)/).slice(1).reduce((s, v, i) => s + v * [3600, 60, 1][i], 0);
  const sil = [...det.matchAll(/silence_start: ([\d.]+)[\s\S]*?silence_end: ([\d.]+)/g)].map((m) => ({ s: +m[1], e: +m[2] }));
  const segs = []; let cur = 0;
  for (const x of sil) { if (x.s - cur > 0.15) segs.push([cur, x.s]); cur = x.e; }
  if (total - cur > 0.15) segs.push([cur, total]);
  return segs;
}
let pick = null;
outer: for (const db of [-40, -36, -45, -32, -30]) for (const d of [0.4, 0.3, 0.5, 0.25, 0.6, 0.2]) { const s = detect(db, d); if (s.length === NAMES.length) { pick = s; console.log('ok', db, d, JSON.stringify(s.map(x=>x.map(v=>+v.toFixed(2))))); break outer; } if (!pick || Math.abs(s.length - NAMES.length) < Math.abs(pick.length - NAMES.length)) pick = s; } 
if (pick.length !== NAMES.length) { console.log('MISMATCH', pick.length, JSON.stringify(pick)); process.exit(2); }
pick.forEach(([s, e], i) => {
  const out = `${OUT}/${NAMES[i]}.mp3`, dur = e - s + 0.12;
  const r = spawnSync(FF, ['-v', 'error', '-y', '-i', IN, '-ss', String(Math.max(0, s - 0.04)), '-t', String(dur), '-af', `afade=t=out:st=${Math.max(0, dur - 0.08).toFixed(3)}:d=0.08,loudnorm=I=-14:TP=-1.0`, '-ac', '1', '-ar', '44100', '-c:a', 'libmp3lame', '-b:a', '64k', out]);
  if (r.status) { console.log(String(r.stderr)); process.exit(3); }
  console.log(NAMES[i], (e - s).toFixed(2) + 's', fs.statSync(out).size + 'B');
});
