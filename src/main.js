import * as THREE from 'three';
import './style.css';

const canvas=document.querySelector('#world');
const scene=new THREE.Scene();
scene.background=new THREE.Color(0x9aaeb7);
scene.fog=new THREE.FogExp2(0x9aaeb7,0.009);
const camera=new THREE.PerspectiveCamera(48,innerWidth/innerHeight,.1,700);
camera.position.set(12,8,17);
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.12;

scene.add(new THREE.HemisphereLight(0xdcecff,0x53604e,2.1));
const sun=new THREE.DirectionalLight(0xffe0b2,3.2);sun.position.set(-35,55,24);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.camera.left=-70;sun.shadow.camera.right=70;sun.shadow.camera.top=70;sun.shadow.camera.bottom=-70;scene.add(sun);
const fill=new THREE.DirectionalLight(0x91b7d2,1.1);fill.position.set(30,15,-30);scene.add(fill);

const mat=(color,roughness=.85,metalness=0)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
const terrainMat=mat(0x687b62),roadMat=mat(0x303a40),concrete=mat(0x9b9b91),glass=new THREE.MeshStandardMaterial({color:0x42616c,roughness:.25,metalness:.35}),dark=mat(0x1b252b),gold=mat(0xc49a5e,.42,.45);
const groundGeo=new THREE.PlaneGeometry(360,360,90,90);groundGeo.rotateX(-Math.PI/2);
const pos=groundGeo.attributes.position;
for(let i=0;i<pos.count;i++){const x=pos.getX(i),z=pos.getZ(i);let h=Math.sin(x*.045)*1.6+Math.cos(z*.04)*1.5+Math.sin((x+z)*.025)*2.2;h+=Math.sin(x*.13)*.25*Math.cos(z*.11);pos.setY(i,h)}
groundGeo.computeVertexNormals();const ground=new THREE.Mesh(groundGeo,terrainMat);ground.receiveShadow=true;scene.add(ground);
const water=new THREE.Mesh(new THREE.PlaneGeometry(700,700),new THREE.MeshStandardMaterial({color:0x527c8b,roughness:.34,metalness:.2}));water.rotation.x=-Math.PI/2;water.position.y=-2.5;scene.add(water);
function road(x,z,w,d,rot=0){const m=new THREE.Mesh(new THREE.BoxGeometry(w,.12,d),roadMat);m.position.set(x,.12,z);m.rotation.y=rot;m.receiveShadow=true;scene.add(m);const line=new THREE.Mesh(new THREE.BoxGeometry(w*.72,.02,.12),mat(0xc5b991));line.position.set(x,.2,z);line.rotation.y=rot;scene.add(line)}
road(0,.1,190,8,0);road(-22,-22,7,105,.15);road(30,15,7,88,-.25);
function building(x,z,w,h,d,seed=1){const g=new THREE.Group();const base=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),concrete);base.position.y=h/2;base.castShadow=true;base.receiveShadow=true;g.add(base);const roof=new THREE.Mesh(new THREE.BoxGeometry(w+.25,.28,d+.25),dark);roof.position.y=h+.1;g.add(roof);const rows=Math.max(2,Math.floor(h/2.6));for(let r=0;r<rows;r++){for(let c=0;c<Math.max(2,Math.floor(w/2.3));c++){for(const side of [-1,1]){const win=new THREE.Mesh(new THREE.BoxGeometry(.95,1.12,.07),glass);win.position.set(-w/2+1.2+c*2.2,1.5+r*2.5,side*(d/2+.04));g.add(win)}}}g.position.set(x,0,z);scene.add(g)}
building(-23,-17,12,12,10);building(-38,-28,10,8,9);building(25,-28,14,17,12);building(43,-16,10,10,9);building(17,32,13,9,11);building(-33,32,11,14,10);
function tree(x,z,s=1){const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.18*s,.28*s,2.3*s,8),mat(0x554638));trunk.position.set(x,1.15*s,z);trunk.castShadow=true;scene.add(trunk);for(let i=0;i<3;i++){const crown=new THREE.Mesh(new THREE.IcosahedronGeometry((1.15-i*.13)*s,2),mat(i===0?0x365947:0x486d50));crown.position.set(x,(2.5+i*.65)*s,z);crown.scale.set(1,.9,1);crown.castShadow=true;scene.add(crown)}}
for(let i=0;i<75;i++){const x=(Math.sin(i*91.7)*.5+.5)*260-130,z=(Math.cos(i*47.3)*.5+.5)*260-130;if(Math.abs(x)<52&&Math.abs(z)<48)continue;tree(x,z,.65+((i*17)%60)/100)}
// Smooth, articulated preview mannequin: tapered forms, not cubes. Final custom skinned GLB characters are a separate asset pass.
function makeCharacter(variant){const root=new THREE.Group();const isJuice=variant==='juice';const skin=mat(isJuice?0x80583f:0x9a684d),cloth=mat(isJuice?0x282a39:0x141b21),pants=mat(isJuice?0x171b27:0x20262a),accent=mat(isJuice?0x9d65bf:0xc59b5d,.45,.35),shoe=mat(0x111416);const sphere=(r,m,x,y,z,sx=1,sy=1,sz=1)=>{const o=new THREE.Mesh(new THREE.SphereGeometry(r,20,16),m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=true;root.add(o);return o};const limb=(a,b,r1,r2,m)=>{const dir=new THREE.Vector3().subVectors(b,a);const o=new THREE.Mesh(new THREE.CylinderGeometry(r2,r1,dir.length(),16),m);o.position.copy(a).add(b).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dir.normalize());o.castShadow=true;root.add(o);return o};
sphere(.31,skin,0,2.18,0,.84,1.12,.8);sphere(.17,skin,0,1.86,0,.9,.7,.8);
const torso=sphere(.42,cloth,0,1.55,0,1.12,1.18,.65);torso.scale.set(.47,.58,.29);
sphere(.25,skin,0,2.43,0,.83,1.05,.83);
if(isJuice){for(let i=0;i<7;i++){const d=sphere(.055,mat(0x17151a),-.2+(i%4)*.13,2.47-Math.floor(i/4)*.13,.13,.8,2.5,.8);d.rotation.z=-.25}}else{sphere(.29,cloth,0,1.56,0,1.08,1.18,.72);sphere(.34,accent,0,1.58,.01,.07,.72,.74)}
for(const side of [-1,1]){limb(new THREE.Vector3(side*.42,1.83,0),new THREE.Vector3(side*.58,1.18,.02),.14,.105,cloth);sphere(.105,skin,side*.58,1.12,.02,.9,1.1,.8);limb(new THREE.Vector3(side*.19,1.2,0),new THREE.Vector3(side*.22,.55,0),.17,.13,pants);limb(new THREE.Vector3(side*.22,.55,0),new THREE.Vector3(side*.23,.17,.02),.13,.1,pants);sphere(.14,shoe,side*.23,.13,.12,1.35,.55,1.8)}
if(!isJuice){const glove=mat(0x090c0e);for(const side of [-1,1])sphere(.11,glove,side*.59,1.09,.02,1.05,.75,.85)}
root.position.set(0,0,3);root.rotation.y=-.2;scene.add(root);return root}
let current='liedson';let hero=makeCharacter(current);const clock=new THREE.Clock();let dragging=false,lastX=0,spin=0;
canvas.addEventListener('pointerdown',e=>{dragging=true;lastX=e.clientX;canvas.setPointerCapture(e.pointerId)});canvas.addEventListener('pointermove',e=>{if(!dragging)return;spin+=(e.clientX-lastX)*.008;lastX=e.clientX;hero.rotation.y=spin});canvas.addEventListener('pointerup',()=>dragging=false);
function choose(name){current=name;scene.remove(hero);hero=makeCharacter(name);hero.rotation.y=spin;document.querySelector('#character-name').innerHTML=name==='liedson'?'LIEDSON <span>BBR</span>':'999 <span>LEGEND</span>';document.querySelector('#character-desc').textContent=name==='liedson'?'LENDÁRIO · FUNDADOR':'ÉPICO · TRIBUTO ORIGINAL';document.querySelectorAll('[data-character]').forEach(b=>b.classList.toggle('active',b.dataset.character===name));}
document.querySelectorAll('[data-character]').forEach(b=>b.addEventListener('click',()=>{choose(b.dataset.character);document.querySelector('#modal').classList.add('hidden')}));
const toast=document.querySelector('#toast');let toastTimer;function notify(t){toast.textContent=t;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2600)}

