/* ===== CAST STUDIO ===== */
(()=>{
const ACTIONS=['stand','sit','walk','run','talk','laugh','point','nod','shake head','clap','think','surprised','angry','wave','type','write','sleep'];
const cv=$('ccv'),g=cv.getContext('2d'),COL=['#1d4ed8','#c2255c','#2b9348','#f59e0b','#7c3aed','#0d9488','#ef4444','#64748b','#be185d','#15803d'];
let P={chars:[],clips:[],len:12,podcast:false},sel=new Set(),T=0,playing=false,last=0,drag=null,hits=[],rec=null,D=null,uid=1,handle=null;
const make=(o={})=>{const n=P.chars.length;return{id:uid++,name:'Person '+(n+1),color:COL[n%10],skin:'#8d5524',hair:'#141010',clothes:COL[n%10],height:1,x:20+n*13%70,y:0,scale:1,dir:1,z:0,hidden:false,locked:false,rigPose:{torso:0,head:0,leftArm:0,rightArm:0,leftElbow:0,rightElbow:0,legSpread:0},...o}};
const presetById=Object.fromEntries((window.StickGenCharacterCatalog||[]).map(p=>[p.id,p]));
const makePreset=id=>{const p=presetById[id];if(!p)return make();return make({name:p.name,color:p.clothes,skin:p.skin,hair:p.hair,clothes:p.clothes,height:p.height,bodyType:p.bodyType,hairStyle:p.hairStyle,outfitStyle:p.outfitStyle,accessory:p.accessory,accent:p.accent,role:p.role,presetId:p.id})};
const crowdSpot=(i)=>({x:4+(i*37%100)*.92+(i%3),row:i%4});
const persist=()=>{try{localStorage.setItem('stickgen-cast',JSON.stringify(P))}catch(e){}};
const clip=(c,t)=>[...P.clips].reverse().find(k=>k.c===c.id&&t>=k.start&&t<k.end);
const speaker=t=>P.chars.find(c=>!c.hidden&&clip(c,t)?.action==='talk');

/* one pose for 2D and 3D. arms: [shoulderForward, shoulderOut, elbow] */
function pose(c,t,i){
  const k=clip(c,t),sp=speaker(t),a=k?k.action:P.podcast?'sit':'stand';
  const q={a,sit:P.podcast||a==='sit',L:[0,.15,.15],R:[0,.15,.15],nod:0,turn:0,mouth:0,smile:0,y:0,walk:0,blink:(t+i*.9)%3.3<.12,angry:a==='angry',text:''};
  if(a==='talk'){const u=t-k.start,talking=u<Math.max(1,(k.text||'').length/14);q.text=k.text||'';q.mouth=talking?Math.abs(Math.sin(u*13))*(Math.sin(u*4.3)>-.8):0;q.nod=Math.sin(u*5)*.08;q.R=[.7+Math.sin(u*3)*.3,.3,1.1+Math.sin(u*5)*.3]}
  else if(sp&&sp!==c&&!k){const u=(t+i*1.7)%4;q.nod=u<.8?Math.sin(u*8)*.14:0;q.smile=u>2?1:0}
  if(a==='laugh'){q.mouth=.6+Math.abs(Math.sin(t*11))*.4;q.smile=1;q.nod=-.2+Math.sin(t*11)*.08;q.y=Math.abs(Math.sin(t*11))*.06}
  if(a==='point')q.R=[1.55,.1,0];
  if(a==='nod')q.nod=Math.sin(t*7)*.25;
  if(a==='shake head')q.turn=Math.sin(t*8)*.5;
  if(a==='clap'){const o=Math.abs(Math.sin(t*9))*.35;q.L=q.R=[1.1,o-.3,.7];q.smile=1}
  if(a==='think'){q.R=[.7,-.15,2.3];q.nod=.1}
  if(a==='surprised'){q.L=q.R=[0,2.3,.4];q.mouth=1;q.y=Math.abs(Math.sin(Math.min((t-k.start)*4,Math.PI)))*.4}
  if(a==='angry'){q.L=q.R=[.5,.3,1.7];q.turn=Math.sin(t*30)*.08}
  if(a==='wave')q.R=[.1,2.3+Math.sin(t*9)*.35,.2];
  if(a==='type'){q.L=[.45,.1,1.2+Math.sin(t*17)*.15];q.R=[.45,.1,1.2+Math.cos(t*19)*.15];q.nod=.12}
  if(a==='write'){q.R=[.6,.05,1.3+Math.sin(t*12)*.12];q.L=[.4,.1,1.2];q.nod=.3}
  if(a==='sleep'){q.sit=true;q.nod=.55+Math.sin(t*1.5)*.04;q.blink=true;q.L=q.R=[.3,.1,.6]}
  if(a==='walk'||a==='run'){const s=a==='run'?11:6;q.walk=Math.sin(t*s)*(a==='run'?.9:.5);q.sit=false;q.L=[-q.walk,.1,.4];q.R=[q.walk,.1,.4]}
  const rp=c.rigPose||{};const keys=[...(c.rigKeys||[])].sort((a,b)=>a.time-b.time);let animated={...rp};if(keys.length){let before=keys[0],after=keys[keys.length-1];for(let j=0;j<keys.length;j++){if(keys[j].time<=t)before=keys[j];if(keys[j].time>=t){after=keys[j];break}}const span=after.time-before.time,u=span>0?Math.max(0,Math.min(1,(t-before.time)/span)):0;for(const key of Object.keys(before.values||{})){const av=Number(before.values[key])||0,bv=Number(after.values?.[key]??av);animated[key]=av+(bv-av)*u}}q.torsoLean=Number(animated.torso)||0;q.headTilt=Number(animated.head)||0;q.legSpread=Number(animated.legSpread)||0;q.faceExpression=c.faceExpression||'neutral';q.handPose=c.handPose||'open';q.L=[q.L[0],q.L[1]+(Number(animated.leftArm)||0)*Math.PI/180,q.L[2]+(Number(animated.leftElbow)||0)*Math.PI/180];q.R=[q.R[0],q.R[1]+(Number(animated.rightArm)||0)*Math.PI/180,q.R[2]+(Number(animated.rightElbow)||0)*Math.PI/180];q.torsoLean*=Math.PI/180;q.headTilt*=Math.PI/180;q.legSpread*=Math.PI/180;if(q.faceExpression==='happy'){q.smile=1;q.mouth=Math.max(q.mouth,.12)}else if(q.faceExpression==='sad'){q.smile=0;q.nod+=.08}else if(q.faceExpression==='angry'){q.angry=true;q.smile=0}else if(q.faceExpression==='surprised'){q.mouth=Math.max(q.mouth,.8)}
  return q;
}
function camera(){ /* wide, then close-up on whoever talks */
  const s=speaker(T);return $('cauto').checked&&playing&&s&&(T>1.5)?s:null;
}

/* ---------- 2D ---------- */
const ln=(...p)=>{g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.stroke()};
const rc=(x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(x,y,w,h)};
const dt=(x,y,r,f)=>{g.fillStyle=f;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
function puppet(c,q,H){
  const unit=H/720*c.scale*(c.height||1);
  const px=c.x/100*cv.width,py=H*.79-c.y/100*H;
  if(window.StickGenRenderer){
    const rawKind=(c.outfitStyle==='armor'||c.role==='robot')?'robot':c.role==='stickman'?'stickman':c.bodyType==='curvy'?'human_woman':'human_man';
    window.StickGenRenderer.drawCharacter(g,{
      x:px,y:py,scale:unit*1.12,dir:c.dir,kind:rawKind,action:q.a==='sit'?'sitting':q.a,
      expression:q.faceExpression||((q.angry)?'angry':q.smile>.4?'happy':'neutral'),
      t:T,skin:c.skin,hair:c.hair,clothes:c.clothes,accent:c.accent||'#f06438',
      bodyType:c.bodyType||'average',hairStyle:c.hairStyle||'short',outfitStyle:c.outfitStyle||'casual',
      accessory:c.accessory||'none',handPose:c.handPose||'open',rigPose:c.rigPose||null,
      sit:!!q.sit,podcast:!!P.podcast,mouthOverride:q.mouth,darkMode:false,seed:c.id||0
    });
    return;
  }
  const h=c.height;g.save();g.translate(px,py);g.scale(unit*c.dir,unit);
  const hip=q.sit?-80:-140*h,neck=hip-110*h,head=neck-42-q.y*60;g.translate(0,-q.y*60);g.lineCap='round';g.lineWidth=18;
  g.rotate(q.torsoLean||0);g.strokeStyle='#2f3b52';
  for(const i of [-1,1]){if(q.sit)ln(i*8,hip,55+i*8,hip,55+i*8,0);else ln(i*14,hip,i*22+i*q.walk*60,q.y*60)}
  g.lineWidth=44;g.strokeStyle=c.clothes;ln(0,neck+28,0,hip-10);
  g.translate(q.turn*14,head);g.rotate(q.nod+(q.headTilt||0));dt(0,0,36,c.skin);g.restore();
}
const crowdHop=(t,i)=>T<(P.crowdEnd||0)&&{laugh:Math.abs(Math.sin(t*11+i)),run:Math.abs(Math.sin(t*10+i)),clap:.2}[P.crowdAct]||0;
function set2d(W,H){
  if(!P.podcast){
    if(window.StickGenRenderer){window.StickGenRenderer.drawStageBackground(g,'office',W,H,T);return}
    rc(0,0,W,H,'#dce4ec');rc(0,H*.79,W,H*.21,'#7d8a99');return;
  }
  // Warm acoustic wood-slat podcast studio
  const wall=g.createLinearGradient(0,0,0,H*.79);wall.addColorStop(0,'#1f1917');wall.addColorStop(1,'#2c221e');g.fillStyle=wall;g.fillRect(0,0,W,H*.79);
  g.fillStyle='rgba(255,214,170,0.06)';for(let x=0;x<W;x+=28)g.fillRect(x,0,12,H*.79);
  // Warm ceiling spot pool
  const spot=g.createRadialGradient(W/2,H*.15,30,W/2,H*.45,W*.5);spot.addColorStop(0,'rgba(240,140,80,0.18)');spot.addColorStop(1,'rgba(240,140,80,0)');g.fillStyle=spot;g.fillRect(0,0,W,H*.79);
  // Floor
  rc(0,H*.79,W,H*.21,'#141110');
  // Floating acoustic shelf + books
  rc(W*.06,H*.23,W*.22,H*.02,'#5e3d28');for(let i=0;i<7;i++)rc(W*.072+i*W*.027,H*.13+(i%3)*6,W*.02,H*.1-(i%3)*6,['#f06438','#3b7ea1','#e8c547','#5d8a70','#c44b52','#8e969e','#d98324'][i]);
  // Crisp neon ON AIR sign
  g.save();g.font=`800 ${Math.round(H*.055)}px "Bricolage Grotesque", sans-serif`;g.textAlign='center';
  g.fillStyle='#161212';g.strokeStyle='#f06438';g.lineWidth=3;g.beginPath();g.roundRect(W/2-H*.16,H*.11,H*.32,H*.1,12);g.fill();g.stroke();
  g.shadowColor='#f06438';g.shadowBlur=18;g.fillStyle='#ffb399';g.fillText('ON AIR',W/2,H*.18);g.restore();
  // Studio potted plant
  g.fillStyle='#9c6344';g.beginPath();g.roundRect(W*.88,H*.68,W*.05,H*.11,6);g.fill();
  for(const [dx,dy,r] of [[0,-6,.042],[-.025,-2,.036],[.028,-1,.034]])dt(W*(.905+dx),H*(.64+dy/100),H*r,'#3d6e52');
}
function table2d(W,H){
  const y=H*.68;
  // Studio desk surface with subtle edge highlight
  const desk=g.createLinearGradient(0,y,0,y+H*.03);desk.addColorStop(0,'#7a5136');desk.addColorStop(1,'#4d3120');g.fillStyle=desk;g.beginPath();g.roundRect(W*.24,y,W*.52,H*.028,6);g.fill();
  rc(W*.27,y+H*.026,W*.022,H*.11,'#2c1c13');rc(W*.708,y+H*.026,W*.022,H*.11,'#2c1c13');
  // Sleek laptop
  g.fillStyle='#23262e';g.beginPath();g.roundRect(W*.455,y-H*.072,W*.09,H*.068,5);g.fill();rc(W*.44,y-H*.008,W*.12,H*.01,'#484f5c');
  // Dual articulated boom arms & studio condensers
  g.strokeStyle='#1b1d22';g.lineWidth=6;g.lineCap='round';
  for(const i of [-1,1]){ln(W*(.5+i*.06),y,W*(.5+i*.09),H*.46,W*(.5+i*.15),H*.51);g.fillStyle='#2a2d36';g.beginPath();g.roundRect(W*(.5+i*.15)-10,H*.48,20,34,9);g.fill();g.strokeStyle='#f06438';g.lineWidth=2;g.stroke();g.strokeStyle='#1b1d22';g.lineWidth=6;g.fillStyle='#f4f3ef';g.beginPath();g.roundRect(W*(.5+i*.21)-10,y-24,20,24,4);g.fill()}
}
function draw2d(t){
  const W=cv.width,H=cv.height,cam=camera();hits=[];g.save();
  if(cam){g.translate(W/2,H*.5);g.scale(1.8,1.8);g.translate(-cam.x/100*W,-(H*.5-cam.y/100*H))}
  set2d(W,H);
  for(let i=(P.crowd||0)-1;i>=0;i--){const {x,row}=crowdSpot(i),px=x/100*W,hop=crowdHop(t,i)*H*.03,py=H*(.66+row*.035)-hop,k=H/720*(.7+row*.08);
    rc(px-9*k,py-46*k,18*k,46*k,COL[i%10]);dt(px,py-58*k,12*k,['#8d5524','#c68642','#5c3a21'][i%3]);
    if(P.crowdAct==='clap'||P.crowdAct==='laugh'){g.strokeStyle=COL[i%10];g.lineWidth=5*k;ln(px-8*k,py-38*k,px-(P.crowdAct==='clap'?2+Math.abs(Math.sin(t*9+i))*14:20)*k,py-30*k);ln(px+8*k,py-38*k,px+(P.crowdAct==='clap'?2+Math.abs(Math.sin(t*9+i))*14:20)*k,py-30*k)}}
  [...P.chars].sort((a,b)=>a.z-b.z).forEach(c=>{if(c.hidden)return;puppet(c,pose(c,t,c.id),H);
    const x=c.x/100*W,y=H*.78-c.y/100*H;hits.push({c,x,y:y-150*c.scale*H/720});if(sel.has(c.id)&&!playing){g.strokeStyle='#ffd23f';g.lineWidth=4;g.strokeRect(x-50,y-310*c.scale*H/720,100,310*c.scale*H/720)}});
  if(P.podcast)table2d(W,H);
  g.restore();
}

/* ---------- 3D ---------- */
function setup(){
  const r=new THREE.WebGLRenderer({antialias:true}),scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(40,16/9,.1,100);
  r.toneMapping=THREE.ACESFilmicToneMapping;r.outputColorSpace=THREE.SRGBColorSpace;r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;
  const hemi=new THREE.HemisphereLight(0xffffff,0x554433,1.4),sun=new THREE.DirectionalLight(0xffffff,2);sun.position.set(3,8,6);sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-9,right:9,top:9,bottom:-9});scene.add(hemi,sun);
  const floor=cube(30,.2,20,0x8d99ae,0,-.1,0,scene),room=new THREE.Group();scene.add(room);
  cube(18,9,.2,0x8a625a,0,4,-4,room);cube(3.6,.12,.6,0x6f4518,-4.2,4,-3.6,room);for(let i=0;i<9;i++)cube(.25,.9-(i%3)*.15,.4,COL[i],-5.6+i*.35,4.5-(i%3)*.07,-3.6,room);
  for(const x of [-1,0,1]){const n=cube(.8,.14,.1,0xff66ee,x*.95,5,-3.8,room);n.material.emissive.set(0xff33dd)}const halo=glow('#ff77ee');halo.scale.set(5,2,1);halo.position.set(0,5,-3.7);room.add(halo);
  rod(.35,.25,.7,0xbc6c25,5,.35,-2.5,room);for(const [x,y] of [[0,0],[-.35,-.3],[.35,-.2]])ball(.45,0x2d6a4f,5+x,1.3+y,-2.5,room);
  cube(3.4,.14,1.6,0x8b5a2b,0,1.75,.2,room);for(const x of [-1.5,1.5])cube(.14,1.7,1.3,0x5c3a1e,x,.85,.2,room);
  cube(.9,.06,.6,0x222222,0,1.86,0,room);cube(.9,.6,.05,0x334155,0,2.15,-.3,room);
  for(const i of [-1,1]){rod(.04,.04,1.5,0x111111,i*.5,2.5,-.1,room).rotation.z=-i*.3;rod(.035,.035,1,0x111111,i*1.15,3.05,-.1,room).rotation.z=i*1.25;ball(.17,0x111111,i*1.55,2.85,.1,room);rod(.11,.09,.25,0xffffff,i*.9,1.96,.6,room)}
  const heads=new THREE.InstancedMesh(new THREE.SphereGeometry(.3,10,8),mat(0xffffff),100),torsos=new THREE.InstancedMesh(new THREE.CapsuleGeometry(.3,.8,3,8),mat(0xffffff),100);
  for(let i=0;i<100;i++){heads.setColorAt(i,new THREE.Color(['#8d5524','#c68642','#5c3a21'][i%3]));torsos.setColorAt(i,new THREE.Color(COL[i%10]))}
  heads.frustumCulled=torsos.frustumCulled=false;scene.add(heads,torsos);
  return{heads,torsos,dummy:new THREE.Object3D(),r,scene,cam,hemi,sun,floor,room,rigs:new Map(),ray:new THREE.Vector3()};
}
function body(c){
  const G=new THREE.Group(),h=c.height,hips=joint(G,0,2*h),torso=joint(hips,0,0);
  const body=cap(c.bodyType==='broad'?.5:c.bodyType==='slim'?.34:c.bodyType==='curvy'?.46:.42,1.5,c.clothes,0,.72,0,torso);body.scale.z=.7;if(c.outfitStyle==='coat'||c.outfitStyle==='robe'||c.outfitStyle==='armor'){cap(.48,1.2,c.accent||c.clothes,0,.7,.015,torso).scale.z=.72}if(c.outfitStyle==='hoodie'){ball(.2,c.clothes,0,1.32,.28,torso)}if(c.outfitStyle==='scrubs'||c.outfitStyle==='uniform'){mesh(new THREE.BoxGeometry(.18,.24,.04),c.accent||0xffffff,.22,.9,.36,torso)}const head=joint(torso,0,1.5);cap(.13,.4,c.skin,0,.08,0,head);
  const skull=ball(.48,c.skin,0,.55,0,head);const hair=mesh(new THREE.SphereGeometry(c.hairStyle==='afro'?.57:.51,24,12,0,Math.PI*2,0,c.hairStyle==='mohawk'?Math.PI*.22:Math.PI*.45),c.hair,0,.57,-.03,head);hair.rotation.x=-.3;if(c.hairStyle==='long'||c.hairStyle==='braids'){for(const x of [-.36,.36])cap(.09,.72,c.hair, x,.05,-.02,head)}if(['cap','helmet','crown'].includes(c.accessory)){cap(.54,.18,c.accessory==='helmet'?'#b9c6d5':c.accessory==='crown'?'#e5b83f':c.clothes,0,.91,0,head)}if(c.accessory==='glasses'){for(const x of [-.17,.17]){const ring=mesh(new THREE.TorusGeometry(.12,.025,8,18),0x202938,x,.38,.44,head)} }if(c.accessory==='headset'){mesh(new THREE.TorusGeometry(.56,.05,8,24,Math.PI),0x222222,0,.55,0,head)}
  const eyes=[-.16,.16].map(x=>{const e=joint(head,x,.62);ball(.08,0xffffff,0,0,.42,e);ball(.042,0x111111,0,0,.49,e);return e});
  const mouth=ball(.08,0x4a1010,0,.33,.45,head),lip=mesh(new THREE.TorusGeometry(.12,.025,8,16,Math.PI),0x4a1010,0,.37,.46,head);lip.rotation.z=Math.PI;const brows=[-1,1].map(side=>{const b=mesh(new THREE.BoxGeometry(.2,.045,.04),0x302018,side*.16,.72,.43,head);return b});
  const phones=new THREE.Group();head.add(phones);mesh(new THREE.TorusGeometry(.56,.05,8,24,Math.PI),0x222222,0,.55,0,phones);for(const x of [-.54,.54])ball(.17,0x222222,x,.55,0,phones);
  const arms=[-1,1].map(k=>{const s=joint(torso,k*.55,1.25);cap(.15,.8,c.clothes,0,-.4,0,s);const e=joint(s,0,-.8);cap(.12,.8,c.skin,0,-.4,0,e);ball(.16,c.skin,0,-.85,0,e);const fingers=new THREE.Group();e.add(fingers);for(let n=0;n<4;n++){const x=(n-1.5)*.075;cap(.025,.2,c.skin,x,-1.02,0,fingers).rotation.z=(n-1.5)*-.12}cap(.03,.16,c.skin,k*.18,-.91,.03,fingers).rotation.z=k*.55;return{s,e,k,fingers}});
  const legs=[-1,1].map(k=>{const hp=joint(hips,k*.23,0);cap(.2,h,0x2f3b52,0,-h/2,0,hp);const kn=joint(hp,0,-h);cap(.17,h,0x2f3b52,0,-h/2,0,kn);ball(.22,0x1b1b1b,0,-h,.14,kn).scale.set(.9,.5,1.5);return{hp,kn}});
  G.u={hips,head,skull,eyes,mouth,lip,brows,phones,arms,legs};return G;
}
const key=c=>[c.skin,c.hair,c.clothes,c.height,c.bodyType,c.hairStyle,c.outfitStyle,c.accessory,c.accent].join();
function draw3d(t){
  D=D||setup();const W=cv.width,H=cv.height,cam=camera(),{r,scene,rigs}=D;
  scene.background=new THREE.Color(P.podcast?0x2b1d1c:0xbde0fe);D.room.visible=P.podcast;D.floor.material.color.set(P.podcast?0x3a2a25:0x8d99ae);
  D.sun.color.set(P.podcast?0xffc58a:0xffffff);D.hemi.color.set(P.podcast?0xffd9b0:0xffffff);D.hemi.intensity=P.podcast?2.4:1.6;r.toneMappingExposure=P.podcast?1.35:1;
  for(const [id,m] of rigs)if(!P.chars.some(c=>c.id===id&&key(c)===m.k)){scene.remove(m.G);rigs.delete(id)}
  const pos=c=>[(c.x-50)/100*11,c.y/100*6,c.z*.7+(P.podcast?-.2:0)];
  for(const c of P.chars){
    if(!rigs.has(c.id)){const G=body(c);scene.add(G);rigs.set(c.id,{G,k:key(c)})}
    const {G}=rigs.get(c.id),u=G.u,q=pose(c,t,c.id),[x,y,z]=pos(c);G.visible=!c.hidden;
    G.position.set(x,y+q.y-(q.sit?(2*c.height-1.1)*c.scale:0),z);G.scale.setScalar(c.scale);G.rotation.y=c.dir*(q.walk?1.3:P.podcast?1:.25);
    G.rotation.z=q.torsoLean||0;u.head.rotation.set(q.nod+(q.headTilt||0),q.turn,0);
    u.arms.forEach(m=>{const a=m.k<0?q.L:q.R;m.s.rotation.set(-a[0],0,m.k*a[1]);m.e.rotation.x=-a[2];m.fingers.visible=q.handPose!=='fist';m.fingers.scale.setScalar(q.handPose==='point'?.82:1)});u.brows.forEach(b=>{b.rotation.z=q.faceExpression==='sad'?.2:q.faceExpression==='angry'?.35:0});
    u.legs.forEach((m,i)=>{m.hp.rotation.x=q.sit?-1.55:(i?-1:1)*q.walk;m.hp.rotation.z=(i?1:-1)*(q.legSpread||0)*.45;m.kn.rotation.x=q.sit?1.55:Math.abs(q.walk)*.6});
    u.eyes.forEach(e=>e.scale.y=q.blink?.1:1);u.mouth.visible=q.mouth>.05||!q.smile;u.mouth.scale.set(1.4,.3+q.mouth*1.3,.4);u.lip.visible=!u.mouth.visible;if(q.faceExpression==='happy')u.lip.visible=true;
    u.skull.material.color.set(q.angry?'#c1443c':c.skin);u.phones.visible=P.podcast;
  }
  const o=D.dummy,n=P.crowd||0;D.heads.count=D.torsos.count=n;
  for(let i=0;i<n;i++){const {x,row}=crowdSpot(i),wx=(x-50)/100*16,wz=-7+row*1.1,y=crowdHop(t,i)*.35;
    o.position.set(wx,.8+y,wz);o.updateMatrix();D.torsos.setMatrixAt(i,o.matrix);o.position.y=1.75+y;o.updateMatrix();D.heads.setMatrixAt(i,o.matrix)}
  D.heads.instanceMatrix.needsUpdate=D.torsos.instanceMatrix.needsUpdate=true;if(P.podcast&&n)D.room.visible=false;
  if(cam){const [x,y,z]=pos(cam);D.cam.position.set(x*.35,3.4+y,z+5.5);D.cam.lookAt(x,3+y,z)}
  else{const d=H>W?22:11.5;D.cam.position.set(0,4,d);D.cam.lookAt(0,2.4,0)}
  D.cam.aspect=W/H;D.cam.updateProjectionMatrix();r.setSize(Math.round(W*quality),Math.round(H*quality),false);r.shadowMap.enabled=quality===1;r.render(scene,D.cam);g.drawImage(r.domElement,0,0,W,H);
  hits=P.chars.filter(c=>!c.hidden).map(c=>{const [x,y,z]=pos(c);D.ray.set(x,y+2,z).project(D.cam);return{c,x:(D.ray.x+1)/2*W,y:(1-D.ray.y)/2*H}});
}

/* ---------- captions and loop ---------- */
function captions(){
  const c=speaker(T),W=cv.width,H=cv.height;if(!c)return;const q=pose(c,T,c.id);if(!q.text)return;
  g.font='bold 34px sans-serif';g.textAlign='center';
  const rows=[''];for(const w of q.text.split(' ')){const n=(rows.at(-1)+' '+w).trim();if(g.measureText(n).width>W*.82&&rows.at(-1))rows.push(w);else rows[rows.length-1]=n}
  const h=rows.length*42+60,y=H-h-16;rc(20,y,W-40,h,'rgba(0,0,0,.8)');rc(20,y,10,h,c.color);
  g.fillStyle=c.color;g.fillText(c.name,W/2,y+36);g.fillStyle='#fff';rows.forEach((s,i)=>g.fillText(s,W/2,y+78+i*42));
  const hit=hits.find(o=>o.c===c);
  if(hit&&!camera()){const t=q.text.length>26?q.text.slice(0,24)+'…':q.text,w=g.measureText(t).width+30,bx=Math.max(10,Math.min(W-w-10,hit.x-w/2)),by=Math.max(10,hit.y-H*.34);rc(bx,by,w,54,'#fff');g.fillStyle=c.color;g.fillText(t,bx+w/2,by+38)}
}
let frames=0,mark=0,quality=1;
function frame(now){
  requestAnimationFrame(frame);if(!$('cast').classList.contains('on')){last=now;mark=now;frames=0;return}
  frames++;if(now-mark>=1000){const fps=Math.round(frames*1000/(now-mark));frames=0;mark=now;if(fps<24)quality=Math.max(.5,quality-.25);$('cfps').textContent=fps+' FPS'+(quality<1?' · quality reduced':'')}
  const tall=$('cshape').value==='9:16';if(cv.width!==(tall?720:1280)){cv.width=tall?720:1280;cv.height=tall?1280:720}
  if(playing){T+=Math.min(.1,(now-last)/1000);if(T>=P.len){T=P.len;playing=false;if(rec)rec.stop()}
    const s=speaker(T);if(s&&master&&pose(s,T,s.id).mouth>.3&&Math.random()<.12)tone(160+s.id%5*45,.08,.05,'square')}
  last=now;
  try{if($('c3d').checked&&window.THREE)draw3d(T);else draw2d(T)}catch(e){console.error(e);$('c3d').checked=false;$('cmsg').textContent='3D error: '+e.message}
  handle=null;const h=!playing&&!rec&&hits.find(o=>sel.has(o.c.id)&&!o.c.locked);
  if(h){handle={c:h.c,x:Math.min(cv.width-24,h.x+70),y:Math.max(24,h.y-90)};rc(handle.x-20,handle.y-20,40,40,'#ffd23f');g.fillStyle='#000';g.font='bold 30px sans-serif';g.textAlign='center';g.fillText('⤢',handle.x,handle.y+11)}
  captions();$('chead').value=T;$('ctime').textContent=T.toFixed(1)+' / '+P.len+' s';
}

/* ---------- panels ---------- */
const chosen=()=>P.chars.filter(c=>sel.has(c.id));
function ui(){
  $('clist').replaceChildren(...P.chars.map(c=>{const b=document.createElement('button');b.textContent=(c.hidden?'🙈 ':'')+(c.locked?'🔒 ':'')+c.name;b.style.cssText=`background:${c.color};color:#fff;outline:${sel.has(c.id)?'3px solid #ffd23f':'none'}`;b.onclick=()=>{sel=new Set([c.id]);ui()};return b}));
  const c=chosen()[0];syncRigEditor();$('cprop').hidden=!c;if(c)for(const e of $('cprop').querySelectorAll('[data-k]'))e.value=c[e.dataset.k];const ps=$('cpreset');if(ps&&ps.value&&!presetById[ps.value])ps.value='';
  $('ctracks').replaceChildren(...P.chars.map(c=>{const row=document.createElement('div');row.className='trk';row.innerHTML='<b></b><div></div>';row.firstChild.textContent=c.name;
    for(const k of P.clips.filter(k=>k.c===c.id)){const i=document.createElement('i');i.textContent=k.action;i.style.cssText=`left:${k.start/P.len*100}%;width:${(k.end-k.start)/P.len*100}%;background:${c.color}`;
      i.onclick=()=>{sel=new Set([c.id]);$('cact').value=k.action;$('cfrom').value=k.start;$('cto').value=k.end;$('ctext').value=k.text||'';T=k.start;P.clips.splice(P.clips.indexOf(k),1);$('cmsg').textContent='Clip opened. Change it and tap Add clip, or leave it deleted.';ui()};row.lastChild.appendChild(i)}
    return row}));
  $('crowd').value=P.crowd||0;$('ccount').textContent=P.crowd||0;$('chead').max=P.len;$('clen').value=P.len;persist();
}
function addClip(c,action,start,end,text){
  if(text&&action==='talk')end=Math.max(end,+(start+text.length/14+.3).toFixed(1));
  P.clips=P.clips.filter(k=>k.c!==c.id||k.end<=start||k.start>=end);P.clips.push({c:c.id,action,start,end,text});P.len=Math.max(P.len,Math.ceil(end));
}function need(n){while(P.chars.length<n&&P.chars.length<10)P.chars.push(make())}
function formation(name){
  const count={Row:Math.max(3,P.chars.length),'Podcast 2':2,'Interview 3':3,'Family 4':4,Classroom:7}[name]||Math.max(3,P.chars.length);need(count);P.podcast=name==='Podcast 2';
  P.chars.forEach((c,i)=>{c.hidden=i>=count;if(i>=count)return;Object.assign(c,{y:0,z:0,dir:1,scale:1});
    if(name==='Row'){c.x=10+(i%5)*20;c.y=i<5?0:16;c.z=i<5?0:-2;c.scale=.65}
    if(name==='Line'){c.x=8+i*84/Math.max(1,count-1);c.scale=count>6?.7:1}
    if(name==='Circle'){const a=i/count*Math.PI*2;c.x=50+Math.cos(a)*32;c.y=Math.sin(a)*8+8;c.z=-Math.sin(a)*2;c.dir=Math.cos(a)>0?-1:1;c.scale=.75}
    if(name==='Podcast 2'){c.x=i?74:26;c.dir=i?-1:1}
    if(name==='Interview 3'){c.x=[22,52,78][i];c.dir=i?-1:1}
    if(name==='Family 4'){c.x=[26,44,62,76][i];c.scale=[1,.95,.7,.6][i]}
    if(name==='Classroom'){if(!i){c.x=14;c.scale=1.1}else{const n=i-1;c.x=42+n%3*20;c.y=n<3?14:0;c.z=n<3?-2:0;c.dir=-1;c.scale=.65;addClip(c,'sit',0,P.len,'')}}
  });
}
function podcast(){
  P={chars:[],clips:[],len:12,podcast:true};need(2);P.chars[0].name='Ada';P.chars[1].name='Tunde';formation('Podcast 2');
  addClip(P.chars[0],'talk',0,4,'Welcome to the show! Today we talk about saving money.');
  addClip(P.chars[1],'talk',4.5,8,'Thank you. I always start with a small amount.');
  addClip(P.chars[0],'laugh',8.5,10,'');addClip(P.chars[1],'nod',8.5,10,'');sel=new Set([P.chars[0].id]);T=0;ui();
}

/* ---------- buttons ---------- */
const on=(id,f)=>$(id).onclick=()=>{if(rec&&id!=='crec')return;f();ui()};
for(const a of ACTIONS)$('cact').add(new Option(a));
const presetSearch=$('csearch'),presetCategory=$('ccategory'),presetSelect=$('cpreset'),presetStatus=$('clibrary-status');
const presetRows=window.StickGenCharacterCatalog||[];
[...new Set(presetRows.map(p=>p.category))].forEach(v=>presetCategory.add(new Option(v,v)));
function renderCharacterPresets(){const q=presetSearch.value.trim().toLowerCase(),cat=presetCategory.value,rows=presetRows.filter(p=>(!cat||p.category===cat)&&(!q||(p.name+' '+p.category+' '+p.role+' '+p.outfitStyle+' '+p.accessory).toLowerCase().includes(q)));const current=presetSelect.value;presetSelect.replaceChildren(new Option('Choose a character preset…',''));const groups=new Map();rows.forEach(p=>{if(!groups.has(p.category)){const og=document.createElement('optgroup');og.label=p.category;groups.set(p.category,og);presetSelect.appendChild(og)}groups.get(p.category).appendChild(new Option(p.name,p.id))});if(rows.some(p=>p.id===current))presetSelect.value=current;presetStatus.textContent=rows.length+' character presets found · '+P.chars.length+'/10 characters in the current scene.'}
presetSearch.addEventListener('input',renderCharacterPresets);presetCategory.addEventListener('change',renderCharacterPresets);renderCharacterPresets();$('caddpreset').onclick=()=>{if(rec)return;const c=makePreset(presetSelect.value);if(!presetSelect.value){$('cmsg').textContent='Choose a character preset first.';return}if(P.chars.length>=10){$('cmsg').textContent='This scene supports up to 10 characters. Remove one or start another scene.';return}P.chars.push(c);sel=new Set([c.id]);ui();$('cmsg').textContent=c.name+' added. Edit appearance and choose an action on the timeline.'};
on('cadd',()=>{if(P.chars.length<10){const c=make();P.chars.push(c);sel=new Set([c.id])}else $('cmsg').textContent='10 characters is the limit.'});
on('cpod',podcast);on('call',()=>sel=new Set(P.chars.map(c=>c.id)));
on('cdup',()=>chosen().forEach(c=>{if(P.chars.length<10)P.chars.push({...c,rigPose:{...(c.rigPose||{})},rigKeys:(c.rigKeys||[]).map(k=>({...k,values:{...k.values}})),id:uid++,name:c.name+' copy',x:Math.min(95,c.x+10)})}));
on('cdel',()=>{P.chars=P.chars.filter(c=>!sel.has(c.id));P.clips=P.clips.filter(k=>!sel.has(k.c))});
on('chide',()=>chosen().forEach(c=>c.hidden=!c.hidden));on('clock',()=>chosen().forEach(c=>c.locked=!c.locked));
on('cflip',()=>chosen().forEach(c=>{if(!c.locked)c.dir*=-1}));on('cfront',()=>chosen().forEach(c=>c.z=Math.min(3,c.z+1)));on('cback',()=>chosen().forEach(c=>c.z=Math.max(-3,c.z-1)));
on('cclip',()=>chosen().forEach(c=>{const a=Math.max(0,+$('cfrom').value||0),b=Math.max(a+.5,+$('cto').value||0);addClip(c,$('cact').value,a,b,$('ctext').value.trim())}));
document.querySelectorAll('[data-all]').forEach(b=>b.onclick=()=>{if(rec)return;P.chars.forEach(c=>addClip(c,b.dataset.all,+T.toFixed(1),+(T+3).toFixed(1),''));P.crowdAct=b.dataset.all;P.crowdEnd=T+3;initSound();ac.resume();playing=true;ui()});
$('cform').onchange=()=>{if(rec)return;if($('cform').value)formation($('cform').value);$('cform').value='';ui()};
for(const e of $('cprop').querySelectorAll('[data-k]'))e.onchange=()=>{const k=e.dataset.k;chosen().forEach(c=>{if(!c.locked)c[k]=['height','scale'].includes(k)?+e.value:e.value});ui()};
const rigInputs=[...document.querySelectorAll('[data-rig]')];
function syncRigEditor(){
  const c=chosen()[0],rp=c?.rigPose||{};
  rigInputs.forEach(e=>{const v=Number(rp[e.dataset.rig])||0;e.value=v;const o=document.querySelector('[data-rig-value="'+e.dataset.rig+'"]');if(o)o.textContent=v+'°';e.disabled=!c||!!c.locked});
  const face=$('cface'),hand=$('chand');if(face){face.value=c?.faceExpression||'neutral';face.disabled=!c||!!c.locked}if(hand){hand.value=c?.handPose||'open';hand.disabled=!c||!!c.locked}
  const keyStatus=$('crig-key-status');if(keyStatus)keyStatus.textContent=c?(c.rigKeys||[]).length+' joint keyframes · '+(c.rigKeys||[]).filter(k=>Math.abs(k.time-T)<.05).length+' at playhead':'Select a character to edit its rig.';
}

rigInputs.forEach(e=>e.addEventListener('input',()=>{const c=chosen()[0];if(!c||c.locked)return;c.rigPose=c.rigPose||{};c.rigPose[e.dataset.rig]=+e.value;const o=document.querySelector('[data-rig-value="'+e.dataset.rig+'"]');if(o)o.textContent=e.value+'°';persist()}));
$('crig-reset').onclick=()=>{chosen().forEach(c=>{c.rigPose={torso:0,head:0,leftArm:0,rightArm:0,leftElbow:0,rightElbow:0,legSpread:0}});syncRigEditor();persist()};
$('cface').onchange=()=>{chosen().forEach(c=>{if(!c.locked)c.faceExpression=$('cface').value});persist()};
$('chand').onchange=()=>{chosen().forEach(c=>{if(!c.locked)c.handPose=$('chand').value});persist()};
$('crig-key').onclick=()=>{chosen().forEach(c=>{if(c.locked)return;c.rigKeys=c.rigKeys||[];const values={...(c.rigPose||{})};const old=c.rigKeys.findIndex(k=>Math.abs(k.time-T)<.05);const key={time:+T.toFixed(2),values};if(old>=0)c.rigKeys[old]=key;else c.rigKeys.push(key);c.rigKeys.sort((a,b)=>a.time-b.time)});syncRigEditor();persist()};
$('crig-unkey').onclick=()=>{chosen().forEach(c=>{c.rigKeys=(c.rigKeys||[]).filter(k=>Math.abs(k.time-T)>=.05)});syncRigEditor();persist()};


$('crowd').oninput=()=>{P.crowd=+$('crowd').value;$('ccount').textContent=P.crowd;quality=1;persist()};
$('clen').onchange=()=>{P.len=Math.max(2,+$('clen').value||12);ui()};
$('chead').oninput=()=>{T=+$('chead').value;playing=false};
const start=()=>{initSound();ac.resume();if(T>=P.len-.05)T=0;playing=true};
$('cplay').onclick=start;$('cpause').onclick=()=>playing=false;
const at=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*cv.width,(e.clientY-r.top)/r.height*cv.height]};
cv.onpointerdown=e=>{if(playing||rec)return;const [x,y]=at(e);
  if(handle&&Math.hypot(handle.x-x,handle.y-y)<45){drag={c:handle.c,x,y,size:handle.c.scale};cv.setPointerCapture(e.pointerId);return}
  const near=hits.map(h=>[Math.hypot(h.x-x,(h.y-y)*.5),h]).sort((a,b)=>a[0]-b[0])[0];
  if(!near||near[0]>cv.width*.12)return;const c=near[1].c;sel=new Set([c.id]);ui();if(!c.locked){drag={c,x,y,cx:c.x,cy:c.y};cv.setPointerCapture(e.pointerId)}};
