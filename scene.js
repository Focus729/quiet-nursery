import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
window.createNursery=(canvas,choose,checklist)=>{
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
 const sets={},zones=new Map(checklist.map(([id,zone])=>[id,zone]));
 for(const zone of new Set(zones.values())){sets[zone]=new T.Group();scene.add(sets[zone])}
 let root=sets.sleep,current='sleep';
 function item(id,x,y,z,angle=0){
  root=groups[id]=new T.Group();root.name=id;root.position.set(x,y,z);root.rotation.y=angle;sets[zones.get(id)].add(root);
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
 for(let y of [1.8,2.49]){
  box(oak,2.02,y,-2.67,3.68,.085,.55);
  for(let x of [.44,3.58])box(wood,x,y-.12,-2.81,.08,.19,.26)
 }
 for(let y of [2.79]){
  rod(wood,-3.55,y,-.68,-3.55,y,2.7,.045);
  for(let z of [-.68,2.7])rod(wood,-3.98,y,z,-3.55,y,z,.05)
 }
 // A little sun above the changing table
 ball(gold,1.97,3.61,-2.83,.438,.438,.097);
 for(let i=0;i<12;i++){
  const a=i*pi/6;
  rod(gold,1.97+.576*Math.cos(a),3.61+.576*Math.sin(a),-2.84,1.97+.748*Math.cos(a),3.61+.748*Math.sin(a),-2.84,.045)
 }
 for(let side of both)ball(dark,1.97+.15*side,3.65,-2.73,.038);
 hoop(dark,1.97,3.55,-2.723,.118,.015,pi).rotation.z=pi;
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
  if(id==='pump'){
   cyl(white,0,.118,0,.121,.236);cyl(sage,0,.254,0,.115,.056);
   rod(sage,0,.27,0,0,.406,0,.043);
   cyl(ivory,-.078,.386,0,.106,.133,.3).rotation.z=1.16;
   rod(rose,0,.42,0,.124,.391,0,.03);rod(rose,.124,.391,0,.166,.233,0,.026)
  }else if(id==='aspirator'){
   ball(sage,0,.16,0,.149,.154,.144);cyl(white,0,.332,0,.037,.164,2.2);
   cyl(sage,0,.422,0,.035,.04)
  }else if(id==='cream'){
   cyl(ivory,0,.243,0,.146,.35,.64);cyl(blue,0,.041,0,.091,.082);
   box(blue,0,.231,.124,.147,.068,.018);box(blue,0,.231,.124,.068,.147,.018)
  }else if(id==='bottle'){
   cyl(white,0,.153,0,.119,.306);cyl(gold,0,.324,0,.125,.061);
   ball(ivory,0,.38,0,.084,.052,.082);ball(ivory,0,.432,0,.035,.061,.035);
   for(let j=0;j<4;j++)box(blue,.015,.081+j*.049,.118,j%2?.075:.044,.012,.014)
  }else if(id==='muff'){
   box(rose,0,.124,0,.46,.232,.27,.11);
   for(let side of both)cyl(ivory,side*.212,.122,0,.139,.086).rotation.z=pi/2
  }else if(id==='washset'){
   cyl(i%2?white:blue,0,.17,0,.129,.34);
   cyl(c,0,.367,0,.11,.078);ball(ivory,0,.42,0,.058,.096,.058);

  }else if(['outdoorhat','bonnet','indoorhat'].includes(id)){
   ball(c,0,.103,0,.156,.17,.159);cyl(white,0,.067,0,.167,.11);ball(white,0,.282,0,.061)
  }else if(id==='brush'){
   rod(sage,0,0,0,0,.507,0,.031);
   for(let j=0;j<6;j++)cyl(white,0,.278+.039*j,0,.091,.026)
  }else if(id==='temp'||id==='thermo'){
   box(id==='temp'?white:blue,0,.259,0,.136,.47,.087,.042);
   box(leaf,0,.32,.045,.086,.119,.012);ball(rose,0,.175,.054,.03)

  }else if(id==='bra'||id==='undies'){
   for(let s of both){
    if(id==='bra'){ball(rose,s*.09,.114,0,.098,.09,.13);hoop(rose,s*.09,.21,0,.071,.016)}
    else box(lilac,s*.059,.109,0,.159,.18,.22).rotation.z=-s*.32
   }
   box(ivory,0,id==='bra'?.041:.195,0,.37,.056,.235)
  }else if(id==='cotton'){
   cyl(white,0,.19,0,.133,.38);cyl(blue,0,.41,0,.147,.06);
   for(let j=0;j<6;j++)hoop(ivory,0,.04+.05*j,0,.134,.009).rotation.x=pi/2
  }else if(id==='scissors'){
   for(let s of both){hoop(rose,s*.074,.094,0,.06,.02);rod(blue,s*.071,.15,0,-s*.056,.475,0)}
  }else if(id==='soother'||id==='wheels'){
   hoop(c,0,.162,0,.112,.046);if(id==='soother')ball(gold,0,.22,.07,.087)
  }else if(id==='scoop'){
   cyl(c,0,.094,0,.139,.18);rod(c,0,.106,0,.127,.42,0,.033)
  }else if(id==='mittens'){
   for(let side of both){
    ball(rose,side*.08,.136,0,.069,.11,.08);ball(rose,side*.14,.12,.02,.038,.06,.044);
    cyl(ivory,side*.08,.033,0,.07,.064)
   }
  }else if(id==='socks'){
   for(let side of both){
    box(sage,side*.085,.162,0,.128,.313,.134,.05);
    box(sage,side*.085,.063,.071,.128,.112,.227,.055);
    box(ivory,side*.085,.29,0,.145,.063,.152)
   }
  }else if(id==='booties'){
   for(let s of both){box(c,s*.08,.14,0,.132,.276,.165,.06);ball(ivory,s*.08,.072,.089,.073)}
  }else if(i>=10&&i<20){
   for(let j=0;j<3;j++)box(j===1?ivory:c,0,.058+.105*j,0,.332,.111,.397,.05)
  }else{
   box(c,0,.236,0,.303,.466,.29,.05);box(white,0,.23,.144,.26,.19,.018);ball(gold,0,.233,.158,.062,.062,.015)
  }
 });
 // Separate sets share geometry and materials. Positions use each prop's local origin.
 function place(id,x,y,z,size=1,angle=0){
  const g=groups[id];g.position.set(x,y,z);g.rotation.y=angle;g.userData.size=size
 }
 function setRoom(key){root=sets[key]}
 function plant(x,y,z){
  cyl(0xc56e51,x,y+.23,z,.255,.46,.74);cyl(ivory,x,y+.42,z,.268,.065);
  for(let i=0;i<7;i++){
   let a=i*2.4;
   ball(i%2?leaf:sage,x+.15*Math.sin(a),y+.65+.05*i,z+.15*Math.cos(a),.106,.33,.13).rotation.set(.64*Math.cos(a),0,-.64*Math.sin(a))
  }
 }
 function walls(wall,base){
  box(base,0,-.19,0,8.35,.35,6.35,.13);
  box(wall,0,2.32,-3.09,8.27,4.7,.2);
  box(wall,-4.08,2.32,0,.2,4.7,6.2);
  for(let y of [.12,4.69]){
   box(ivory,0,y,-2.97,8.3,.14,.24);
   box(ivory,-3.97,y,0,.24,.14,6.23)
  }
 }
 function drawer(x,y,z,w,h,color){
  box(color,x,y,z,w,h,.14,.06);
  ball(wood,x,y,z+.13,.097)
 }
 // Entryway: panel door, pegged rail, shoe bench, runner and mirror.
 setRoom('travel');
 walls(0xf1d6b3,wood);
 for(let i=0;i<14;i++)box(i%2?0xeec092:0xe9b789,0,-.035,(i-6.5)*.43,8,.09,.43,.018);
 box(ivory,-2.23,2.03,-2.86,2.79,4.15,.22);
 box(leaf,-2.23,1.97,-2.71,2.49,3.98,.16);
 for(let y of [1,2.87])for(let x of [-2.79,-1.67]){
  box(sage,x,y,-2.61,.98,1.53,.1);
  box(leaf,x,y,-2.55,.83,1.39,.068)
 }
 ball(gold,-1.29,1.94,-2.44,.125);
 box(oak,-2.24,2.91,-2.45,.78,.28,.09);
 for(let x of [-2.43,-2.24,-2.05])ball(ivory,x,2.91,-2.395,.05);
 box(0xc47a52,-2.19,.049,-1.94,2.7,.075,1.16);
 for(let j=0;j<9;j++)box(0xe5a46f,-3.36+j*.29,.09,-1.94,.1,.014,1.1);

 box(0xe98e6a,0,.073,.91,4.9,.05,2.32);
 for(let s of both)for(let i=0;i<12;i++)rod(ivory,s*2.45,.09,-.15+i*.19,s*2.67,.09,-.15+i*.19,.027);
 for(let i=-3;i<=3;i++)box(ivory,i*.62,.108,.91,.39,.025,.39).rotation.y=pi/4;
 box(wood,1.62,3.11,-2.78,4.39,.28,.14);
 for(let i=0;i<5;i++){rod(wood,-.08+i*.85,3.12,-2.78,-.08+i*.85,3.15,-2.38,.05);ball(oak,-.08+i*.85,3.15,-2.38,.088)}
 for(let y of [1.01,3.5])box(oak,1.62,y,-2.45,4.4,.15,y<2?1.04:.75);
 for(let x of [-.38,1.67,3.62])box(wood,x,.52,-2.45,.12,1.03,1);
 box(sage,1.61,1.18,-2.46,4.15,.19,.91,.085);
 plant(3.35,3.58,-2.47);
 hoop(oak,-3.79,2.8,.23,1.14,.11).rotation.y=pi/2;
 cyl(0xb9dada,-3.8,2.8,.23,1.11,.07).rotation.z=pi/2;
 for(let z of [.2,.52])rod(white,-3.74,2.39,z-.43,-3.74,3.25,z+.15,.042);
 place('pram',-1.71,0,1.06,1.38,-.72);place('seat',2.31,0,1,1.59,-.34);
 place('envelope',.76,3.18,-2.36,1.85);place('carrier',2.45,3.18,-2.36,1.78);
 place('outdoorhat',.14,3.59,-2.4,2.35);place('muff',1.25,3.59,-2.4,1.82);
 place('liner',2.31,3.59,-2.4,1.78);place('wheels',.68,.04,-2.25,2.28);
 place('rain',2.19,.05,-2.25,1.72);place('net',3.04,.05,-2.25,1.72);
 // Nursery: spare linens and a sleeping bag.
 place('sleepbag',-3.54,2.79,.65,1.17,pi/2);
 place('blanket',-3.37,0,.39,1.33);
 ['sheet','oilcloth','protector','beddingset'].forEach((id,i)=>place(id,.77+i%2*1.72,1.86+Math.floor(i/2)*.69,-2.61,1.36));
 place('playpen',2.37,0,1.29,1.22);place('bouncer',-1.53,0,1.55,1.4,-.23);
 // Freestanding wardrobe, open doors, drawers and a rail.
 setRoom('clothing');
 box(wood,0,2.97,-.91,7.77,5.48,.24);
 box(0xf4d8ad,0,2.97,-.75,7.41,5.24,.15);
 for(let s of both){
  for(let z of [-.66,.63])cyl(wood,s*3.49,.21,z,.15,.42);
  box(oak,s*3.78,3,0,.2,5.49,1.9);
  box(oak,s*4.29,3,1.82,1.99,5.45,.16).rotation.y=-s*1.09;
  box(0x9abb9d,s*4.21,3,1.87,1.77,5.13,.16).rotation.y=-s*1.09;
  ball(wood,s*4.46,2.8,2.58,.116)
 }
 for(let y of [.37,1.24,5.72])box(oak,0,y,0,7.89,.2,2,.07);
 box(wood,0,5.88,0,8.06,.16,2.12,.071);
 for(let j=-1;j<=1;j++)drawer(j*2.48,.81,.9,2.41,.7,ivory);
 box(oak,1.44,3.48,0,.14,4.28,1.73);
 for(let y of [2.4,3.48,4.56])box(oak,2.6,y,0,2.23,.116,1.7);
 rod(wood,-3.75,5.22,.16,1.42,5.22,.16,.061);
 for(let i=0;i<5;i++)place(clothes[i],-3.2+i*1.01,5.22,.16,1.58,-.2);
 place('swaddle',-2.69,2.91,.16,1.59);
 rod(wood,-3.69,2.91,.16,-1.75,2.91,.16,.054);
 ['cloth','flannel','indoorhat','bonnet'].forEach((id,i)=>{
  place(id,2.61,1.35+i*1.077,.29,2.48)
 });
 place('mittens',-.96,1.35,.29,2.18);place('booties',.74,1.35,.29,2.3);
 place('socks',-.1,1.35,.29,2.22);
 // Bathroom: porcelain tiles, vanity, rain shower and duck.
 setRoom('bath');
 walls(0xa6cdd1,0x68a1ac);
 for(let i=0;i<10;i++)for(let j=0;j<8;j++)box((i+j)%2?0xf9f3dc:0xc2dddd,(i-4.5)*.8,-.04,(j-3.5)*.75,.797,.1,.747,.023);
 for(let j=0;j<6;j++){
  for(let i=0;i<10;i++)box(j>2?0xd4eaea:0x92c5c6,(i-4.5)*.8,.4+j*.775,-2.957,.795,.77,.081,.02);
  for(let i=0;i<8;i++)box(j>2?0xd4eaea:0x92c5c6,-3.952,.4+j*.775,(i-3.5)*.75,.08,.77,.745,.019)
 }
 box(leaf,2.3,.92,-2.11,2.76,1.65,1.36);
 for(let y of [.59,1.33])drawer(2.3,y,-1.39,2.62,.66,sage);
 box(white,2.3,1.81,-2.11,2.91,.19,1.53,.081);
 ball(white,2.3,1.93,-2.03,.86,.27,.54);ball(blue,2.3,2.11,-2.03,.68,.12,.43);
 hoop(oak,2.26,3.45,-2.73,.98,.08);cyl(blue,2.26,3.45,-2.78,.956,.1).rotation.x=pi/2;
 rod(wood,2.27,1.9,-2.6,2.27,2.48,-2.6,.055);rod(wood,2.27,2.48,-2.6,2.27,2.48,-2.25,.056);
 rod(oak,-3.66,1.61,-1.35,-3.66,4.18,-1.35,.066);rod(oak,-3.66,4.18,-1.35,-2.69,4.18,-1.35,.066);
 cyl(wood,-2.69,4.12,-1.35,.43,.13);
 for(let y of [1.41,2.61])box(ivory,-1.01,y,-2.55,3.45,.118,.63);
 plant(-2.31,2.68,-2.56);
 box(0xf4a684,1.98,.056,1.11,2.16,.101,2.72,.05);
 for(let i=0;i<6;i++)box(ivory,1.98,.11,.08+i*.4,2,.016,.063);
 ball(gold,2.18,.34,1.47,.36,.25,.28);ball(gold,2.37,.63,1.47,.222);
 ball(rose,2.58,.61,1.47,.12,.06,.12);ball(dark,2.46,.7,1.65,.035);
 for(const id of ['stand','tub','support'])place(id,-1.17,0,.71,2.09,-.13);
 ['thermo','scoop','washset','wipe','scissors','pads'].forEach((id,i)=>place(id,-2.17+i%3*1.1+(i>2?.76:0),i<3?1.48:2.68,-2.47,1.9));
 place('towel',-3.46,1.89,1.46,2.56,pi/2);
 box(ivory,-3.54,1.82,1.46,.82,.13,1.51);
 // Bathroom cupboard, porcelain frame with inset pastel back and a mirrored door.
 setRoom('care');
 box(0x67a2a3,0,2.84,-.64,6.92,5.54,.22,.11);
 box(0xd6efe7,0,2.84,-.5,6.6,5.26,.13);
 for(let x of [-3.34,3.34])box(ivory,x,2.84,.07,.18,5.51,1.49);
 for(let i=0;i<=3;i++)box(white,0,.16+1.79*i,.07,6.96,.171,1.53,.076);
 box(white,-4.16,2.84,1.68,2.45,5.53,.16).rotation.y=1;
 box(0x9dccdb,-4.061,2.84,1.743,2.2,5.22,.16).rotation.y=1;
 for(let y of [2.1,2.64])rod(0xe5faff,-4.42,y,2.46,-3.61,y+1.37,1.19,.06);
 for(let y of [1.08,4.68])box(oak,-3.33,y,.91,.33,.49,.18);
 ['diaper','gauze','steril','cotton','bottle','cream','aspirator','pump','brush','temp','soother'].forEach((id,i)=>{
  const row=Math.floor(i/4);
  place(id,(i%4-(row===2?1:1.5))*1.59,.252+1.79*row,.21,2.88)
 });
 // Hospital tote: translucent vinyl, contrast binding, zipper and a luggage tag.
 setRoom('hospital');
 const trim=0xb6604d;
 const vinyl=new T.MeshPhysicalMaterial({color:0xfffdf3,transparent:true,opacity:.19,roughness:.22,depthWrite:false,side:T.DoubleSide});
 const film=box(white,0,1.96,0,7.62,3.75,3.45,.29);
 film.material=vinyl;film.castShadow=false;film.renderOrder=3;
 box(rose,0,.149,0,7.61,.216,3.43,.101);
 for(let s of both){
  for(let j of both)rod(trim,s*3.67,.21,j*1.59,s*3.67,3.69,j*1.59,.072);
  for(let y of [.24,3.69]){
   rod(trim,-3.67,y,s*1.59,3.67,y,s*1.59,.076);
   rod(trim,s*3.67,y,-1.59,s*3.67,y,1.59,.077)
  }
  hoop(trim,0,3.72,s*1.36,1.54,.127,pi);
  for(let j of both){
   box(trim,1.54*j,3.51,s*1.656,.34,.66,.126,.055);
   ball(gold,1.54*j,3.42,s*1.74,.067)
  }
 }
 box(trim,0,3.815,0,7.31,.074,.16);
 for(let i=0;i<48;i++)box(oak,-3.5+i*.149,3.867,0,.044,.036,.095);
 box(gold,3.42,3.9,.24,.18,.072,.53);
 rod(wood,1.65,3.81,1.63,2.24,3.24,1.91);
 box(ivory,2.35,3.06,1.92,.74,.91,.08).rotation.z=.21;
 for(let i=0;i<5;i++)ball(rose,2.35+.15*Math.cos(i*1.257),3.06+.15*Math.sin(i*1.257),1.99,.1,.1,.03);
 ball(gold,2.35,3.06,2,.082);
 for(let i=0;i<3;i++)rod(white,-3.26+i*.26,2.98,1.74,-2.93+i*.26,3.42,1.74,.022);
 place('slides',-2.62,.29,.58,2.61,.2);
 place('bags',-2.56,.29,-.79,1.53,pi/2);
 place('mompads',-.88,.29,-.71,4.35);place('breastpads',.85,.29,-.73,3.72);
 place('bra',-.89,.29,.84,3.25);place('undies',.73,.29,.84,3.43);
 place('gown',2.54,2.99,.21,2.79,-.08);


 const views={
  sleep:[.585,2.1,8,5.25],travel:[.58,2.1,8,5.25],bath:[.6,2.1,8,5.25],
  clothing:[.16,2.94,3.8,4.25],care:[.24,2.83,3.6,4.09],hospital:[.37,2.52,5.4,4.19]
 };
 let angle=.585,zoom=1,aim=new T.Vector3(0,2.1,0),frame;
 function draw(){
  const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
  const half=Math.max(5.65*h/w,views[current][3])/zoom;
  camera.top=half;camera.bottom=-half;camera.right=half*w/h;camera.left=-camera.right;
  camera.position.copy(aim).add(new T.Vector3(Math.sin(angle)*14,views[current][2],Math.cos(angle)*14));
  camera.lookAt(aim);camera.updateProjectionMatrix();renderer.render(scene,camera)
 }
 renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
 new ResizeObserver(()=>{renderer.setSize(canvas.clientWidth,canvas.clientHeight,false);draw()}).observe(canvas);
 const ray=new T.Raycaster();let start;
 canvas.onpointerdown=e=>{start=[e.clientX,e.clientY,angle];canvas.setPointerCapture(e.pointerId)};
 canvas.onpointermove=e=>{if(start&&Math.abs(start[0]-e.clientX)>4){turn(start[2]+(start[0]-e.clientX)*.006);draw()}};
 canvas.onpointercancel=()=>start=null;
 canvas.onpointerup=e=>{
  if(start&&Math.hypot(e.clientX-start[0],e.clientY-start[1])<6){
   let b=canvas.getBoundingClientRect();
   ray.setFromCamera({x:2*(e.clientX-b.left)/b.width-1,y:1-2*(e.clientY-b.top)/b.height},camera);
   const hit=ray.intersectObjects(Object.values(groups).filter(g=>g.visible),true)[0];if(hit)choose(hit.object.parent.name)
  }
  start=null
 };
 function reset(){zoom=1;angle=views[current][0];aim.set(0,views[current][1],0)}
 function turn(delta){
  const front=['care','clothing','hospital'].includes(current);
  angle=T.MathUtils.clamp(delta,front?-.82:.08,front?.82:1.45)
 }
 return {ids:Object.keys(groups),visibleItems:()=>Object.keys(groups).filter(k=>groups[k].visible),control(action){
  if(action==='reset')reset();
  else if(action==='left'||action==='right')turn(angle+(action==='left'?-.24:.24));
  else zoom=T.MathUtils.clamp(zoom+(action==='in'?.25:-.25),1,2.6);
  draw()
 },sync(has,id,zone){
  if(current!==zone){current=zone;reset()}
  for(const [key,set] of Object.entries(sets))set.visible=key===zone;
  cancelAnimationFrame(frame);
  for(const [key,g] of Object.entries(groups)){g.visible=zones.get(key)===zone&&has(key);g.scale.setScalar(g.userData.size||1)}
  groups.mattress.position.y=has('cot')?.405:0;
  groups.mat.position.y=has('dresser')?1.50:0;
  groups.tub.position.y=has('stand')?1.65:0;
  groups.support.position.y=has('tub')?groups.tub.position.y+.79:0;
  const g=groups[id];
  if(!g?.visible){if(id)reset();draw();return}
  reset();
  const time=performance.now(),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function pop(now){
   let p=reduced?1:Math.min(1,(now-time)/450);
   g.scale.setScalar((g.userData.size||1)*(1-Math.pow(1-p,3)*Math.cos(5*p)));draw();if(p<1)frame=requestAnimationFrame(pop)
  }
  frame=requestAnimationFrame(pop)
 }}
};



