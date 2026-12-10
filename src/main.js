import * as THREE from 'three';
import './style.css';

const canvas=document.querySelector('#world');
const scene=new THREE.Scene();
scene.background=new THREE.Color(0x9aaeb7);
scene.fog=new THREE.FogExp2(0x9aaeb7,.008);
const camera=new THREE.PerspectiveCamera(55,innerWidth/innerHeight,.1,700);
const renderer=new THREE.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.35));
renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=false;
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.12;

scene.add(new THREE.HemisphereLight(0xdcecff,0x53604e,2.2));
const sun=new THREE.DirectionalLight(0xffe0b2,2.4);sun.position.set(-35,55,24);scene.add(sun);
const fill=new THREE.DirectionalLight(0x91b7d2,.8);fill.position.set(30,15,-30);scene.add(fill);
const mat=(color,roughness=.85,metalness=0)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
const terrainMat=mat(0x687b62),roadMat=mat(0x303a40),concrete=mat(0x9b9b91),glass=mat(0x42616c,.25,.35),dark=mat(0x1b252b),gold=mat(0xc49a5e,.42,.45);
const groundGeo=new THREE.PlaneGeometry(360,360,70,70);groundGeo.rotateX(-Math.PI/2);
const pos=groundGeo.attributes.position;
for(let i=0;i<pos.count;i++){const x=pos.getX(i),z=pos.getZ(i);pos.setY(i,Math.sin(x*.045)*1.6+Math.cos(z*.04)*1.5+Math.sin((x+z)*.025)*2.2)}
groundGeo.computeVertexNormals();const ground=new THREE.Mesh(groundGeo,terrainMat);scene.add(ground);
const water=new THREE.Mesh(new THREE.PlaneGeometry(700,700),mat(0x527c8b,.34,.2));water.rotation.x=-Math.PI/2;water.position.y=-2.8;scene.add(water);
function road(x,z,w,d,rot=0){const m=new THREE.Mesh(new THREE.BoxGeometry(w,.12,d),roadMat);m.position.set(x,.12,z);m.rotation.y=rot;scene.add(m)}
road(0,.1,190,8);road(-22,-22,7,105,.15);road(30,15,7,88,-.25);
function building(x,z,w,h,d){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),concrete);b.position.y=h/2;g.add(b);const roof=new THREE.Mesh(new THREE.BoxGeometry(w+.25,.28,d+.25),dark);roof.position.y=h+.1;g.add(roof);for(let r=0;r<Math.floor(h/2.7);r++)for(let c=0;c<Math.floor(w/2.5);c++)for(const side of [-1,1]){const win=new THREE.Mesh(new THREE.BoxGeometry(.95,1.1,.07),glass);win.position.set(-w/2+1.2+c*2.3,1.5+r*2.5,side*(d/2+.04));g.add(win)}g.position.set(x,0,z);scene.add(g)}
[[-23,-17,12,12,10],[-38,-28,10,8,9],[25,-28,14,17,12],[43,-16,10,10,9],[17,32,13,9,11],[-33,32,11,14,10]].forEach(a=>building(...a));
function tree(x,z,s=1){const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.18*s,.28*s,2.3*s,7),mat(0x554638));trunk.position.set(x,1.15*s,z);scene.add(trunk);for(let i=0;i<3;i++){const crown=new THREE.Mesh(new THREE.IcosahedronGeometry((1.15-i*.13)*s,1),mat(i===0?0x365947:0x486d50));crown.position.set(x,(2.5+i*.65)*s,z);crown.scale.set(1,.9,1);scene.add(crown)}}
for(let i=0;i<75;i++){const x=(Math.sin(i*91.7)*.5+.5)*260-130,z=(Math.cos(i*47.3)*.5+.5)*260-130;if(Math.abs(x)<52&&Math.abs(z)<48)continue;tree(x,z,.65+((i*17)%60)/100)}
function makeCharacter(variant){const root=new THREE.Group(),is999=variant==='juice';const skin=mat(is999?0x80583f:0x9a684d),cloth=mat(is999?0x282a39:0x141b21),pants=mat(is999?0x171b27:0x20262a),accent=mat(is999?0x9d65bf:0xc59b5d,.45,.35),shoe=mat(0x111416);
const sphere=(r,m,x,y,z,sx=1,sy=1,sz=1)=>{const o=new THREE.Mesh(new THREE.SphereGeometry(r,14,12),m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);root.add(o);return o};
const limb=(a,b,r1,r2,m)=>{const d=new THREE.Vector3().subVectors(b,a),o=new THREE.Mesh(new THREE.CylinderGeometry(r2,r1,d.length(),10),m);o.position.copy(a).add(b).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());root.add(o)};
sphere(.25,skin,0,2.43,0,.83,1.05,.83);sphere(.42,cloth,0,1.55,0,1.12,1.18,.65);sphere(.29,cloth,0,1.56,0,1.08,1.18,.72);
for(const side of [-1,1]){limb(new THREE.Vector3(side*.42,1.83,0),new THREE.Vector3(side*.58,1.18,.02),.14,.105,cloth);sphere(.105,skin,side*.58,1.12,.02);limb(new THREE.Vector3(side*.19,1.2,0),new THREE.Vector3(side*.22,.55,0),.17,.13,pants);limb(new THREE.Vector3(side*.22,.55,0),new THREE.Vector3(side*.23,.17,.02),.13,.1,pants);sphere(.14,shoe,side*.23,.13,.12,1.35,.55,1.8);if(!is999)sphere(.11,mat(0x090c0e),side*.59,1.09,.02,1.05,.75,.85)}
sphere(.31,skin,0,2.18,0,.84,1.12,.8);if(!is999)sphere(.34,accent,0,1.58,.01,.07,.72,.74);else for(let i=0;i<5;i++)sphere(.045,dark,-.18+i*.09,2.46,.15,.8,2.5,.8);
root.position.set(0,0,3);scene.add(root);return root}
let current='liedson',hero=makeCharacter(current),spin=0,dragging=false,lastX=0;
const clock=new THREE.Clock();
const keys={};let joy={x:0,y:0},active=false,started=false,elapsed=0,shards=0,health=100;
const player=new THREE.Vector3(0,0,3),velocity=new THREE.Vector3();
const pickups=[];
for(let i=0;i<18;i++){const a=i*2.399,r=12+(i%6)*5;const mesh=new THREE.Mesh(new THREE.OctahedronGeometry(.55,1),gold);mesh.position.set(Math.cos(a)*r,.9,Math.sin(a)*r);scene.add(mesh);pickups.push(mesh)}
const ring=new THREE.Mesh(new THREE.TorusGeometry(48,.16,6,100),new THREE.MeshBasicMaterial({color:0x66c9d8,transparent:true,opacity:.65}));ring.rotation.x=Math.PI/2;ring.position.y=.25;scene.add(ring);
canvas.addEventListener('pointerdown',e=>{if(e.target!==canvas)return;dragging=true;lastX=e.clientX;canvas.setPointerCapture(e.pointerId)});
canvas.addEventListener('pointermove',e=>{if(!dragging)return;spin+=(e.clientX-lastX)*.008;lastX=e.clientX;hero.rotation.y=spin});
canvas.addEventListener('pointerup',()=>dragging=false);canvas.addEventListener('pointercancel',()=>dragging=false);
function choose(name){current=name;scene.remove(hero);hero=makeCharacter(name);hero.position.copy(player);hero.rotation.y=spin;document.querySelector('#character-name').innerHTML=name==='liedson'?'LIEDSON <span>BBR</span>':'999 <span>LEGEND</span>';document.querySelector('#character-desc').textContent=name==='liedson'?'LENDÁRIO · FUNDADOR':'ÉPICO · TRIBUTO ORIGINAL';document.querySelectorAll('[data-character]').forEach(b=>b.classList.toggle('active',b.dataset.character===name))}
document.querySelectorAll('[data-character]').forEach(b=>b.addEventListener('click',()=>{choose(b.dataset.character);document.querySelector('#modal').classList.add('hidden')}));
const toast=document.querySelector('#toast');let toastTimer;function notify(t){toast.textContent=t;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2600)}
function startGame(){started=true;active=true;document.querySelector('#game-hud').classList.remove('hidden');document.querySelector('#mobile-controls').classList.remove('hidden');document.querySelector('#play').textContent='CONTINUAR EXPLORAÇÃO';notify('Exploração iniciada! Recolhe os cristais dourados.')}
document.querySelector('#play').addEventListener('click',()=>{if(!started)startGame();else{active=!active;notify(active?'Exploração retomada.':'Pausa. Toca novamente para continuar.')}});
document.querySelector('#characters').addEventListener('click',()=>{document.querySelector('#modal-title').textContent='PERSONAGENS';document.querySelector('#modal-text').textContent='Escolhe o personagem para a tua exploração.';document.querySelector('#modal').classList.remove('hidden')});
document.querySelector('#settings').addEventListener('click',()=>notify('Ativa a Rotação automática nas definições rápidas do Android.'));
document.querySelector('#close').addEventListener('click',()=>document.querySelector('#modal').classList.add('hidden'));
addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;if(['arrowup','arrowdown','arrowleft','arrowright',' '].includes(e.key.toLowerCase()))e.preventDefault()});
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
const stick=document.querySelector('#stick'),base=document.querySelector('#joystick');
base.addEventListener('pointerdown',e=>{base.setPointerCapture(e.pointerId);moveStick(e)});
base.addEventListener('pointermove',e=>{if(base.hasPointerCapture(e.pointerId))moveStick(e)});
base.addEventListener('pointerup',resetStick);base.addEventListener('pointercancel',resetStick);
function moveStick(e){const r=base.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),len=Math.hypot(dx,dy),scale=Math.min(1,34/(len||1));joy.x=dx*scale/34;joy.y=dy*scale/34;stick.style.transform='translate('+joy.x*34+'px,'+joy.y*34+'px)'}
function resetStick(){joy.x=0;joy.y=0;stick.style.transform='translate(0,0)'}
document.querySelector('#jump').addEventListener('pointerdown',()=>{if(started)velocity.y=7});
const musicButton=document.querySelector('#music');
const musicFile=document.querySelector('#music-file');
const music=document.querySelector('#game-music');
let musicUrl=null;
musicButton.addEventListener('click',async()=>{
 if(!music.src){musicFile.click();return}
 if(music.paused){try{await music.play();musicButton.textContent='PAUSAR MÚSICA';notify('Música a tocar.')}catch{notify('Toca novamente para iniciar a música.')}}
 else{music.pause();musicButton.textContent='CONTINUAR MÚSICA';notify('Música em pausa.')}
});
musicFile.addEventListener('change',()=>{
 const file=musicFile.files?.[0];if(!file)return;
 if(!file.type.startsWith('audio/')){notify('Escolhe um ficheiro de áudio.');return}
 if(musicUrl)URL.revokeObjectURL(musicUrl);
 musicUrl=URL.createObjectURL(file);music.src=musicUrl;music.load();
 music.play().then(()=>{musicButton.textContent='PAUSAR MÚSICA';notify('A tocar: '+file.name)}).catch(()=>{musicButton.textContent='TOCAR MÚSICA';notify('Ficheiro carregado. Toca em música para iniciar.')});
});
document.querySelector('#sound').addEventListener('click',()=>{music.muted=!music.muted;document.querySelector('#sound').textContent=music.muted?'SOM DESLIGADO':'SOM';notify(music.muted?'Som desligado.':'Som ligado.')});
music.addEventListener('ended',()=>{musicButton.textContent='TOCAR MÚSICA'});
function updateHUD(){document.querySelector('#shard-count').textContent=shards;document.querySelector('#match-time').textContent=Math.floor(elapsed)+'s';document.querySelector('#health-fill').style.width=health+'%'}
function animate(){requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.04),t=clock.elapsedTime;
if(started&&active){elapsed+=dt;const forward=(keys.w||keys.arrowup?1:0)-(keys.s||keys.arrowdown?1:0)-joy.y,right=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0)+joy.x;const input=new THREE.Vector3(right,0,forward);if(input.length()>1)input.normalize();const direction=new THREE.Vector3(input.x,0,input.z).applyAxisAngle(new THREE.Vector3(0,1,0),spin);player.addScaledVector(direction,dt*7);player.x=THREE.MathUtils.clamp(player.x,-105,105);player.z=THREE.MathUtils.clamp(player.z,-105,105);velocity.y-=18*dt;player.y=Math.max(0,player.y+velocity.y*dt);if(player.y===0)velocity.y=0;hero.position.copy(player);if(input.lengthSq()>.01&&!dragging)hero.rotation.y=Math.atan2(direction.x,direction.z);for(const p of pickups){p.rotation.y+=dt*1.5;p.position.y=.9+Math.sin(t*2+p.position.x)*.18;if(p.visible&&p.position.distanceTo(hero.position)<1.8){p.visible=false;shards++;updateHUD();notify('Cristal recolhido!')}}ring.scale.setScalar(Math.max(.35,1-elapsed/420));if(elapsed>420){active=false;notify('Desafio concluído! Obrigado por explorar Bbr Legenda.')}} 
hero.position.y=player.y+Math.sin(t*5)*.025;const target=new THREE.Vector3(player.x+Math.sin(spin)*10,player.y+7,player.z+Math.cos(spin)*10);camera.position.lerp(target,.08);camera.lookAt(player.x,player.y+1.2,player.z);renderer.render(scene,camera);if(started)updateHUD()}
animate();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.35))});
