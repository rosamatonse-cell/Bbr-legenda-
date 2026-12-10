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
function makeCharacter(variant){
 const root=new THREE.Group(),is999=variant==='juice';
 const skin=mat(is999?0x815b47:0x93664f),cloth=mat(is999?0x17151f:0x111820),pants=mat(is999?0x22202d:0x1b2228),accent=mat(is999?0x9d65bf:0xc49a5e,.42,.35),sole=mat(0x080b0e),glove=mat(0x101316),trim=mat(is999?0x6d4389:0x39434b);
 const add=(geo,material,parent=root,pos=[0,0,0],scale=null)=>{const o=new THREE.Mesh(geo,material);o.position.set(...pos);if(scale)o.scale.set(...scale);parent.add(o);return o};
 const sphere=(r,material,parent,pos,scale=[1,1,1])=>add(new THREE.SphereGeometry(r,14,12),material,parent,pos,scale);
 const box=(w,h,d,material,parent,pos)=>add(new THREE.BoxGeometry(w,h,d),material,parent,pos);
 const segment=(radiusTop,radiusBottom,length,material,parent,y=-length/2)=>add(new THREE.CylinderGeometry(radiusTop,radiusBottom,length,10),material,parent,[0,y,0]);
 // Torso and layered street-tech jacket.
 const torso=new THREE.Group();torso.position.set(0,1.48,0);root.add(torso);
 add(new THREE.CapsuleGeometry(.34,.48,4,10),cloth,torso,[0,.18,0],[1.08,1,.78]);
 box(.045,.66,.025,accent,torso,[0,.18,.277]);
 box(.23,.055,.035,trim,torso,[0,.45,.285]);
 box(.18,.055,.035,trim,torso,[0,-.08,.285]);
 for(const side of [-1,1]){
  box(.055,.42,.035,trim,torso,[side*.255,.18,.22]);
  sphere(.045,accent,torso,[side*.27,-.05,.235],[1,.7,.7]);
 }
 // Hood resting behind the head; layered collar.
 sphere(.31,cloth,torso,[0,.67,-.13],[1.08,.88,.72]);
 add(new THREE.TorusGeometry(.22,.045,7,18),trim,torso,[0,.62,.02],[1,1,.75]).rotation.x=Math.PI/2;
 // Neck, face and hair.
 const neck=sphere(.13,skin,root,[0,2.12,0],[.9,1.1,.9]);
 sphere(.265,skin,root,[0,2.34,.015],[.88,1.08,.86]);
 if(is999){
  sphere(.285,cloth,root,[0,2.52,-.015],[1.03,.45,.92]);
  for(let i=0;i<5;i++)sphere(.065,cloth,root,[-.22+i*.11,2.48,.13],[.9,1.5,.8]);
 }else{
  sphere(.28,glove,root,[0,2.52,-.005],[1.04,.43,.92]);
  box(.42,.06,.12,trim,root,[0,2.48,.18]);
 }
 for(const side of [-1,1]){
  sphere(.034,sole,root,[side*.085,2.35,.237],[1,.8,.55]);
  box(.09,.025,.025,glove,root,[side*.085,2.405,.235]);
 }
 sphere(.035,skin,root,[0,2.28,.245],[.75,1.4,.7]);
 box(.13,.018,.018,glove,root,[0,2.19,.235]);
 // Sleeves, articulated forearms and gloves.
 const arms=[];
 for(const side of [-1,1]){
  const shoulder=new THREE.Group();shoulder.position.set(side*.39,.43,0);torso.add(shoulder);
  segment(.125,.15,.49,cloth,shoulder,-.245);
  sphere(.13,cloth,shoulder,[0,-.48,0]);
  const elbow=new THREE.Group();elbow.position.set(0,-.48,0);shoulder.add(elbow);
  segment(.105,.12,.43,cloth,elbow,-.215);
  box(.23,.07,.19,trim,elbow,[0,-.12,.015]);
  sphere(.105,glove,elbow,[0,-.45,.025],[1,.9,1]);
  box(.18,.065,.15,accent,elbow,[0,-.48,.04]);
  arms.push({shoulder,elbow,side});
 }
 // Tapered techwear trousers and boots, with articulated hips and knees.
 const legs=[];
 for(const side of [-1,1]){
  const hip=new THREE.Group();hip.position.set(side*.18,1.12,0);root.add(hip);
  segment(.145,.17,.5,pants,hip,-.25);
  sphere(.145,pants,hip,[0,-.49,0]);
  const knee=new THREE.Group();knee.position.set(0,-.49,0);hip.add(knee);
  segment(.105,.14,.47,pants,knee,-.235);
  box(.25,.07,.17,trim,knee,[0,-.12,.015]);
  box(.29,.19,.43,sole,knee,[0,-.51,.1]);
  box(.29,.055,.44,glove,knee,[0,-.59,.1]);
  legs.push({hip,knee,side});
 }
 // Wrist bands and subtle shoulder hardware.
 for(const {shoulder,side} of arms){
  box(.23,.09,.16,trim,shoulder,[0,-.1,.02]);
  sphere(.055,accent,shoulder,[side*.08,-.1,.11],[1,.65,.5]);
 }
 root.userData.rig={torso,arms,legs,neck};
 root.position.set(0,0,3);scene.add(root);return root;
}
let current='liedson',hero=makeCharacter(current),spin=0,dragging=false,lastX=0;
const clock=new THREE.Clock();
const keys={};let joy={x:0,y:0},active=false,started=false,elapsed=0,shards=0,health=100,movingInput=false;
const player=new THREE.Vector3(0,0,3),velocity=new THREE.Vector3();
const pickups=[];
for(let i=0;i<18;i++){const a=i*2.399,r=12+(i%6)*5;const mesh=new THREE.Mesh(new THREE.OctahedronGeometry(.55,1),gold);mesh.position.set(Math.cos(a)*r,.9,Math.sin(a)*r);scene.add(mesh);pickups.push(mesh)}
const opponents=[],projectiles=[];let eliminations=0,shotCooldown=0,damageCooldown=0;
for(let i=0;i<10;i++){
 const angle=i*Math.PI*2/10,radius=34+(i%3)*8;
 const bot=makeCharacter('juice');
 bot.position.set(Math.cos(angle)*radius,0,Math.sin(angle)*radius);
 bot.scale.setScalar(.88);
 bot.traverse(o=>{if(o.isMesh&&o.material){o.material=o.material.clone();o.material.color.offsetHSL((i%5)*.055,0,.02)}});
 opponents.push({mesh:bot,hp:2,alive:true,phase:i*.9,hitFlash:0});
}

