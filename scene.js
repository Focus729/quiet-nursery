import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
window.createNursery=(canvas,choose)=>{
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true});
 renderer.shadowMap.enabled=true;
 renderer.shadowMap.type=T.PCFShadowMap;
 const scene=new T.Scene(), camera=new T.OrthographicCamera(-6,6,5,-5,.1,80);
 const light=new T.DirectionalLight(0xfff1de,2.1);
 light.position.set(4,9,5);light.castShadow=true;
 Object.assign(light.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:.1,far:23});
 light.shadow.mapSize.set(1536,1536);light.shadow.normalBias=.018;light.shadow.bias=-.0002;light.shadow.radius=4;
 scene.add(light,new T.HemisphereLight(0xfffaff,0xffd5b9,1.75));
 const wood=0xc38a56,oak=0xe6b579,ivory=0xfff5dc,white=0xfffdf7,rose=0xe88973,gold=0xf6b64e,sage=0x75a797,blue=0x90bcd5,dark=0x503932,leaf=0x478574,lilac=0xc2a6ca;
 const colors=[rose,sage,gold,blue,ivory,lilac];
 const groups={},mats=new Map(),geos=new Map(),pi=Math.PI;
 let root=scene;
 function item(id,x,y,z,angle=0){
  root=groups[id]=new T.Group();root.name=id;root.position.set(x,y,z);root.rotation.y=angle;scene.add(root);
 }
 function mesh(key,create,c,x,y,z){
  if(!geos.has(key))geos.set(key,create());
  if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.83}));
  const m=new T.Mesh(geos.get(key),mats.get(c));root.add(m);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;return m
 }
 function box(c,x,y,z,w,h,d,r=.035){return mesh([w,h,d,r].join(),()=>new RoundedBoxGeometry(w,h,d,2,r),c,x,y,z)}
 function ball(c,x,y,z,a,b=a,d=a){let o=mesh('sphere',()=>new T.SphereGeometry(1,24,16),c,x,y,z);o.scale.set(a,b,d);return o}
 function cyl(c,x,y,z,r,h,ratio=1){return mesh('c'+[r,h,ratio],()=>new T.CylinderGeometry(r,r*ratio,h,40),c,x,y,z)}
 function rod(c,x,y,z,X,Y,Z,r=.025){
  let v=new T.Vector3(X-x,Y-y,Z-z),o=cyl(c,(x+X)/2,(y+Y)/2,(z+Z)/2,r,v.length());
  o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return o
 }
 function hoop(c,x,y,z,r,t=.025,arc=2*pi){return mesh('r'+[r,t,arc],()=>new T.TorusGeometry(r,t,10,48,arc),c,x,y,z)}
 const both=[-1,1];
 // Parquet and wainscot
 box(wood,0,-.21,0,8.35,.34,6.35,.12);
 for(let i=0;i<14;i++)for(let j=0;j<3;j++){
  const a=[-4,-1.7+(i%3)*.65,.9+(i%3)*.65,4];
  box([0xf1c994,0xf6d8ad,0xefc694,0xf5d1a2][(i+j*3)%4],(a[j]+a[j+1])/2,-.045,(i-6.5)*.43,a[j+1]-a[j],.09,.43,.012)
 }
 box(0xeedbc1,0,2.32,-3.09,8.27,4.7,.2);
 box(0xa6c9b8,-4.08,2.32,0,.2,4.7,6.2);
 for(let y of [.12,1.52,4.69]){
  box(ivory,0,y,-2.97,8.3,.13,.24);
  box(ivory,-3.97,y,0,.24,.13,6.23)
 }
 for(let i=0;i<24;i++)box(0xb6cdbc,(i-11.5)/3,.8,-2.956,.33,1.4,.09);
 for(let i=0;i<18;i++)box(0x7ea99d,-3.95,.8,(i-8.5)/3,.1,1.4,.33);
 for(let i=0;i<19;i++)for(let j=0;j<7;j++)ball(0xfff5db,i*.42-3.85+.17*(j%2),1.85+j*.41,-2.985,.035,.05,.024).castShadow=false;
 // Window, sky, clouds and curtains
 box(0x99d6ec,-2,3,-2.89,2.55,2.28,.11);
 ball(gold,-1.52,3.55,-2.81,.32,.32,.045);
 for(let i=0;i<6;i++)ball(white,-2.91+i*.17,3.28,-2.8,.22,i%3===1?.2:.12,.065);
 for(let i=0;i<7;i++)ball(i%2?sage:0x9fc281,-3+i*.35,2.17,-2.79,.27,.25+.17*Math.sin(i),.06);
 for(let x of [-3.27,-2,-.73])box(white,x,3,-2.72,.1,2.42,.12);
 for(let y of [1.84,2.92,4.16])box(white,-2,y,-2.71,2.68,.105,.15);
 box(oak,-2,1.74,-2.67,3.08,.14,.53);
 rod(wood,-3.75,4.35,-2.52,-.25,4.35,-2.52,.045);
 for(let s of both){
  ball(wood,-2+s*1.76,4.35,-2.52,.1);
  for(let i=0;i<4;i++){
   let x=-2+s*(1.12+i*.135);
   cyl(i%2?0xf9ac87:0xf79276,x,3.04,-2.51,.115,2.53,.92).rotation.z=s*.07;
   hoop(oak,x-s*.08,4.32,-2.52,.085,.018).rotation.y=pi/2
  }
  box(gold,-2+s*1.38,2.55,-2.48,.61,.115,.22)
 }
 // Rainbow wall art
 box(wood,-3.89,3.12,-1.72,.15,1.72,1.64);
 box(ivory,-3.79,3.12,-1.72,.06,1.55,1.48);
 for(let i=0;i<4;i++)hoop([rose,gold,sage,blue][i],-3.73,2.94,-1.72,.55-i*.12,.063,pi).rotation.y=pi/2;
 for(let s of both)ball(white,-3.7,2.89,-1.72+s*.37,.09,.13,.28);
 // Garlands
 for(let i=0;i<12;i++){
  let z=-.7+i*.31,y=4.44-.43*Math.sin(pi*i/11);
  if(i)rod(wood,-3.85,4.44-.43*Math.sin(pi*(i-1)/11),z-.31,-3.85,y,z,.014);
  cyl(colors[i%6],-3.85,y-.16,z,.144,.32,.02).scale.x=.19
 }
 // Wooden shelves
 for(let y of [1.8,2.49,3.18,3.87]){
  box(oak,2.02,y,-2.67,3.68,.085,.55);
  for(let x of [.44,3.58])box(wood,x,y-.12,-2.81,.08,.19,.26)
 }
 for(let y of [1.67,2.79]){
  rod(wood,-3.55,y,-.68,-3.55,y,2.7,.045);
  for(let z of [-.68,2.7])rod(wood,-3.98,y,z,-3.55,y,z,.05)
 }
 // Daisy rug
 for(let i=0;i<16;i++)ball(0xfff2d4,.1+1.31*Math.cos(i*pi/8),.032,.3+1.31*Math.sin(i*pi/8),.37,.034,.37);
 cyl(0xd67a56,.1,.049,.3,1.41,.054);
 cyl(0xef9971,.1,.08,.3,1.34,.024);
 for(let r of [.88,1.19,1.26])hoop(ivory,.1,.097,.3,r,.014).rotation.x=pi/2;
 for(let i=0;i<9;i++)ball(ivory,.1+.42*Math.cos(i*2*pi/9),.1,.3+.42*Math.sin(i*2*pi/9),.227,.023,.227);
 ball(gold,.1,.123,.3,.28,.04,.28);
 // Potted tree and teddy
 cyl(0xc97452,-3.36,.34,2.47,.38,.68,.74);
 cyl(oak,-3.36,.63,2.47,.41,.13);
 for(let i=0;i<10;i++){
  const a=i*2.4,x=-3.36+.36*Math.sin(a),z=2.47+.36*Math.cos(a),y=1.2+.084*i;
  rod(leaf,-3.36,.64,2.47,x,y,z);
  let l=ball(i%2?leaf:sage,x,y,z,.175,.42,.12);l.rotation.set(.66*Math.cos(a),0,-.66*Math.sin(a))
 }
 function bear(x,y,z){
  ball(wood,x,y+.31,z,.3,.37,.24);ball(oak,x,y+.76,z,.37,.33,.31);
  for(let s of both){
   ball(wood,x+s*.28,y+1,z,.133);ball(dark,x+s*.132,y+.8,z+.284,.034);
   ball(wood,x+s*.28,y+.38,z,.11,.21,.13).rotation.z=s*.54;
   ball(oak,x+s*.21,y+.14,z+.18,.16)
  }
  ball(ivory,x,y+.675,z+.28,.166,.12,.068);ball(dark,x,y+.71,z+.35,.05,.035,.034);
  cyl(sage,x,y+.49,z,.26,.1)
 }
 bear(-3.17,0,-2.3);
 // Furniture
 item('cot',-1.6,0,-1.72);
 for(let s of both){
  for(let t of both)box(wood,s*1.28,.79,t*.68,.105,1.58,.105);
  for(let y of [.36,1.44]){
   box(oak,0,y,s*.68,2.65,.116,.11);box(oak,s*1.28,y,0,.11,.116,1.42)
  }
  for(let i=-6;i<=6;i++)cyl(ivory,i*.185,.9,s*.68,.033,1.04);
  for(let i=-3;i<=3;i++)cyl(ivory,s*1.28,.9,i*.175,.033,1.04)
 }
 box(wood,0,.34,0,2.52,.13,1.33);
 item('mattress',-1.6,0,-1.72);box(white,0,.13,0,2.43,.25,1.23,.105);
 item('mobile',-.47,0,-1.8);
 cyl(wood,0,1.27,0,.04,2.54);rod(wood,0,2.52,0,-.69,2.52,0);
 hoop(oak,-.69,2.43,0,.41).rotation.x=pi/2;
 for(let i=0;i<5;i++){
  let x=-.69+.41*Math.cos(i*1.257),z=.41*Math.sin(i*1.257),y=1.94+i%2*.16;
  rod(ivory,x,2.44,z,x,y,z,.01);ball(colors[i],x,y,z,.1,.13,.1)
 }
 item('canopy',-2.85,0,-1.72);cyl(wood,0,1.22,0,.031,2.44);hoop(white,.16,2.44,0,.16).rotation.x=pi/2;
 item('dresser',1.45,0,-2.14);
 box(ivory,0,.78,0,2.04,1.32,1);box(oak,0,1.45,0,2.15,.095,1.1);
 for(let y of [.38,.8,1.22]){
  box(white,0,y,.518,1.95,.38,.055);
  for(let x of [-.56,.56])ball(wood,x,y,.59,.07)
 }
 for(let x of [-.86,.86])for(let z of [-.39,.39])cyl(wood,x,.1,z,.076,.2);
 item('mat',1.45,0,-2.14);box(sage,0,.074,0,1.89,.148,.91,.066);
 for(let s of both)box(sage,s*.88,.15,0,.14,.16,.9,.07);
 item('pram',-1.92,0,1.55,-.4);
 for(let s of both)for(let t of both){
  let x=.78*s,z=t*.51;
  hoop(dark,x,.35,z,.267,.082);hoop(oak,x,.35,z,.198,.04);
  for(let i=0;i<4;i++)rod(ivory,x,.35,z,x+.2*Math.sin(i*1.57),.35+.2*Math.cos(i*1.57),z,.024);
  ball(wood,x,.35,z,.085);rod(wood,x,.35,z,-x*.8,1.23,z,.047)
 }
 box(sage,0,1.35,0,1.89,.53,1.06,.22);box(ivory,0,1.59,0,1.77,.13,.96,.06);
 for(let s of both)ball(sage,-.61,1.78,s*.49,.35,.377,.055);for(let i=0;i<6;i++)box(i%2?0x569283:sage,-.33-.56*Math.cos(i*.314),1.59+.56*Math.sin(i*.314),0,.23,.26,1.07,.108).rotation.z=-i*.314;
 for(let s of both)rod(dark,.4,1.15,.49*s,1.27,1.94,.49*s,.04);
 rod(wood,1.27,1.94,-.53,1.27,1.94,.53,.069);
 item('seat',-.12,0,2.27,-.28);
 box(dark,0,.28,0,.88,.4,1.14,.18);box(blue,0,.64,-.32,.9,.94,.33,.15).rotation.x=-.37;
 for(let s of both)box(blue,s*.4,.53,0,.16,.38,1,.08);
 hoop(dark,0,.56,0,.49,.038,pi);
 item('highchair',3.31,0,-1.95,-.29);
 for(let s of both)for(let t of both)rod(wood,s*.49,0,t*.49,s*.3,1.06,t*.28,.048);
 box(sage,0,1,0,.94,.16,.88);box(sage,0,1.39,-.36,.94,.83,.16,.08);
 box(ivory,0,1.29,.34,1,.1,.51);
 item('playpen',2.93,0,.1);
 box(blue,0,.14,0,1.79,.2,1.74);
 for(let s of both){
  for(let t of both)cyl(sage,s*.84,.51,t*.82,.067,1.02);
  box(sage,s*.84,1,0,.12,.12,1.76);box(sage,0,1,s*.82,1.78,.12,.12);
  for(let i=-4;i<=4;i++){cyl(ivory,i*.17,.58,s*.82,.018,.8);cyl(ivory,s*.84,.58,i*.17,.018,.8)}
 }
 item('bouncer',1.17,0,.71,-.25);
 for(let s of both){
  rod(wood,s*.42,.14,-.47,s*.42,.14,.62,.045);rod(wood,s*.42,.14,.56,s*.42,.86,-.26,.045)
 }
 box(gold,0,.58,.04,.84,.19,1.23,.09).rotation.x=.74;
 box(ivory,0,.58,.17,.81,.12,.19).rotation.x=.74;
 item('stand',2.7,0,2.22);
 for(let s of both)for(let t of both)rod(wood,s*.78,0,t*.41,-s*.69,.79,t*.41,.044);
 item('tub',2.7,0,2.22);
 box(blue,0,.19,0,1.99,.38,1.02,.18);box(0xbcebed,0,.37,0,1.78,.05,.86);
 for(let s of both){
  box(blue,s*.94,.39,0,.12,.18,.99,.06);box(blue,0,.39,s*.464,1.96,.18,.12,.06)
 }
 item('support',2.73,0,2.22);box(ivory,0,.2,0,1.12,.124,.63,.055).rotation.z=.28;

 const clothes='pants suit body vest jacket swaddle envelope sleepbag gown carrier'.split(' ');
 clothes.forEach((id,i)=>{
  item(id,-3.55,i<5?2.79:1.67,-.31+i%5*.656,pi/2);
  const c=colors[i%6];
  hoop(wood,0,0,0,.076,.016);
  for(let s of both){
   rod(oak,0,-.06,0,s*.21,-.19,0);
   if(i<5&&i!==0||i===8)box(c,s*.206,-.3,0,.147,.31,.14).rotation.z=s*.48;
   if(i<2)box(c,s*.1,-.74,0,.175,.42,.14)
  }
  box(c,0,-.425,0,.388,i>=5?.65:.46,.16,.069);
  if(i>=5)ball(c,0,-.742,0,.205,.168,.085);
  if(i===2)box(c,0,-.65,0,.222,.18,.14);
  for(let j=0;j<3;j++)ball(white,0,-.3-j*.109,.085,.023)
 });
 item('bags',-3.42,0,-.79);box(0xc77a57,0,.33,0,.716,.64,1,.09);
 for(let s of both)hoop(wood,s*.18,.62,0,.2,.038,pi).rotation.y=pi/2;
 item('slides',-3.51,0,.24);
 for(let s of both){box(blue,s*.16,.05,0,.26,.1,.59,.049);box(ivory,s*.16,.136,.11,.26,.118,.19)}
 item('blanket',-3.48,0,1.14);
 for(let i=0;i<3;i++)box(i%2?rose:ivory,0,.081+i*.16,0,.68,.16,.81,.079);
 const shelf='diaper bottle cream washset soother aspirator brush pump cotton temp sheet oilcloth protector muff beddingset liner towel gauze flannel cloth outdoorhat mittens bonnet indoorhat booties socks bra undies breastpads mompads scissors thermo scoop wipe pads wheels rain net steril'.split(' ');
 shelf.forEach((id,i)=>{
  item(id,.41+i%10*.355,1.845+Math.floor(i/10)*.69,-2.61);
  let c=colors[i%6];
  if(['bottle','cream','washset','pump','aspirator'].includes(id)){
   cyl(i%2?white:blue,0,.17,0,.129,.34);
   cyl(c,0,.367,0,.11,.078);ball(ivory,0,.42,0,.058,.096,.058);
   if(id==='pump')rod(wood,0,.45,0,.154,.517,0);
  }else if(['outdoorhat','bonnet','indoorhat'].includes(id)){
   ball(c,0,.103,0,.156,.17,.159);cyl(white,0,.067,0,.167,.11);ball(white,0,.282,0,.061)
  }else if(['thermo','temp','brush'].includes(id)){
   rod(ivory,-.07,0,0,.07,.5,0,.043);ball(c,.06,.432,0,.083,.113,.087)
  }else if(id==='scissors'){
   for(let s of both){hoop(rose,s*.074,.094,0,.06,.02);rod(blue,s*.071,.15,0,-s*.056,.475,0)}
  }else if(id==='soother'||id==='wheels'){
   hoop(c,0,.162,0,.112,.046);if(id==='soother')ball(gold,0,.22,.07,.087)
  }else if(id==='scoop'){
   cyl(c,0,.094,0,.139,.18);rod(c,0,.106,0,.127,.42,0,.033)
  }else if(['mittens','booties','socks'].includes(id)){
   for(let s of both){box(c,s*.08,.14,0,.132,.276,.165,.06);ball(ivory,s*.08,.072,.089,.073)}
  }else if(i>=10&&i<20){
   for(let j=0;j<3;j++)box(j===1?ivory:c,0,.058+.105*j,0,.332,.111,.397,.05)
  }else{
   box(c,0,.236,0,.303,.466,.29,.05);box(white,0,.23,.144,.26,.19,.018);ball(gold,0,.233,.158,.062,.062,.015)
  }
 });
 let angle=.585,zoom=1,aim=new T.Vector3(0,2.1,0),frame;
 function draw(){
  const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
  const half=Math.max(5.65*h/w,5.25)/zoom;
  camera.top=half;camera.bottom=-half;camera.right=half*w/h;camera.left=-camera.right;
  camera.position.copy(aim).add(new T.Vector3(Math.sin(angle)*14,8,Math.cos(angle)*14));
  camera.lookAt(aim);camera.updateProjectionMatrix();renderer.render(scene,camera)
 }
 renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
 new ResizeObserver(()=>{renderer.setSize(canvas.clientWidth,canvas.clientHeight,false);draw()}).observe(canvas);
 const ray=new T.Raycaster();let start;
 canvas.onpointerdown=e=>{start=[e.clientX,e.clientY,angle];canvas.setPointerCapture(e.pointerId)};
 canvas.onpointermove=e=>{if(start&&Math.abs(start[0]-e.clientX)>4){angle=T.MathUtils.clamp(start[2]+(start[0]-e.clientX)*.006,.08,1.45);draw()}};
 canvas.onpointercancel=()=>start=null;
 canvas.onpointerup=e=>{
  if(start&&Math.hypot(e.clientX-start[0],e.clientY-start[1])<6){
   let b=canvas.getBoundingClientRect();
   ray.setFromCamera({x:2*(e.clientX-b.left)/b.width-1,y:1-2*(e.clientY-b.top)/b.height},camera);
   const hit=ray.intersectObjects(Object.values(groups).filter(g=>g.visible),true)[0];if(hit)choose(hit.object.parent.name)
  }
  start=null
 };
 function reset(){zoom=1;angle=.585;aim.set(0,2.1,0)}
 return {ids:Object.keys(groups),control(action){
  if(action==='reset')reset();
  else if(action==='left'||action==='right')angle=T.MathUtils.clamp(angle+(action==='left'?-.24:.24),.08,1.45);
  else zoom=T.MathUtils.clamp(zoom+(action==='in'?.25:-.25),1,2.6);
  draw()
 },sync(has,id){
  cancelAnimationFrame(frame);
  for(const [key,g] of Object.entries(groups)){g.visible=has(key);g.scale.setScalar(1)}
  groups.mattress.position.y=has('cot')?.405:0;
  groups.mat.position.y=has('dresser')?1.50:0;
  groups.tub.position.y=has('stand')?.79:0;
  groups.support.position.y=has('tub')?groups.tub.position.y+.38:0;
  const g=groups[id];
  if(!g?.visible){if(id)reset();draw();return}
  reset();
  if(g.position.y>1.6||g.position.x<-3){
   aim.copy(g.position);aim.y+=clothes.includes(id)?-.44:.2;zoom=2.3;angle=g.position.x<-3?1.2:.26
  }
  const time=performance.now(),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function pop(now){
   let p=reduced?1:Math.min(1,(now-time)/450);
   g.scale.setScalar(1-Math.pow(1-p,3)*Math.cos(5*p));draw();if(p<1)frame=requestAnimationFrame(pop)
  }
  frame=requestAnimationFrame(pop)
 }}
};



