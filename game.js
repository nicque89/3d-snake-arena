import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const root=document.querySelector('#game');
const scene=new THREE.Scene(); scene.background=new THREE.Color(0x08182a); scene.fog=new THREE.Fog(0x08182a,25,65);
const camera=new THREE.PerspectiveCamera(48,innerWidth/innerHeight,.1,120);
camera.position.set(0,22,23); camera.lookAt(0,0,0);
const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});
renderer.setPixelRatio(Math.min(devicePixelRatio,2)); renderer.setSize(innerWidth,innerHeight); renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace; renderer.toneMapping=THREE.ACESFilmicToneMapping; renderer.toneMappingExposure=1.15; root.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xa9eaff,0x17253b,2));
const key=new THREE.DirectionalLight(0xffffff,3.2);key.position.set(-9,18,10);key.castShadow=true;scene.add(key);
const fill=new THREE.PointLight(0x28cdb8,35,35);fill.position.set(9,8,-8);scene.add(fill);
const arena= new THREE.Group();scene.add(arena);
const floor=new THREE.Mesh(new THREE.CircleGeometry(16,96),new THREE.MeshStandardMaterial({color:0x12354a,roughness:.82,metalness:.1}));floor.rotation.x=-Math.PI/2;floor.position.y=-.16;floor.receiveShadow=true;arena.add(floor);
const grid=new THREE.GridHelper(32,32,0x267b82,0x1d5367);grid.position.y=-.145;arena.add(grid);
const rim=new THREE.Mesh(new THREE.TorusGeometry(16,.22,12,120),new THREE.MeshStandardMaterial({color:0x32d7c0,metalness:.65,roughness:.22,emissive:0x075b54,emissiveIntensity:.8}));rim.rotation.x=Math.PI/2;rim.position.y=.05;arena.add(rim);
const wallMat=new THREE.MeshStandardMaterial({color:0x1d5265,metalness:.4,roughness:.3});
for(let i=0;i<32;i++){let a=i/32*Math.PI*2;let p=new THREE.Mesh(new THREE.BoxGeometry(.48,.55,.48),wallMat);p.position.set(Math.cos(a)*15.85,.15,Math.sin(a)*15.85);p.rotation.y=-a;p.castShadow=true;arena.add(p)}
const mat=(color,metal=0,rough=.25)=>new THREE.MeshStandardMaterial({color,metalness:metal,roughness:rough});
const foodMats=[mat(0x62ffbd,.2,.18),mat(0x56cfff,.25,.16),mat(0xff70b6,.2,.2),mat(0xffd66b,.25,.18)];
const orbGeo=new THREE.SphereGeometry(.25,18,14);
let foods=[];
function randPos(){let a=Math.random()*Math.PI*2,r=Math.sqrt(Math.random())*13.6;return new THREE.Vector3(Math.cos(a)*r,.28,Math.sin(a)*r)}
function addFood(){let m=new THREE.Mesh(orbGeo,foodMats[Math.floor(Math.random()*foodMats.length)]);m.position.copy(randPos());m.castShadow=true;scene.add(m);foods.push(m)}
for(let i=0;i<48;i++)addFood();

