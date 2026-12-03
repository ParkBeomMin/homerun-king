import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
const key = fs.readFileSync('/Users/bmpark/.aside/u/0/projects/yir-night-radio/.env.gemini','utf8').match(/GEMINI_API_KEY=(\S+)/)[1];
const lines = [
 ['Umpire','스트라이크!'], ['Umpire','볼!'], ['Umpire','삼진 아웃!'], ['Umpire','볼넷!'],
 ['Caster','홈런!'], ['Caster','홈런입니다!'], ['Caster','넘어갔습니다! 홈런!'], ['Caster','장외 홈런!!'], ['Caster','넘어갑니다~ 특대 홈런!!'], ['Caster','나이스!'],
];
const style = 'A Korean baseball game. Umpire: a strict, loud male baseball umpire making short sharp calls with a deep voice. Caster: a very excited male Korean sports broadcaster shouting with huge energy. Read every line exactly as written in Korean, and leave a clear one-second pause of silence between every single line.';
const prompt = style + '\n\nTTS the following conversation between Umpire and Caster:\n' + lines.map(l => `${l[0]}: ${l[1]}`).join('\n');
const body = JSON.stringify({ contents:[{role:'user',parts:[{text:prompt}]}], generationConfig:{ temperature:1, responseModalities:['AUDIO'], speechConfig:{ multiSpeakerVoiceConfig:{ speakerVoiceConfigs:[
  {speaker:'Umpire', voiceConfig:{prebuiltVoiceConfig:{voiceName:'Algenib'}}}, {speaker:'Caster', voiceConfig:{prebuiltVoiceConfig:{voiceName:'Fenrir'}}} ] } } } });
fs.writeFileSync('req.json', body);
const out = execFileSync('curl',['-sS','-w','\n%{http_code}','-X','POST','https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent','-H',`x-goog-api-key: ${key}`,'-H','Content-Type: application/json','--data-binary','@req.json'],{maxBuffer:1e8}).toString();
const code = out.slice(out.lastIndexOf('\n')+1), json = out.slice(0,out.lastIndexOf('\n'));
console.log('HTTP', code);
if (code !== '200') { console.log(json.slice(0,500)); process.exit(1); }
const part = JSON.parse(json).candidates[0].content.parts.find(p=>p.inlineData);
const pcm = Buffer.from(part.inlineData.data,'base64'); const rate = +(part.inlineData.mimeType.match(/rate=(\d+)/)?.[1]||24000);
const h = Buffer.alloc(44); h.write('RIFF',0); h.writeUInt32LE(36+pcm.length,4); h.write('WAVE',8); h.write('fmt ',12); h.writeUInt32LE(16,16); h.writeUInt16LE(1,20); h.writeUInt16LE(1,22); h.writeUInt32LE(rate,24); h.writeUInt32LE(rate*2,28); h.writeUInt16LE(2,32); h.writeUInt16LE(16,34); h.write('data',36); h.writeUInt32LE(pcm.length,40);
fs.writeFileSync('all.wav', Buffer.concat([h,pcm])); console.log('saved', pcm.length/2/rate, 'sec');
