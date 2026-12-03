// all.wav(대사 10개, 사이사이 침묵)를 잘라 assets/voice/*.mp3 로 저장
import fs from 'node:fs'; import { spawnSync } from 'node:child_process';
const FF = '/Users/bmpark/.aside/u/0/projects/yir-night-radio/bin/ffmpeg';
const OUT = '/Users/bmpark/.aside/u/0/projects/homerun-king/voice/out';
const NAMES = ['strike', 'ball', 'strikeout', 'walk', 'hr1', 'hr2', 'hr3', 'outhr', 'sphr', 'nice'];
fs.mkdirSync(OUT, { recursive: true });
function detect(db, d) {
  const det = String(spawnSync(FF, ['-i', 'all.wav', '-af', `silencedetect=n=${db}dB:d=${d}`, '-f', 'null', '-'], { encoding: 'utf8' }).stderr);
  const total = det.match(/Duration: (\d+):(\d+):([\d.]+)/).slice(1).reduce((s, v, i) => s + v * [3600, 60, 1][i], 0);
  const sil = [...det.matchAll(/silence_start: ([\d.]+)[\s\S]*?silence_end: ([\d.]+)/g)].map((m) => ({ s: +m[1], e: +m[2] }));
  return { total, sil };
}
let best = null;
for (const db of [-40, -36, -32, -45]) for (const d of [0.45, 0.35, 0.28, 0.6]) {
  const { total, sil } = detect(db, d);
  // 침묵 사이 구간 = 대사
  const segs = []; let cur = 0;
  for (const x of sil) { if (x.s - cur > 0.15) segs.push([cur, x.s]); cur = x.e; }
  if (total - cur > 0.15) segs.push([cur, total]);
  if (segs.length === NAMES.length) { best = segs; console.log('split ok with', db, d); break; }
  if (!best || Math.abs(segs.length - NAMES.length) < Math.abs(best.length - NAMES.length)) best = segs;
  if (best && best.length === NAMES.length) break;
}
if (best.length !== NAMES.length) { console.log('SEGMENTS', best.length, '(expected', NAMES.length + ')', JSON.stringify(best)); process.exit(2); }
best.forEach(([s, e], i) => {
  const out = `${OUT}/${NAMES[i]}.mp3`;
  const r = spawnSync(FF, ['-v', 'error', '-y', '-ss', String(Math.max(0, s - 0.04)), '-to', String(e + 0.08), '-i', 'all.wav', '-af', 'loudnorm=I=-14:TP=-1.0,afade=t=out:st=' + Math.max(0, e - s + 0.04) + ':d=0.08', '-ac', '1', '-ar', '44100', '-c:a', 'libmp3lame', '-b:a', '64k', out]);
  if (r.status) { console.log(r.stderr.toString()); process.exit(3); }
  console.log(NAMES[i], (e - s).toFixed(2) + 's', fs.statSync(out).size + 'B');
});