const snakeMat=mat(0x13d9a7,.22,.2),headMat=mat(0x25edc2,.16,.18);
const eyeMat=mat(0xffffff,0,.1),pupilMat=mat(0x08233a,0,.15);
function makeSnake(color,headColor){
  const g=new THREE.Group();
  const bodyMat=mat(color,.18,.2), hm=mat(headColor,.12,.16);
  const bodyGeo=new THREE.SphereGeometry(.52,32,24);
  const headGeo=new THREE.SphereGeometry(.72,40,32);
  let parts=[];
  for(let i=0;i<6;i++){
    const mesh=new THREE.Mesh(i===0?headGeo:bodyGeo,i===0?hm:bodyMat);
    mesh.castShadow=true; mesh.receiveShadow=true;
    if(i>0) mesh.scale.set(1.08,.9,1.08);
    g.add(mesh); parts.push(mesh);
  }
  const head=parts[0];
  // Large, expressive eyes set forward on the head.
  for(const side of [-1,1]){
    const socket=new THREE.Mesh(new THREE.SphereGeometry(.205,24,20),mat(0xefffff,0,.18));
    socket.position.set(side*.34,.27,-.40); socket.scale.set(.92,1.08,.72); head.add(socket);
    const pupil=new THREE.Mesh(new THREE.SphereGeometry(.105,20,16),mat(0x09263a,0,.12));
    pupil.position.set(side*.34,.275,-.535); head.add(pupil);
    const shine=new THREE.Mesh(new THREE.SphereGeometry(.035,12,10),mat(0xffffff,0,.08));
    shine.position.set(side*.34-.035,.32,-.615); head.add(shine);
  }
  // Tiny nostrils and a soft curved smile give the snake a friendly face.
  for(const side of [-1,1]){
    const nostril=new THREE.Mesh(new THREE.SphereGeometry(.035,12,10),mat(0x087b70,0,.35));
    nostril.position.set(side*.13,.12,-.675); head.add(nostril);
  }
  const smilePts=[
    new THREE.Vector3(-.22,-.10,-.665),
    new THREE.Vector3(-.11,-.17,-.70),
    new THREE.Vector3(0,-.19,-.715),
    new THREE.Vector3(.11,-.17,-.70),
    new THREE.Vector3(.22,-.10,-.665)
  ];
  const smileCurve=new THREE.CatmullRomCurve3(smilePts);
  const smile=new THREE.Mesh(new THREE.TubeGeometry(smileCurve,16,.018,8,false),mat(0x075c56,0,.4));
  head.add(smile);
  scene.add(g);
  return {group:g,parts,points:[],bodyMat,bodyGeo,dir:new THREE.Vector2(0,-1),target:new THREE.Vector2(0,-1),speed:4.5,ai:false,alive:true,color};
}
const player=makeSnake(0x10c99b,0x38f2c9);player.group.position.set(0,.55,0);
for(let i=0;i<player.parts.length;i++){let z=i*.43;player.points.push(new THREE.Vector2(0,z))}
let bots=[];
const botColors=[[0x428dff,0x76b7ff],[0xf04b8a,0xff8bbd],[0xffa52e,0xffd16e],[0x9a68ff,0xc2a0ff],[0x63c94c,0x9bea70],[0xff5555,0xff8888]];
for(let i=0;i<5;i++){
  let b=makeSnake(botColors[i%botColors.length][0],botColors[i%botColors.length][1]);
  b.ai=true;b.speed=2.7+Math.random()*1.1;let p=randPos();
  b.group.position.set(p.x,.55,p.z);b.dir.set(Math.random()-.5,Math.random()-.5).normalize();b.target.copy(b.dir);b.points=[];
  for(let j=0;j<6;j++)b.points.push(new THREE.Vector2(p.x-b.dir.x*j*.43,p.z-b.dir.y*j*.43));
  bots.push(b);
}
let score=0,best=Number(localStorage.getItem('snakeArenaBest')||0),running=false,paused=false,last=0,turn=0;
document.querySelector('#best').textContent=best;
function setHud(){document.querySelector('#score').textContent=score;document.querySelector('#length').textContent=player.parts.length;document.querySelector('#best').textContent=best}
function grow(s){
  const mesh=new THREE.Mesh(s.bodyGeo,s.bodyMat);
  mesh.scale.set(1.08,.9,1.08);mesh.castShadow=true;mesh.receiveShadow=true;
  s.group.add(mesh);s.parts.push(mesh);
}
function steer(x,z){let v=new THREE.Vector2(x,z);if(v.lengthSq()>.01){v.normalize();if(v.dot(player.dir)<-.75)return;player.target.copy(v)}}
document.querySelectorAll('[data-dir]').forEach(btn=>btn.addEventListener('pointerdown',e=>{e.preventDefault();let d=btn.dataset.dir;steer(d==='left'?-1:d==='right'?1:player.dir.x,d==='up'?-1:d==='down'?1:player.dir.y)}));
let pointer=null;
renderer.domElement.addEventListener('pointerdown',e=>{pointer={x:e.clientX,y:e.clientY};renderer.domElement.setPointerCapture(e.pointerId)});
renderer.domElement.addEventListener('pointermove',e=>{if(!pointer)return;let dx=e.clientX-pointer.x,dy=e.clientY-pointer.y;if(Math.hypot(dx,dy)>8){steer(dx,-dy);pointer={x:e.clientX,y:e.clientY}}});
renderer.domElement.addEventListener('pointerup',()=>pointer=null);
addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='a')steer(-1,0);if(e.key==='ArrowRight'||e.key==='d')steer(1,0);if(e.key==='ArrowUp'||e.key==='w')steer(0,-1);if(e.key==='ArrowDown'||e.key==='s')steer(0,1)});
function sampleSnakePath(s,distance){
  if(!s.points.length)return new THREE.Vector2(s.group.position.x,s.group.position.z);
  let travelled=0;
  for(let i=0;i<s.points.length-1;i++){
    const a=s.points[i],b=s.points[i+1],seg=a.distanceTo(b);
    if(travelled+seg>=distance){
      const t=seg>0?(distance-travelled)/seg:0;
      return new THREE.Vector2(THREE.MathUtils.lerp(a.x,b.x,t),THREE.MathUtils.lerp(a.y,b.y,t));
    }
    travelled+=seg;
  }
  return s.points[s.points.length-1].clone();
}
function moveSnake(s,dt){
  if(s.ai){
    if(Math.random()<.025){
      let f=foods[Math.floor(Math.random()*foods.length)];
      if(f)s.target.set(f.position.x-s.group.position.x,-(f.position.z-s.group.position.z)).normalize();
      if(Math.random()<.25)s.target.set(Math.random()-.5,Math.random()-.5).normalize();
    }
    let pos=s.group.position;
    if(Math.hypot(pos.x,pos.z)>13.2)s.target.set(-pos.x,-pos.z).normalize();
  }
  s.dir.lerp(s.target,Math.min(1,dt*3.8)).normalize();
  const p=s.group.position;
  p.x+=s.dir.x*s.speed*dt;p.z-=s.dir.y*s.speed*dt;
  if(Math.hypot(p.x,p.z)>15.1){
    if(s===player){endGame();return}
    else{s.target.set(-p.x,-p.z).normalize();p.x*=.985;p.z*=.985}
  }
  s.points.unshift(new THREE.Vector2(p.x,p.z));
  // Place body pieces by world-distance, not frame count, so the body stays connected at every frame rate.
  s.parts[0].position.set(p.x,.62,p.z);
  s.parts[0].rotation.y=Math.atan2(-s.dir.x,-s.dir.y);
  for(let i=1;i<s.parts.length;i++){
    const q=sampleSnakePath(s,i*.43);
    s.parts[i].position.set(q.x,.48-Math.min(i*.002,.06),q.y);
  }
  const keep=Math.max(180,s.parts.length*18);
  if(s.points.length>keep)s.points.length=keep;
}
function eatCheck(s){let p=s.group.position;for(let i=foods.length-1;i>=0;i--){let f=foods[i];if(p.distanceTo(f.position)<.85){scene.remove(f);foods.splice(i,1);if(foods.length<65)addFood();grow(s);if(s===player){score+=10;setHud()}else if(Math.random()<.65)grow(s)}}}
function update(dt){moveSnake(player,dt);bots.forEach(b=>moveSnake(b,dt));eatCheck(player);bots.forEach(eatCheck);
for(let b of bots){if(player.group.position.distanceTo(b.group.position)<.8){endGame();return}for(let i=2;i<b.parts.length;i++){if(player.group.position.distanceTo(b.parts[i].getWorldPosition(new THREE.Vector3()))<.58){endGame();return}}}
for(let i=0;i<foods.length;i++){foods[i].rotation.y+=dt*1.8;foods[i].position.y=.28+Math.sin(performance.now()*.003+i)*.07}
let p=player.group.position;camera.position.lerp(new THREE.Vector3(p.x*.35,22,p.z+23),dt*2.3);camera.lookAt(p.x,0,p.z);
}
function endGame(){if(!running)return;running=false;best=Math.max(best,score);localStorage.setItem('snakeArenaBest',best);setHud();document.querySelector('#finalScore').textContent=score;document.querySelector('#gameover').classList.remove('hidden')}
function reset(){score=0;player.group.position.set(0,.55,0);player.dir.set(0,-1);player.target.set(0,-1);player.speed=4.5;player.parts.slice(6).forEach(x=>player.group.remove(x));player.parts=player.parts.slice(0,6);player.points=[];for(let i=0;i<player.parts.length;i++)player.points.push(new THREE.Vector2(0,i*.78));bots.forEach(b=>{let p=randPos();b.group.position.set(p.x,.55,p.z);b.points=[];b.dir.set(Math.random()-.5,Math.random()-.5).normalize();b.target.copy(b.dir)});setHud()}
document.querySelector('#play').onclick=()=>{document.querySelector('#start').classList.add('hidden');reset();running=true};
document.querySelector('#retry').onclick=()=>{document.querySelector('#gameover').classList.add('hidden');reset();running=true};
document.querySelector('#pause').onclick=()=>{if(!running)return;paused=true;document.querySelector('#paused').classList.remove('hidden')};
document.querySelector('#resume').onclick=()=>{paused=false;document.querySelector('#paused').classList.add('hidden')};
function loop(t){requestAnimationFrame(loop);let dt=Math.min((t-last)/1000||0,.04);last=t;if(running&&!paused)update(dt);renderer.render(scene,camera)}
requestAnimationFrame(loop);
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,2))});
