/* ===== KINETIC TEXT TO VIDEO ===== */
(()=>{
const cv=$('kcv'),g=cv.getContext('2d'),W=720,H=1280;
const TH={cream:['#f8efe1','#241c1c','#c01c2c'],night:['#0f1020','#f5f3ea','#ffd23f'],ocean:['#e6f4f1','#0b2545','#0077b6'],fire:['#1a0b07','#fff3e6','#ff6b1a'],lavender:['#171329','#f4eaff','#b99cff'],mint:['#e8fff5','#12372c','#0c9b73']};
let blocks=[],T=0,len=0,playing=false,last=0,audio=null,node=null,rec=null,popped=-1;
const font=s=>`700 ${s}px Oswald, "Arial Narrow", sans-serif-condensed, sans-serif`;
function build(){
  const [bg,ink,hot]=TH[$('kth').value];
  let src=$('ktext').value,lines=src.split('\n');
  lines=lines.map(x=>x.trim()).filter(Boolean);
  if(!lines.length){$('kmsg').textContent='Type or paste your words first.';return false}
  let at=0;
  blocks=lines.map(line=>{
    let words=(line.match(/\*[^*]+\*\S*|\S+/g)||[]).map(w=>({t:w.replace(/\*/g,''),big:w.startsWith('*')}));
    if(!words.some(w=>w.big)){const m=words.reduce((a,b)=>b.t.length>a.t.length?b:a);m.big=true}
    const rows=[];
    for(const w of words){const r=rows.at(-1);if(!w.big&&r&&!r[0].big&&r.length<3&&r.map(x=>x.t).join(' ').length+w.t.length<13)r.push(w);else rows.push([w])}
    const sizes=rows.map(r=>{let s=r[0].big?170:88;g.font=font(s);const wide=g.measureText(r.map(x=>x.t).join(' ')).width;return wide>W*.66?s*W*.66/wide:s});
    const total=sizes.reduce((a,s)=>a+s*1.08,0),fit=Math.min(1,H*.6/total);
    const c=document.createElement('canvas');c.width=W*.7;c.height=Math.ceil(total*fit+40);
    const b={c,words:[],start:at};let y=0,n=0;
    rows.forEach((r,i)=>{const s=sizes[i]*fit;y+=s*1.08;g.font=font(s);let x=(c.width-g.measureText(r.map(q=>q.t).join(' ')).width)/2;
      for(const q of r){const width=g.measureText(q.t).width;b.words.push({...q,x,y,s,width,at:at+n++*+$('kspd').value,color:q.big?hot:ink});x+=g.measureText(q.t+' ').width}});
    at+=words.length*+$('kspd').value+.9;b.end=at;return b;
  });
  len=at+.6;
  if(audio&&isFinite(audio.duration)){const k=audio.duration/len;blocks.forEach(b=>{b.start*=k;b.end*=k;b.words.forEach(w=>w.at*=k)});len=audio.duration}
  return true;
}
function paint(b,t){ /* draw one block, word by word */
  const x=b.c.getContext('2d');x.clearRect(0,0,b.c.width,b.c.height);
  for(const w of b.words){
    const k=Math.min(1,(t-w.at)/.18);if(k<=0)continue;const e=1-(1-k)**3;
    x.globalAlpha=e;x.font=font(w.s);x.fillStyle=w.color;x.textAlign='left';x.fillText(w.t,w.x,w.y+(1-e)*40);
    if(w.big){x.strokeStyle=w.color;x.lineWidth=w.s*.05;x.lineCap='round';const u=Math.min(1,Math.max(0,(t-w.at-.15)/.3));
      if(u){x.beginPath();x.moveTo(w.x,w.y+w.s*.14);x.quadraticCurveTo(w.x+w.width*u*.5,w.y+w.s*.06,w.x+w.width*u,w.y+w.s*.1);x.stroke()}}
  }
  x.globalAlpha=1;
}
/* fold a finished block into a side wall, in perspective. side: 1 right, -1 left */
function wall(b,fold,side){
  const c=b.c,f=900,a=fold*1.15,hinge=side*c.width/2*fold*.62,cy=H*.46-fold*H*.2,N=70,sw=c.width/N;
  for(let i=0;i<N;i++){
    const pt=j=>{const u=j*sw-c.width/2,d=u*side+c.width/2*fold;
      const X=fold<.001?u:hinge+side*(u*side+c.width/2*fold*.4)*Math.cos(a),Z=-Math.max(0,d)*Math.sin(a)*.55,p=f/(f+Z);return[W/2+X*p,p]};
    const [x0,p0]=pt(i),[x1]=pt(i+1),h=c.height*p0;
    g.drawImage(c,i*sw,0,sw,c.height,x0,cy-h/2,x1-x0+1,h);
  }
}
function draw(t){
  const [bg,ink,hot]=TH[$('kth').value];const template=$('ktpl')?.value||'bold';g.fillStyle=bg;g.fillRect(0,0,W,H);
  if(template==='news'){g.fillStyle=hot;g.fillRect(0,0,W,150);g.fillStyle=bg;g.font=font(48);g.textAlign='left';g.fillText('BREAKING',52,98);}
  if(template==='birthday'){g.globalAlpha=.22;for(let i=0;i<18;i++){g.fillStyle=i%2?hot:ink;g.beginPath();g.arc((i*137)%W,(i*211)%H,8+(i%4)*5,0,Math.PI*2);g.fill()}g.globalAlpha=1;}
  if(template==='quote'){g.strokeStyle=hot;g.lineWidth=10;g.strokeRect(42,180,W-84,H-360);g.font=font(150);g.fillStyle=hot;g.textAlign='left';g.fillText('“',70,330);}
  if(template==='explainer'){g.fillStyle=hot;g.fillRect(48,120,W-96,12);g.fillStyle=ink;g.font=font(32);g.textAlign='left';g.fillText('QUICK EXPLAINER',52,90);}
  if(template==='promo'){g.fillStyle=hot;g.fillRect(0,H-260,W,260);g.fillStyle=bg;g.font=font(54);g.textAlign='center';g.fillText('LEARN MORE',W/2,H-155);}
  if(template==='minimal'){g.fillStyle=hot;g.fillRect(0,H*.78,W,8);}
  if(template==='cinematic'){g.fillStyle='#000';g.fillRect(0,0,W,120);g.fillRect(0,H-120,W,120);}
  if(template==='comic'){g.strokeStyle=hot;g.lineWidth=18;g.strokeRect(24,24,W-48,H-48);}
  if(template==='countdown'){g.fillStyle=hot;g.font=font(320);g.textAlign='center';g.globalAlpha=.16;g.fillText(String(Math.max(1,blocks.findIndex(b=>t<b.end)+1)),W/2,H*.62);g.globalAlpha=1;}
  let i=blocks.findIndex(b=>t<b.end);if(i<0)i=blocks.length-1;
  if(i>=0){
    const b=blocks[i],prev=blocks[i-1],k=Math.min(1,(t-b.start)/.45),e=k*k*(3-2*k),side=i%2?-1:1;
    if(prev){paint(prev,1e9);g.globalAlpha=1-.1*e;wall(prev,e,side);g.globalAlpha=1}
    paint(b,t);const zoom=1+Math.min(.06,(t-b.start)*.02);let y=H*(prev?.56:.48),x=W/2-(prev?side*W*.12:0);if(template==='explainer'||template==='minimal')y=H*.45;if(template==='cinematic')y=H*.5;if(template==='promo')y=H*.42;
    g.save();g.translate(x,y);g.scale(zoom,zoom);if(template==='comic')g.rotate(Math.sin(t*3)*.012);if(template==='birthday')g.rotate(Math.sin(t*2)*.008);g.drawImage(b.c,-b.c.width/2,-b.c.height/2);g.restore();
  }
  if($('kman').checked){ /* articulated stickman presenter */
    if(window.StickGenRenderer){
      window.StickGenRenderer.drawCharacter(g,{
        x:W*.5,y:H-98,scale:.92,dir:1,kind:'stickman',action:playing?'talking':'waving',
        expression:'happy',t,accent:hot,showTie:true,
        darkMode:['night','fire','lavender'].includes($('kth').value),showShadow:true
      });
    }else{
      const x=W*.5,y=H-120,s=Math.sin(t*6);g.strokeStyle=ink;g.lineWidth=9;g.lineCap='round';g.beginPath();g.arc(x,y-130,28,0,7);
      g.moveTo(x,y-102);g.lineTo(x,y-45);g.lineTo(x-28,y);g.moveTo(x,y-45);g.lineTo(x+28,y);
      g.moveTo(x-45,y-55-Math.max(0,s)*25);g.lineTo(x,y-88);g.lineTo(x+48,y-95+s*20);g.stroke();
    }
  }
  g.fillStyle=ink;g.textAlign='center';g.font=font(34);g.fillText($('khandle').value,W/2,H-60);
}
function stop(){playing=false;if(audio)audio.pause();if(rec&&rec.state!=='inactive')rec.stop()}
function start(){if(!build())return false;initSound();ac.resume();T=0;popped=-1;playing=true;last=performance.now();if(audio){audio.currentTime=0;audio.play()}return true}
function frame(now){
  requestAnimationFrame(frame);if(!$('kinetic').classList.contains('on'))return;
  if(playing){T=audio?audio.currentTime:T+Math.min(.1,(now-last)/1000);
    const n=blocks.reduce((a,b)=>a+b.words.filter(w=>w.at<=T).length,0);
    if(n!==popped){popped=n;if($('ksnd').checked)tone(520+n%3*90,.05,.06,'triangle')}
    if(T>=len||audio&&audio.ended)stop()}
  last=now;draw(T);
}
$('kplay').onclick=()=>{if(!rec)start()};$('kpause').onclick=stop;

$('kprompt').onclick=async()=>{
  const topic=$('ktopic').value.trim();if(!topic){$('kmsg').textContent='Type a topic first.';return}
  const text=`Write a short vertical video script about: ${topic}
Mood: ${$('kmood').value}. Write ${$('kn').value} screens.
Reply with ONLY the lines, one screen per line, no numbers and no explanation.
Each line has 4 to 10 words. Wrap the ONE most powerful word in each line with *stars*.
The first line must hook the viewer. The last line must be a short punchline.
Write original words only; do not copy songs or poems.`;
  $('kout').value=text;try{await navigator.clipboard.writeText(text);$('kmsg').textContent='Prompt copied. Paste it into Gemini, then paste the reply in the words box.'}catch(e){$('kmsg').textContent='Prompt is below. Copy it into Gemini.'}
};
$('kvoice').onchange=e=>{const f=e.target.files[0];if(!f)return;stop();const a=new Audio(URL.createObjectURL(f));a.onloadedmetadata=()=>{audio=a;node=null;build();$('kmsg').textContent='Voiceover added. The words will fit its length.'}};
$('krec').onclick=async()=>{
  if(rec){stop();return}
  if(!window.MediaRecorder||!cv.captureStream){$('kmsg').textContent='This browser cannot record.';return}
  if(!start())return;const stream=cv.captureStream(30);
  let audioTrack=null;try{if(audio){if(!node){node=ac.createMediaElementSource(audio);node.connect(ac.destination);node.connect(mix)}audioTrack=mix?.stream?.getAudioTracks?.()[0]||null}}catch(e){$('kmsg').textContent='Recording video without audio: audio output is unavailable.'}if(audioTrack)stream.addTrack(audioTrack);
  const type=['video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm','video/mp4'].find(m=>MediaRecorder.isTypeSupported(m));if(!type){stop();stream.getTracks().forEach(t=>t.stop());$('kmsg').textContent='Recording is not supported by this browser. Try Chrome or Firefox.';return}
  const chunks=[],r=new MediaRecorder(stream,{mimeType:type,videoBitsPerSecond:5000000});r.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};r.onerror=()=>{$('kmsg').textContent='The browser could not finish recording. Try a shorter clip.'};
  r.onstop=()=>{rec=null;stream.getTracks().forEach(t=>t.stop());$('krec').textContent='Record video';if(chunks.length)save(new Blob(chunks,{type}),'stickgen-text.'+(type.includes('mp4')?'mp4':'webm'));else $('kmsg').textContent='No video data was recorded.'};
  rec=r;r.start(500);$('krec').textContent='Stop and save';
};
for(const id of ['ktext','kth','kspd','kman','khandle','ktpl'])$(id).addEventListener('input',()=>{if(!playing&&$('ktext').value.trim()&&build())T=len-.7});
$('ktext').value='Your big day is *tomorrow,*\nbut your plan is still *empty.*\nStart with one *small* step\nand just *begin.*';
const ready=()=>{build();T=len-.7};ready();if(document.fonts)document.fonts.load(font(50)).then(ready,ready);
requestAnimationFrame(frame);
})();