cv.onpointermove=e=>{if(!drag)return;const [x,y]=at(e);
  if(drag.size){drag.c.scale=+Math.max(.4,Math.min(1.6,drag.size+(x-drag.x+drag.y-y)/400)).toFixed(2);return}drag.c.x=Math.max(2,Math.min(98,drag.cx+(x-drag.x)/cv.width*100));drag.c.y=Math.max(-10,Math.min(40,drag.cy-(y-drag.y)/cv.height*100))};
cv.onpointerup=cv.onpointercancel=()=>{if(drag){drag=null;ui()}};
$('csave').onclick=()=>save(new Blob([JSON.stringify(P)],{type:'application/json'}),'stickgen-cast.json');
function load(o){if(!Array.isArray(o.chars)||!Array.isArray(o.clips))throw Error('bad');P=o;P.chars=P.chars.slice(0,10);uid=Math.max(0,...P.chars.map(c=>c.id))+1;sel=new Set();T=0}
$('copen').onchange=async e=>{try{load(JSON.parse(await e.target.files[0].text()));ui()}catch(x){$('cmsg').textContent='That is not a cast project file.'}e.target.value=''};
$('crec').onclick=async()=>{
  if(rec){rec.stop();return}
  if(!window.MediaRecorder||!cv.captureStream){$('cmsg').textContent='This browser cannot record.';return}
  const stream=cv.captureStream(30);let audioTrack=null;try{initSound();if(ac&&ac.state==='suspended')await ac.resume();audioTrack=mix?.stream?.getAudioTracks?.()[0]||null}catch(e){$('cmsg').textContent='Recording video without audio: audio output is unavailable.'}if(audioTrack)stream.addTrack(audioTrack);
  const type=['video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm','video/mp4'].find(m=>MediaRecorder.isTypeSupported(m));if(!type){stream.getTracks().forEach(t=>t.stop());$('cmsg').textContent='Recording is not supported by this browser. Try Chrome or Firefox.';return}
  const chunks=[],r=new MediaRecorder(stream,{mimeType:type,videoBitsPerSecond:5000000});r.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};r.onerror=()=>{$('cmsg').textContent='The browser could not finish recording. Try a shorter clip.'};
  r.onstop=()=>{rec=null;playing=false;stream.getTracks().forEach(t=>t.stop());$('crec').textContent='Record video';if(chunks.length)save(new Blob(chunks,{type}),'stickgen-cast.'+(type.includes('mp4')?'mp4':'webm'));else $('cmsg').textContent='No video data was recorded.'};
  rec=r;r.start(500);playing=true;$('crec').textContent='Stop and save';
};
try{const o=JSON.parse(localStorage.getItem('stickgen-cast'));if(o&&o.chars.length)load(o);else podcast()}catch(e){podcast()}
ui();requestAnimationFrame(frame);
})();