const ring=new THREE.Mesh(new THREE.TorusGeometry(48,.16,6,100),new THREE.MeshBasicMaterial({color:0x66c9d8,transparent:true,opacity:.65}));ring.rotation.x=Math.PI/2;ring.position.y=.25;scene.add(ring);
canvas.addEventListener('pointerdown',e=>{if(e.target!==canvas)return;dragging=true;lastX=e.clientX;canvas.setPointerCapture(e.pointerId)});
canvas.addEventListener('pointermove',e=>{if(!dragging)return;spin+=(e.clientX-lastX)*.008;lastX=e.clientX;hero.rotation.y=spin});
canvas.addEventListener('pointerup',()=>dragging=false);canvas.addEventListener('pointercancel',()=>dragging=false);
function choose(name){current=name;scene.remove(hero);hero=makeCharacter(name);hero.position.copy(player);hero.rotation.y=spin;document.querySelector('#character-name').innerHTML=name==='liedson'?'LIEDSON <span>BBR</span>':'999 <span>LEGEND</span>';document.querySelector('#character-desc').textContent=name==='liedson'?'LENDÁRIO · FUNDADOR':'ÉPICO · TRIBUTO ORIGINAL';document.querySelectorAll('[data-character]').forEach(b=>b.classList.toggle('active',b.dataset.character===name))}
document.querySelectorAll('[data-character]').forEach(b=>b.addEventListener('click',()=>{choose(b.dataset.character);document.querySelector('#modal').classList.add('hidden')}));
const toast=document.querySelector('#toast');let toastTimer;function notify(t){toast.textContent=t;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2600)}
function startGame(){started=true;active=true;document.querySelector('#game-hud').classList.remove('hidden');document.querySelector('#mobile-controls').classList.remove('hidden');document.querySelector('#play').textContent='PAUSAR / CONTINUAR';notify('Arena iniciada! Sobrevive aos rivais e recolhe cristais.')}
document.querySelector('#play').addEventListener('click',()=>{if(!started){startGame();return}if(health<=0||elapsed>=420){elapsed=0;health=100;shards=0;eliminations=0;player.set(0,0,3);hero.position.copy(player);for(const p of pickups)p.visible=true;for(const b of opponents){b.alive=true;b.hp=2;b.mesh.visible=true}for(const p of projectiles)scene.remove(p.mesh);projectiles.length=0;updateHUD();active=true;notify('Nova partida iniciada!')}else{active=!active;notify(active?'Exploração retomada.':'Pausa. Toca novamente para continuar.')}});
document.querySelector('#characters').addEventListener('click',()=>{document.querySelector('#modal-title').textContent='PERSONAGENS';document.querySelector('#modal-text').textContent='Escolhe o personagem para a tua exploração.';document.querySelector('#modal').classList.remove('hidden')});
document.querySelector('#settings').addEventListener('click',()=>notify('Ativa a Rotação automática nas definições rápidas do Android.'));
document.querySelector('#close').addEventListener('click',()=>document.querySelector('#modal').classList.add('hidden'));
addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;if(e.key===' '&&started)velocity.y=7;if(['arrowup','arrowdown','arrowleft','arrowright',' '].includes(e.key.toLowerCase()))e.preventDefault()});
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
const stick=document.querySelector('#stick'),base=document.querySelector('#joystick');
base.addEventListener('pointerdown',e=>{base.setPointerCapture(e.pointerId);moveStick(e)});
base.addEventListener('pointermove',e=>{if(base.hasPointerCapture(e.pointerId))moveStick(e)});
base.addEventListener('pointerup',resetStick);base.addEventListener('pointercancel',resetStick);
function moveStick(e){const r=base.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),len=Math.hypot(dx,dy),scale=Math.min(1,34/(len||1));joy.x=dx*scale/34;joy.y=dy*scale/34;stick.style.transform='translate('+joy.x*34+'px,'+joy.y*34+'px)'}
function resetStick(){joy.x=0;joy.y=0;stick.style.transform='translate(0,0)'}
document.querySelector('#jump').addEventListener('pointerdown',()=>{if(started)velocity.y=7});
function firePulse(){if(!started||!active||shotCooldown>0)return;shotCooldown=.42;const direction=new THREE.Vector3(Math.sin(hero.rotation.y),0,Math.cos(hero.rotation.y));const mesh=new THREE.Mesh(new THREE.SphereGeometry(.22,8,8),new THREE.MeshBasicMaterial({color:0x79e6ff}));mesh.position.copy(hero.position).add(new THREE.Vector3(0,1.25,0)).addScaledVector(direction,1.1);scene.add(mesh);projectiles.push({mesh,direction,life:1.8,remove:false})}
document.querySelector('#fire').addEventListener('pointerdown',e=>{e.preventDefault();firePulse()});
addEventListener('keydown',e=>{if(e.key.toLowerCase()==='f')firePulse()});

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
function updateHUD(){document.querySelector('#shard-count').textContent=shards;document.querySelector('#match-time').textContent=Math.floor(elapsed)+'s';document.querySelector('#health-fill').style.width=health+'%';document.querySelector('#opponent-count').textContent=opponents.filter(b=>b.alive).length;document.querySelector('#elimination-count').textContent=eliminations}
function animate(){requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.04),t=clock.elapsedTime;shotCooldown=Math.max(0,shotCooldown-dt);damageCooldown=Math.max(0,damageCooldown-dt);
if(started&&active){elapsed+=dt;const forward=(keys.w||keys.arrowup?1:0)-(keys.s||keys.arrowdown?1:0)-joy.y,right=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0)+joy.x;const input=new THREE.Vector3(right,0,forward);movingInput=input.lengthSq()>.01;if(input.length()>1)input.normalize();const direction=new THREE.Vector3(input.x,0,input.z).applyAxisAngle(new THREE.Vector3(0,1,0),spin);player.addScaledVector(direction,dt*7);player.x=THREE.MathUtils.clamp(player.x,-105,105);player.z=THREE.MathUtils.clamp(player.z,-105,105);velocity.y-=18*dt;player.y=Math.max(0,player.y+velocity.y*dt);if(player.y===0)velocity.y=0;hero.position.copy(player);if(input.lengthSq()>.01&&!dragging)hero.rotation.y=Math.atan2(direction.x,direction.z);
 for(const b of opponents){if(!b.alive)continue;const delta=new THREE.Vector3(player.x-b.mesh.position.x,0,player.z-b.mesh.position.z),dist=delta.length();if(dist<38){delta.normalize();b.mesh.position.addScaledVector(delta,dt*(dist<2.3?0:2.2));b.mesh.rotation.y=Math.atan2(delta.x,delta.z);if(dist<2.4&&damageCooldown<=0){health=Math.max(0,health-7);damageCooldown=.85;notify('Um rival aproximou-se! Afasta-te.')}}else{b.phase+=dt*.65;b.mesh.position.x+=Math.sin(b.phase)*dt*.8;b.mesh.position.z+=Math.cos(b.phase)*dt*.8}}
 for(const p of projectiles){p.mesh.position.addScaledVector(p.direction,dt*34);p.life-=dt;for(const b of opponents){if(!b.alive)continue;if(p.mesh.position.distanceTo(b.mesh.position.clone().add(new THREE.Vector3(0,1.1,0)))<1.35){b.hp--;p.life=0;if(b.hp<=0){b.alive=false;b.mesh.visible=false;eliminations++;notify('Rival eliminado!');updateHUD()}break}}if(p.life<=0){scene.remove(p.mesh);p.remove=true}}for(let i=projectiles.length-1;i>=0;i--)if(projectiles[i].remove)projectiles.splice(i,1);
 for(const p of pickups){p.rotation.y+=dt*1.5;p.position.y=.9+Math.sin(t*2+p.position.x)*.18;if(p.visible&&p.position.distanceTo(hero.position)<1.8){p.visible=false;shards++;updateHUD();notify('Cristal recolhido!')}}} 
