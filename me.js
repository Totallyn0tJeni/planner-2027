function makeMe(T,look){
// look = {skin:'#e3b293',hair:'#3b241a',outfit:'#f1ede8',style:'bob|long|bun|pony|curly|short',wear:'tee|knit|dress'}
const me=new T.Group(),body=new T.Group();me.add(body);
const mat=(c,r=.85)=>new T.MeshStandardMaterial({color:c,roughness:r,side:T.DoubleSide});
const add=(g,geo,m,x=0,y=0,z=0,sx=1,sy=1,sz=1)=>{const e=new T.Mesh(geo,m);e.position.set(x,y,z);e.scale.set(sx,sy,sz);e.castShadow=true;g.add(e);return e};
const ball=(g,r,m,x,y,z,a,b,c)=>add(g,new T.SphereGeometry(r,r>.2?32:14,r>.2?22:10),m,x,y,z,a,b,c);
const pill=(g,r,l,m,x,y,z)=>add(g,new T.CapsuleGeometry(r,l,8,20),m,x,y,z);
const tube=(g,a,b,h,m,y)=>add(g,new T.CylinderGeometry(a,b,h,28),m,0,y,0);
const turned=(pts,m,sx=1.08,sz=.72)=>add(body,new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),40),m,0,0,0,sx,1,sz);
const dress=look.wear=='dress',knit=look.wear=='knit',skin=mat(look.skin,.6),hair=mat(look.hair,.5),top=mat(look.outfit),dark='#221c1f';
const low=knit?mat(new T.Color(look.outfit).multiplyScalar(.9)):mat(new T.Color(look.outfit).getHSL({}).l<.12?'#cfc6ba':dark),shoe=mat(dress?dark:'#f4f0ea');
// legs: hip and knee joints
const hips=[],knees=[],shoulders=[],elbows=[],lap=[];let skirt;
for(const s of[-1,1]){const h=new T.Group(),k=new T.Group();h.position.set(s*.115,1.26,0);k.position.y=-.6;h.add(k);body.add(h);hips.push(h);knees.push(k);
 if(dress){pill(h,.088,.42,skin,0,-.28,0);pill(k,.066,.44,skin,0,-.27,0);lap.push(tube(h,.13,.135,.6,top,-.3))}
 else{tube(h,.128,knit?.108:.14,.64,low,-.29);ball(k,knit?.108:.14,low,0,.02,0);tube(k,knit?.1:.14,knit?.082:.172,.6,low,-.29)}
 ball(k,.1,shoe,0,-.655,.06,.72,.55,1.65)}
// torso: one smooth turned shape, no separate chest parts
turned([[0,1.13],[.14,1.13],[.225,1.24],[.232,1.36],[.19,1.54]],dress?top:low);
turned([[0,1.42],[.205,1.42],[.195,1.5],[.165,1.62],[.19,1.78],[.222,1.92],[.225,2.02],[.17,2.12],[.06,2.17],[0,2.17]].map(([r,y])=>[r*(knit?1.17:1),y]),top);
if(dress)skirt=turned([[.17,1.6],[.225,1.4],[.25,1.22],[.29,.95],[.35,.52],[.335,.52],[.2,1.2]],top,1.05,.86);
if(knit)add(body,new T.TorusGeometry(.095,.045,14,32),top,0,2.17,0).rotation.x=Math.PI/2;
tube(body,.058,.07,.22,skin,2.23);
// arms: shoulder and elbow joints, sleeve overlaps the shoulder so no seam shows
for(const s of[-1,1]){const a=new T.Group(),e=new T.Group();a.position.set(s*.262,2.04,0);e.position.y=-.4;a.add(e);body.add(a);shoulders.push(a);elbows.push(e);
 ball(a,dress?.072:.088,dress?skin:top,0,-.01,0);
 if(knit){pill(a,.078,.28,top,0,-.2,0);pill(e,.068,.24,top,0,-.16,0)}
 else{pill(a,.054,.3,skin,0,-.2,0);if(!dress)tube(a,.086,.09,.24,top,-.12);ball(e,.053,skin,0,0,0);pill(e,.047,.27,skin,0,-.18,0)}
 ball(e,.055,skin,0,-.4,0,.85,1.25,.6)}
