// A guy to live in the room. makeMe() is untouched here too: its figure is broadened from outside, then dressed by the same wardrobe.
const BUILD=[['girl','Girl'],['guy','Guy']],
 HAIRS_G=[['fade','Short fade'],['crop','Textured crop'],['sidepart','Side part'],['quiff','Quiff'],['wavy','Soft waves'],['curltop','Curly top'],['afro','Rounded curls'],['locs','Short locs'],['flow','Shoulder length'],['mbun','Tied back'],['buzz','Buzz cut'],['turban','Turban']],
 BEARD=[['plain','None'],['stubble','Stubble'],['tash','Moustache'],['short','Short beard'],['full','Full beard']];
const LOOKS_G=[
 ['Weekend denim',{wear:'tee',outfit:'#fbf7f2',accent:'#94b6f2',print:'plain',detail:'plain',bottom:'#5f82b8',bprint:'denim',shoes:'#ffffff',shoe:'trainers'}],
 ['Sharp navy suit',{wear:'knit',outfit:'#28335e',accent:'#ffffff',print:'plain',detail:'tie',scarfC:'#8a5fb8',bottom:'#28335e',bprint:'pleat',shoes:'#2a1c1c'}],
 ['Festival kurta',{wear:'knit',outfit:'#7a1f4c',accent:'#e8b64c',print:'mirror',detail:'kurta',bottom:'#f6ead6',bprint:'satin',shoes:'#d9a441',scarf:'stole',scarfC:'#e2b25a'}],
 ['Lilac hoodie',{wear:'knit',outfit:'#b9a0ea',accent:'#ffffff',print:'plain',detail:'hoodie',bottom:'#3a3546',bprint:'pleat',shoes:'#ffffff',shoe:'trainers',phones:'neck',phonesC:'#f7f2f6'}],
 ['Oxford and chinos',{wear:'knit',outfit:'#a9c6f0',accent:'#ffffff',print:'plain',detail:'shirt',bottom:'#c2a27c',bprint:'pleat',shoes:'#6b3f2a',eye:'round',metal:'#e2b25a'}],
 ['Open flannel',{wear:'knit',outfit:'#a8434f',accent:'#2c2740',print:'check',detail:'open',bottom:'#38456f',bprint:'denim',shoes:'#8a5a3e',shoe:'boots'}],
 ['Black tie',{wear:'knit',outfit:'#1c1922',accent:'#ffffff',print:'satin',detail:'tie',scarfC:'#1c1922',bottom:'#1c1922',bprint:'satin',shoes:'#141116'}],
 ['Campus varsity',{wear:'knit',outfit:'#6b4a86',accent:'#fff6ea',print:'plain',detail:'varsity',bottom:'#e9dfd0',bprint:'pleat',shoes:'#ffffff',shoe:'trainers',bag:'back',bagC:'#38456f'}],
 ['Polo afternoon',{wear:'tee',outfit:'#7fae96',accent:'#ffffff',print:'rib',detail:'collar',bottom:'#fbf7f2',bprint:'pleat',shoes:'#ffffff',shoe:'trainers'}],
 ['Court ready',{wear:'tee',outfit:'#9dbbf3',accent:'#ffffff',print:'plain',detail:'plain',bottom:'#26345f',bprint:'side',shoes:'#ffffff',shoe:'trainers',phones:'over',phonesC:'#26345f'}],
 ['Harbour stripes',{wear:'knit',outfit:'#faf5ee',accent:'#26345f',print:'stripes',detail:'plain',bottom:'#38456f',bprint:'pleat',shoes:'#ffffff'}],
 ['Fisherman cable',{wear:'knit',outfit:'#f1e6d6',accent:'#d6c4a8',print:'cable',detail:'plain',bottom:'#4a4336',bprint:'pleat',shoes:'#6b3f2a',shoe:'boots'}],
 ['City bomber',{wear:'knit',outfit:'#55624f',accent:'#ffffff',print:'satin',detail:'open',bottom:'#1f1b22',bprint:'denim',shoes:'#ffffff',shoe:'trainers',eye:'sun'}],
 ['Garden linen',{wear:'knit',outfit:'#fdf6ec',accent:'#c9d8f5',print:'rib',detail:'shirt',bottom:'#c9d8f5',bprint:'pleat',shoes:'#c79a6b'}],
 ['Library argyle',{wear:'knit',outfit:'#8fa6cf',accent:'#4a5f94',print:'argyle',detail:'plain',bottom:'#4a4058',bprint:'check',shoes:'#3a2530',eye:'square'}],
 ['Midnight kurta',{wear:'knit',outfit:'#23305c',accent:'#cfc2ff',print:'plain',detail:'kurta',bottom:'#f3ece2',bprint:'pleat',shoes:'#8a5a3e'}],
 ['Coffee run',{wear:'knit',outfit:'#8a5f44',accent:'#e9d3b8',print:'rib',detail:'plain',bottom:'#2c2730',bprint:'denim',shoes:'#3a2530',shoe:'boots',scarf:'soft',scarfC:'#e9d3b8'}],
 ['Plum evening',{wear:'knit',outfit:'#5b2f5f',accent:'#f1e4ea',print:'satin',detail:'blazer',bottom:'#241e2c',bprint:'pleat',shoes:'#1a161c'}],
 ['Snow day',{wear:'knit',outfit:'#26345f',accent:'#ffffff',print:'zigzag',detail:'plain',bottom:'#4a4336',bprint:'pleat',shoes:'#6b3f2a',shoe:'boots',hat:'beanie',hatC:'#b8322f',scarf:'soft',scarfC:'#fff6ea',wrist:'mittens',wristC:'#b8322f'}],
 ['Ball game',{wear:'tee',outfit:'#ffffff',accent:'#b8322f',print:'plain',detail:'plain',bottom:'#38456f',bprint:'denim',shoes:'#ffffff',shoe:'trainers',hat:'cap',hatC:'#b8322f',belt:'belt',beltC:'#7a4a2e',wrist:'watch',wristC:'#1f1820'}],
 ['Ranch road',{wear:'knit',outfit:'#6f93c9',accent:'#ffffff',print:'plain',detail:'shirt',bottom:'#2c2740',bprint:'denim',shoes:'#7a4a2e',shoe:'boots',hat:'cowboy',hatC:'#7a4a2e',belt:'belt',beltC:'#7a4a2e'}],
 ['Bandhani kurta',{wear:'knit',outfit:'#b8322f',accent:'#ffe9b8',print:'bandhani',detail:'kurta',bottom:'#fbf7f2',bprint:'satin',shoes:'#d9a441',scarf:'stole',scarfC:'#26345f'}],
 ['Holiday clouds',{wear:'tee',outfit:'#9dbbf3',accent:'#ffffff',print:'clouds',detail:'collar',bottom:'#fbf7f2',bprint:'pleat',shoes:'#ffffff',shoe:'trainers',hat:'bucket',hatC:'#f6efe6',eye:'sun'}],
 ['Cap and gown',{wear:'knit',outfit:'#ffffff',accent:'#ffffff',print:'plain',detail:'tie',scarfC:'#6b4a86',bottom:'#1f1b22',bprint:'pleat',shoes:'#1a161c',hat:'grad',hatC:'#2c2740',back:'cape',backC:'#2c2740'}]];
