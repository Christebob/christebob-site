// Builds the 9:16 vertical video of a book (Blitzy spec 4.9, F-DS-002).
// One frame per beat: the whole spread over a blurred fill, the words on a
// cream card, kept clear of the top and bottom zones the apps cover.
// Each frame is drawn in headless Chrome, then joined with ffmpeg cross-fades.
//
// Run from the repo root:  node tools/vertical-video/make.mjs [out.mp4] [lang]
// With narration files in public/books/goes-fishing/audio/<lang>/GF-NN.mp3, each
// beat lasts as long as its line plus a beat; without them, timing is
// estimated from the word count and the video is silent.

import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = process.cwd();
const OUT = resolve(process.argv[2] ?? 'out/goes-fishing-vertical.mp4');
const LANG = process.argv[3] ?? 'en';
const WORK = resolve('tools/vertical-video/.work');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const W = 1080, H = 1920, FADE = 0.4;

// Read the beats out of story.ts (plain data, so a light parse is enough).
const src = readFileSync(join(ROOT, 'app/read/goes-fishing/story.ts'), 'utf8');
const body = src.slice(src.indexOf('BEATS: Beat[] = ') + 16);
const BEATS = eval(body.slice(0, body.lastIndexOf(']') + 1));
const art = (n) => join(ROOT, `public/books/goes-fishing/spread-${String(n).padStart(2, '0')}.jpg`);
const audio = (i) => join(ROOT, `public/books/goes-fishing/audio/${LANG}/GF-${String(i).padStart(2, '0')}.mp3`);

const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const page = (b) => {
  const img = pathToFileURL(art(b.spread)).href;
  const words =
    b.kind === 'cover'
      ? `<div class="t">Christebob Goes Fishing</div><div class="by">by Christopher Coyne</div>`
      : b.kind === 'end'
        ? `<div class="t">The End</div><div class="by">christebob.com</div>`
        : b.lines.map((l) => `<span>${esc(l)}</span>`).join('');
  const n = words.replace(/<[^>]+>/g, '').length;
  const size = n > 250 ? 46 : n > 190 ? 50 : n > 130 ? 56 : 64;
  return `<!doctype html><meta charset=utf-8>
<link href="https://fonts.googleapis.com/css2?family=Andika:wght@400;700&display=block" rel=stylesheet>
<style>
html,body{margin:0;width:${W}px;height:${H}px;overflow:hidden;background:#10233f;font-family:Andika,sans-serif}
.bg{position:absolute;inset:-60px;background:url('${img}') center/cover;filter:blur(40px) brightness(.55)}
.pic{position:absolute;left:0;top:300px;width:${W}px;height:${(W * 9) / 16}px;object-fit:contain;box-shadow:0 20px 60px #0008}
.card{position:absolute;left:60px;right:60px;top:980px;bottom:300px;background:#FFF8F0;border-radius:40px;
  display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:30px 50px;color:#10233f;
  font-size:${size}px;line-height:1.22;hyphens:none;overflow-wrap:normal;box-shadow:0 20px 60px #0006}
.card span{display:block}
.t{font-weight:700;font-size:84px;line-height:1.1}.by{margin-top:20px;font-size:48px}
.tag{position:absolute;top:190px;width:100%;text-align:center;color:#FBBF24;font-weight:700;font-size:40px;letter-spacing:1px}
</style>
<div class=bg></div><div class=tag>CHRISTEBOB GOES FISHING</div>
<img class=pic src="${img}"><div class=card>${words}</div>`;
};

const seconds = (b, i) => {
  if (existsSync(audio(i))) {
    const d = execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', audio(i)]);
    return parseFloat(String(d)) + 0.8;
  }
  const words = b.lines.join(' ').split(/\s+/).filter(Boolean).length;
  return b.kind === 'page' ? Math.max(3, 1.5 + words / 2.6) : 3;
};

mkdirSync(WORK, { recursive: true });
mkdirSync(resolve(OUT, '..'), { recursive: true });

const durs = [];
BEATS.forEach((b, i) => {
  const html = join(WORK, `b${i}.html`);
  const png = join(WORK, `b${String(i).padStart(2, '0')}.png`);
  writeFileSync(html, page(b));
  execFileSync(CHROME, ['--headless=new', '--hide-scrollbars', '--allow-file-access-from-files',
    `--window-size=${W},${H}`, '--virtual-time-budget=4000', `--screenshot=${png}`, pathToFileURL(html).href],
    { stdio: 'ignore' });
  durs.push(seconds(b, i));
});

// Each frame becomes a clip with a gentle push-in, then the clips cross-fade.
const args = ['-y', '-loglevel', 'error'];
BEATS.forEach((_, i) => args.push('-i', join(WORK, `b${String(i).padStart(2, '0')}.png`)));
let f = '';
BEATS.forEach((_, i) => {
  const frames = Math.round((durs[i] + FADE) * 30);
  f += `[${i}:v]scale=${W * 2}:${H * 2},zoompan=z='1+0.03*on/${frames}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=${frames}:s=${W}x${H}:fps=30,setsar=1[v${i}];`;
});
let last = 'v0', t = 0;
for (let i = 1; i < BEATS.length; i++) {
  t += durs[i - 1];
  const o = `x${i}`;
  f += `[${last}][v${i}]xfade=transition=fade:duration=${FADE}:offset=${t.toFixed(3)}[${o}];`;
  last = o;
}
f = f.replace(/;$/, '');
const haveAudio = BEATS.every((_, i) => existsSync(audio(i)));
if (haveAudio) {
  // Each line starts as its frame begins; the gap after it fills its slot.
  const list = join(WORK, 'audio.txt');
  writeFileSync(list, 'ffconcat version 1.0\n' + BEATS.map((_, i) => `file '${audio(i)}'\nduration ${durs[i]}`).join('\n'));
  args.push('-f', 'concat', '-safe', '0', '-i', list);
}
args.push('-filter_complex', f, '-map', `[${last}]`);
if (haveAudio) args.push('-map', `${BEATS.length}:a`, '-c:a', 'aac', '-b:a', '192k');
args.push('-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '20', '-movflags', '+faststart', OUT);
execFileSync('ffmpeg', args, { stdio: 'inherit' });
console.log(`${OUT}  ${durs.reduce((a, b) => a + b, 0).toFixed(1)} s  ${haveAudio ? 'with narration' : 'silent (no narration yet)'}`);