const rig=hero.userData.rig;const moving=started&&active&&movingInput;if(rig){const gait=moving?Math.sin(t*10)*.62:Math.sin(t*2)*.035;rig.torso.position.y=1.48+(moving?Math.abs(Math.sin(t*10))*.025:Math.sin(t*2)*.012);for(const a of rig.arms){a.shoulder.rotation.x=moving?gait*(a.side===1?1:-1):Math.sin(t*1.7+a.side)*.035;a.elbow.rotation.x=moving?-.22+Math.max(0,gait)*.18:0}for(const l of rig.legs){l.hip.rotation.x=moving?gait*(l.side===1?-1:1):0;l.knee.rotation.x=moving?Math.max(0,-gait*.8):0}}hero.position.y=player.y;const safeRadius=48*Math.max(.08,1-elapsed/420);ring.scale.setScalar(Math.max(.08,1-elapsed/420));if(started&&active){if(opponents.every(b=>!b.alive)){active=false;notify('VITÓRIA! Dominaste a arena.')}const outside=Math.hypot(player.x,player.z)>safeRadius;if(outside){health=Math.max(0,health-dt*5);if(health===0){active=false;notify('Energia esgotada! Reinicia a exploração.')}}else health=Math.min(100,health+dt*.8);if(elapsed>420){active=false;notify('Desafio concluído! Sobreviveste até ao fim.')}}const target=new THREE.Vector3(player.x+Math.sin(spin)*10,player.y+7,player.z+Math.cos(spin)*10);camera.position.lerp(target,.08);camera.lookAt(player.x,player.y+1.2,player.z);renderer.render(scene,camera);if(started)updateHUD()}
animate();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.35))});