// Mobile orientation + gyroscope support. Landscape is requested only after the player taps Play.
let gyroEnabled=false, gyroTargetX=0, gyroTargetY=0, gyroX=0, gyroY=0;
const rotateNotice=document.createElement('div');
rotateNotice.id='rotate-notice';
rotateNotice.innerHTML='<div class="rotate-symbol">↻</div><strong>VIRA O TELEMÓVEL</strong><span>O Bbr Legenda foi concebido para jogar na horizontal.</span>';
document.querySelector('#game-root').appendChild(rotateNotice);
function onDeviceOrientation(event){
  if(event.beta==null || event.gamma==null) return;
  // Clamp sensor values and smooth them in the render loop.
  gyroTargetX=THREE.MathUtils.clamp((event.gamma/45),-1,1);
  gyroTargetY=THREE.MathUtils.clamp(((event.beta-45)/55),-1,1);
  gyroEnabled=true;
}
async function enableMotionControls(){
  try{
    if(typeof DeviceOrientationEvent!=='undefined' && typeof DeviceOrientationEvent.requestPermission==='function'){
      const permission=await DeviceOrientationEvent.requestPermission();
      if(permission!=='granted'){notify('Permite o acesso ao movimento para usar o giroscópio.');return;}
    }
    addEventListener('deviceorientation',onDeviceOrientation,{passive:true});
    notify('Controlos por movimento ativados.');
  }catch(error){notify('O sensor não está disponível neste navegador.');}
}
async function requestLandscape(){
  try{
    if(!document.fullscreenElement && document.documentElement.requestFullscreen){
      await document.documentElement.requestFullscreen();
    }
  }catch(error){}
  try{
    if(screen.orientation && screen.orientation.lock) await screen.orientation.lock('landscape');
  }catch(error){notify('Vira o telemóvel para a horizontal para jogar.');}
  rotateNotice.classList.toggle('visible',innerHeight>innerWidth);
}
document.querySelector('#play').addEventListener('click',async()=>{
  await enableMotionControls();
  await requestLandscape();
  notify('Pré-alfa: a arena online e o modo de partida ainda estão em desenvolvimento.');
});
document.querySelector('#settings').addEventListener('click',()=>{
  notify('Inclina o telemóvel para mover a câmara. Vira-o para a horizontal para jogar.');
});

