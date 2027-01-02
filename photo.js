// Optional: a photo for a line. It is made small here, which also drops where and when it was taken,
// then it stands in a wooden frame where that line is.
const Photo=(()=>{
const mine=new Map,BIG=800,CAP=130000;
const canvas=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
const jpg=(c,q)=>new Promise((r,j)=>c.toBlob(b=>b?r(b):j(Error('photo')),'image/jpeg',q));
async function read(blob){const i=new Image,u=URL.createObjectURL(blob);i.src=u;try{await i.decode()}catch(e){URL.revokeObjectURL(u);throw e}return{i,u,w:i.naturalWidth,h:i.naturalHeight}}
// the square copy the world paints with, and the half width and height of its frame
function hang(i,w,h){const t=canvas(512,512),x=t.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(i,0,0,512,512);const a=Math.max(.5,Math.min(2,w/h));return{t,half:a>1?[.50,.50/a]:[.45*a+.0,.45]}}
async function open(bytes){const b=new Blob([bytes],{type:'image/jpeg'}),{i,u,w,h}=await read(b);return{bytes,url:u,...hang(i,w,h)}}
async function add(file){const{i,u,w,h}=await read(file);if(!w||!h)throw Error('photo');
 // very long or tall photos are trimmed to fit a frame
 let sw=w,sh=h;if(w/h>2)sw=h*2;if(h/w>2)sh=w*2;let k=Math.min(1,BIG/Math.max(sw,sh)),b;for(let q=.8;;){const c=canvas(Math.round(sw*k),Math.round(sh*k)),x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.imageSmoothingQuality='high';x.drawImage(i,(w-sw)/2,(h-sh)/2,sw,sh,0,0,c.width,c.height);b=await jpg(c,q);if(b.size<=CAP||k<.2)break;if(q>.5)q-=.12;else k*=.85}
 URL.revokeObjectURL(u);return open(new Uint8Array(await b.arrayBuffer()))}
return{mine,add,open}})();