// head: oval, small round nose, relaxed brows, soft smile
const head=new T.Group();head.position.y=2.3;body.add(head);
ball(head,.232,skin,0,.2,0,.9,1.14,.98);ball(head,.1,skin,0,.045,.055,1,.8,1);ball(head,.026,skin,0,.165,.226,.75,1,.7);
for(const s of[-1,1])ball(head,.045,skin,s*.208,.17,-.01,.5,1.1,.8);
const ink=mat('#1d1416',.35),lip=mat('#a2404c',.6),eyes=[-1,1].map(s=>{const b=pill(head,.0075,.045,hair,s*.084,.279,.203);b.rotation.z=Math.PI/2-s*.03;return ball(head,.026,ink,s*.082,.215,.203,1.05,1.25,.5)});
const mouth=add(head,new T.TorusGeometry(.036,.0085,10,24,Math.PI),lip,0,.095,.208,1,.6,1);mouth.rotation.z=Math.PI;
// hair: cap tilted back from the forehead, a side parting that hugs the head, then the style
const H=new T.Group();H.position.y=.205;H.scale.set(.385,.44,.41);head.add(H);
const cup=add(H,new T.SphereGeometry(.6,48,28,0,Math.PI*2,0,1.6),hair,0,.02,-.03,1.09,1.07,1.08);cup.rotation.x=-.5;
for(const[x,y,z,w,a]of[[-.2,.36,.36,1.25,.5],[.33,.33,.3,.95,-.75],[.06,.4,.37,.7,0]])ball(H,.32,hair,x,y,z,w,.62,.8).rotation.z=a;
const st=look.style;
if(st=='bob'){ball(H,.57,hair,0,-.08,-.18,1.1,1.02,.86);for(const s of[-1,1])ball(H,.24,hair,s*.53,-.24,-.02,.5,1.75,1.15)}
if(st=='long'){pill(H,.4,1.05,hair,0,-.62,-.3).scale.set(1.25,1,.55);for(const s of[-1,1])pill(H,.12,1.15,hair,s*.53,-.62,.03).rotation.z=s*.05}
if(st=='bun'){ball(H,.5,hair,0,.02,-.2,1.08,.98,.75);ball(H,.25,hair,0,.6,-.5)}
if(st=='pony'){ball(H,.5,hair,0,.05,-.2,1.08,.92,.74);pill(H,.15,.85,hair,0,-.32,-.82).rotation.x=.28;ball(H,.1,ink,0,.2,-.7)}
if(st=='curly')for(let i=0;i<46;i++){const a=i*2.399,y=1-i/46*1.45,q=Math.sqrt(Math.max(0,1-y*y)),x=Math.cos(a)*q*.62,z=Math.sin(a)*q*.62-.12;if(z<.3||y>.62)ball(H,.17,hair,x*1.08,y*.6+.08,z)}
// play(pose, seconds, mood 0..100): call every frame
const play=(pose,t,mood=70)=>{const[L,R]=shoulders,[l,r]=elbows,s=Math.sin;[body,head,...hips,...knees,...shoulders,...elbows].forEach(g=>g.rotation.set(0,0,0));body.position.set(0,0,0);
 L.rotation.z=-.1;R.rotation.z=.1;l.rotation.x=r.rotation.x=-.2;head.rotation.y=s(t*.6)*.15;
 if(pose=='stand'){hips[1].rotation.z=.07;knees[1].rotation.x=.1;body.position.y=s(t*1.7)*.005;if(mood<45)head.rotation.x=.28}
 if(pose=='walk'){const w=s(t*7.4),c=Math.cos(t*7.4);hips[0].rotation.x=-w*.5;hips[1].rotation.x=w*.5;knees[0].rotation.x=Math.max(0,c)*.75;knees[1].rotation.x=Math.max(0,-c)*.75;L.rotation.x=w*.42;R.rotation.x=-w*.42;l.rotation.x=r.rotation.x=-.35;body.position.y=Math.abs(c)*.03-.02;head.rotation.y=0}
 if(pose=='eat'||pose=='drink'){const k=Math.max(0,s(t*2.2));R.rotation.x=-.35-k*.35;r.rotation.x=-1.45-k*.75}
 if(pose=='talk'){R.rotation.set(-.5,0,.42);r.rotation.set(-2.45,0,-.25);head.rotation.z=.08;L.rotation.x=-.25;l.rotation.x=-1.2+s(t*3.4)*.35}
 if(pose=='wash'){R.rotation.set(-2.5,0,.25);L.rotation.set(-2.5,0,-.25);l.rotation.x=r.rotation.x=-1.1+s(t*5)*.12;head.rotation.x=-.12}
 if(pose=='stretch'){const k=.5+s(t*1.6)*.5;L.rotation.z=-2.75;R.rotation.z=2.75;l.rotation.set(0,0,-.35*k);r.rotation.set(0,0,.35*k);body.rotation.z=s(t*.9)*.12}
 if(pose=='sweep'){R.rotation.x=-.75+s(t*3)*.22;L.rotation.x=-.55;l.rotation.x=-.9;body.rotation.y=s(t*1.5)*.3;head.rotation.x=.2}
 if(dress){skirt.visible=pose!='sit';lap.forEach(m=>m.visible=pose=='sit')}
 if(pose=='sit'){body.position.y=-.62;hips.forEach(h=>h.rotation.x=-1.45);knees.forEach(k=>k.rotation.x=1.45);L.rotation.x=R.rotation.x=-.5;l.rotation.set(-1.1,0,.35);r.rotation.set(-1.1,0,-.35)}
 if(pose=='lie'){body.rotation.x=-Math.PI/2;head.rotation.y=.2;l.rotation.set(-.4,0,.6);r.rotation.set(-.4,0,-.6)}
 const shut=pose=='lie'||t%4.6<.13;eyes.forEach(e=>e.scale.y=shut?.12:1.25);
 mouth.rotation.z=mood<45?0:Math.PI;mouth.position.y=mood<45?.075:.095;mouth.scale.y=mood>78?.85:mood>58?.6:.3};
play('stand',1);return{me,play,joints:{hips,knees,shoulders,elbows},hand:elbows[1]}}