LOOKS_G.forEach(x=>x[1]={...EXTRA0,...x[1]});
const isGuy=l=>l?.build=='guy',looksFor=l=>isGuy(l)?LOOKS_G:LOOKS,hairsFor=l=>isGuy(l)?HAIRS_G:HAIRS;
// how much wider the body is at each height, so that chains and scarves still rest on it
const guyX=y=>1.05+.16*Math.exp(-Math.pow((y-1.6)/.15,2))+.13*Math.min(1,Math.max(0,(y-1.72)/.28)),guyZ=y=>1.04+.1*Math.exp(-Math.pow((y-1.6)/.16,2));
// the face as one smooth shape: the head's own oval, eased into a wider jaw
const guyFace=(x,y,z)=>{const h=1/Math.hypot(x/.209,y/.264,z/.227),e=[.166,.118,.142],w=[0,.158/e[1],-.034/e[2]],q=[x/e[0],y/e[1],z/e[2]],A=q[0]**2+q[1]**2+q[2]**2,B=q[1]*w[1]+q[2]*w[2],D=B*B-A*(w[1]**2+w[2]**2-1),j=D<0?0:(-B+Math.sqrt(D))/A,k=.045,m=Math.max(0,k-Math.abs(h-j))/k;return Math.max(h,j)+m*m*k*.25};
function guyFrame(T,fig,l){const body=fig.me.children[0],J=fig.joints,head=body.children.find(g=>g.isGroup&&Math.abs(g.position.y-2.3)<.01);
 for(const m of body.children)if(m.geometry?.type=='LatheGeometry'){const a=m.geometry.attributes.position,pelvis=m.geometry.parameters.points[0].y<1.2;for(let i=0;i<a.count;i++){const y=a.getY(i);a.setX(i,a.getX(i)*(pelvis?.97:guyX(y)));a.setZ(i,a.getZ(i)*(pelvis?1.04:guyZ(y)))}m.geometry.computeVertexNormals()}else if(m.geometry?.type=='CylinderGeometry')m.scale.set(1.24,1,1.24);
 J.shoulders.forEach((s,i)=>{s.position.x=(i?1:-1)*.29;s.children.forEach(c=>{if(!c.isMesh)return;const b=c.geometry.type=='SphereGeometry';c.scale.x*=b?.98:1.08;c.scale.z*=b?1.02:1.1;if(b){c.position.y-=.012;c.scale.y*=.96}})});J.elbows.forEach(s=>s.children.forEach(c=>c.isMesh&&(c.scale.x*=1.09,c.scale.z*=1.1)));
 J.hips.forEach((s,i)=>{s.position.x=(i?1:-1)*.122;s.children.forEach(c=>c.isMesh&&(c.scale.x*=1.05,c.scale.z*=1.08))});
 // the loose trousers of the T-shirt shape get a straight leg
 if(l.wear=='tee'){const slim=(m,a0,b0,a1,b1)=>{const p=m.geometry.attributes.position,h=m.geometry.parameters.height;for(let i=0;i<p.count;i++){const k=.5-p.getY(i)/h,q=(a1+(b1-a1)*k)/(a0+(b0-a0)*k);p.setX(i,p.getX(i)*q);p.setZ(i,p.getZ(i)*q)}m.geometry.computeVertexNormals()};J.hips.forEach(h=>h.children.forEach(c=>c.geometry?.type=='CylinderGeometry'&&slim(c,.128,.14,.13,.117)));J.knees.forEach(k=>k.children.forEach((c,i)=>{if(c.geometry?.type=='CylinderGeometry')slim(c,.14,.172,.115,.096);else if(i==0)c.scale.multiplyScalar(.82)}))}
 // face: a wider jaw, fuller brows, quieter lips
 const f=head.children.filter(c=>c.isMesh),[skull,jaw,nose]=f;{const a=skull.geometry.attributes.position,s=skull.scale;for(let i=0;i<a.count;i++){const x=a.getX(i)*s.x,y=a.getY(i)*s.y,z=a.getZ(i)*s.z,q=Math.hypot(x,y,z),r=guyFace(x/q,y/q,z/q)/q;a.setXYZ(i,x*r,y*r,z*r)}s.set(1,1,1);skull.geometry.computeVertexNormals();jaw.visible=false}nose.scale.multiplyScalar(1.16);for(const m of f){if(m.geometry.type=='CapsuleGeometry'){m.scale.set(1.6,1.15,1.05);m.position.y-=.006;m.position.z-=.004}if(m.geometry.type=='TorusGeometry'){m.material.color.set(l.skin).lerp(new T.Color('#8c3b40'),.5);m.scale.x=1.12}}
 return fig}