document.querySelector('#characters').addEventListener('click',()=>{document.querySelector('#modal-title').textContent='PERSONAGENS';document.querySelector('#modal-text').textContent='Escolhe o lendário que representa a tua entrada na arena.';document.querySelector('#modal').classList.remove('hidden')});
document.querySelector('#settings').addEventListener('click',()=>notify('Definições gráficas serão adicionadas na próxima versão.'));
document.querySelector('#close').addEventListener('click',()=>document.querySelector('#modal').classList.add('hidden'));
function animate(){requestAnimationFrame(animate);const t=clock.getElapsedTime();hero.position.y=Math.sin(t*1.7)*.035;hero.rotation.y+=dragging?0:.0012;camera.position.x=12+Math.sin(t*.12)*1.8;gyroX=THREE.MathUtils.lerp(gyroX,gyroTargetX,.08);gyroY=THREE.MathUtils.lerp(gyroY,gyroTargetY,.08);camera.lookAt(gyroX*3,2-gyroY*1.8,0);renderer.render(scene,camera)}animate();
addEventListener('orientationchange',()=>{rotateNotice.classList.toggle('visible',innerHeight>innerWidth)});addEventListener('resize',()=>{rotateNotice.classList.toggle('visible',innerHeight>innerWidth);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.5))});
