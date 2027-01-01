// A raked sand garden seen from above, with a pebble in it. Your letter is pressed into the sand, ring by ring.
const Garden=(()=>{
const FS=`#version 300 es
precision highp float;out vec4 O;uniform vec2 res,ctr;uniform float rn,hd,unit,zoom,T,lift,open_,flat_,narrow;uniform vec4 shp;uniform vec3 L,sand,cA,cB,cC,cD,off;uniform sampler2D tx,tr;uniform float fade;
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<6;i++){s+=a*n(p);a*=.5;p=mat2(1.6,1.2,-1.2,1.6)*p;}return s;}
const float B=.40,P=.095;
float shape(vec2 p){float a=atan(p.y,p.x);return 1.+shp.y*cos(2.*a+shp.x)+shp.w*cos(3.*a+shp.z);}
float top(vec2 p){float r=length(p)/(B*shape(p));return r<1.?.215*pow(1.-pow(r,2.5),.52):0.;}
float ridge(float x){x=abs(fract(x)-.5)*2.;return smoothstep(.55,1.,x);}
float bed(vec2 p,vec2 s){float d=length(p)/shape(p)-B-.035;float k=d/P,inR=smoothstep(rn+.05,rn-.05,k);float ht=0.;
 ht+=inR*step(0.,k)*ridge(k)*.0105;float wob=.012*sin(p.x*2.3+off.x);ht+=(1.-inR)*ridge((p.y+wob)/(P*.62))*.0075*flat_*smoothstep(rn-.05,rn+.15,k)*(narrow>.5?(smoothstep(.50,.60,s.y)*smoothstep(hd,hd-.03,s.y)):smoothstep(.52,.68,s.x));ht+=smoothstep(.08,0.,abs(k-6.0))*.006*0.;
 vec2 u=p/2.6+.5;if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.)ht-=textureLod(tx,u,1.6).r*.016*open_;
 ht-=texture(tr,s).r*.018;ht+=(n(p*190.)-.5)*.00055+(fb(p*5.)-.5)*.004;return ht;}
void main(){vec2 f=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y);vec2 p=(f-ctr)/unit/zoom;vec2 s=gl_FragCoord.xy/res;
 float fl=narrow>.5?1.:smoothstep(.40,.56,s.x);float e=1.6/unit/zoom+.0012;
 vec3 l=normalize(L);float H=bed(p,s);vec3 N=normalize(vec3(-(bed(p+vec2(e,0),s)-H)/e,-(bed(p+vec2(0,e),s)-H)/e,1.));
 float sh=1.;{float tn=l.z/length(l.xy);vec2 d=normalize(l.xy);for(int i=1;i<22;i++){float q=float(i)*.034;float z=top(p+d*q)+(top(p+d*q)>0.?lift:0.);float a=q*tn;if(z>0.)sh=min(sh,1.-smoothstep(-.025,.03,z-a)*(1.-smoothstep(0.,.05,lift-a)));}}
 float df=max(0.,dot(N,l))/l.z;vec3 c=sand*(.34*(.8+.2*N.z)+.66*mix(1.,df,.92)*mix(.16,1.,sh));c*=mix(vec3(.80,.86,1.06),vec3(1.),clamp(df*sh,0.,1.));
 vec2 u=p/2.6+.5;float cut=(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.)?texture(tx,u).r:0.;c*=1.-.60*cut*open_;c*=.975+.05*h(floor(f*.75));float ct=length(p)/(B*shape(p));c*=mix(.45+.3*clamp(lift*6.,0.,1.),1.,smoothstep(1.,1.16,ct));
 // the pebble
 vec2 pp=p/(1.+lift*.45);float r=length(pp)/(B*shape(pp));if(r<1.){float g=.004;float z=top(pp);vec3 M=normalize(vec3(-(top(pp+vec2(g,0))-z)/g,-(top(pp+vec2(0,g))-z)/g,1.));vec2 w=pp*3.+off.xy;float a=fb(w+1.8*fb(w*1.1+off.z)),b=fb(w*2.1+2.4*a);
  vec3 k=mix(cA,cB,smoothstep(.34,.62,a));k=mix(k,mix(cC,cA,.35),smoothstep(.50,.78,b)*.7);float q0=off.y,bd=dot(pp,vec2(cos(q0),sin(q0)))+.13*(a-.5)+.03*sin(pp.y*9.+q0);k*=.80+.34*smoothstep(-.2,.2,sin(bd*46.+a*7.))*.6;float v=abs(bd-.06);k=mix(k,cD*.95,smoothstep(.040,.026,v+.022*fb(pp*22.)));k=mix(k,cD*.9,smoothstep(.0075,.002,abs(bd+.085+.02*b))*.8);k*=.72+.55*fb(pp*58.);k=mix(k,cD,step(.955,h(floor(pp*170.)))*.20);
  M=normalize(M+.05*vec3(n(pp*70.)-.5,n(pp*70.+9.)-.5,0.));float di=max(0.,dot(M,l));vec3 hv=normalize(l+vec3(0,0,1));float sp=pow(max(0.,dot(M,hv)),70.);float rim=pow(1.-M.z,2.5);
  vec3 q=k*(.20+1.25*di)+sand*rim*.28+vec3(1.,.97,.92)*(sp*.42+pow(max(0.,dot(M,hv)),9.)*.09);c=mix(c,q,smoothstep(1.,.985,r));}
 O=vec4(pow(clamp(c,0.,1.),vec3(.4545)),1.)*fade;}`;
const cv=document.getElementById('g'),gl=cv.getContext('webgl2',{alpha:true,antialias:false,premultipliedAlpha:true});if(!gl)return null;
const mk=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},P=gl.createProgram(),F=mk(gl.FRAGMENT_SHADER,FS);gl.attachShader(P,mk(gl.VERTEX_SHADER,'#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}'));gl.attachShader(P,F);gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS)){console.error(gl.getShaderInfoLog(F));return null}gl.useProgram(P);
const U={},u=n=>U[n]??=gl.getUniformLocation(P,n),tex=i=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,i?gl.LINEAR:gl.LINEAR_MIPMAP_LINEAR);return t};
tex(0);tex(1);const Z=2048,a=document.createElement('canvas'),b=document.createElement('canvas');a.width=a.height=Z;b.width=480;b.height=300;const A=a.getContext('2d'),K=b.getContext('2d',{willReadFrequently:true});
const up=(i,c)=>{gl.activeTexture(gl.TEXTURE0+i);gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,gl.RED,gl.UNSIGNED_BYTE,c);if(!i)gl.generateMipmap(gl.TEXTURE_2D)};
let W,S={zoom:1,lift:0,fade:1,rn:5},want=.5,tw=0,open=1,light=[-.62,-.55,.42],lt=[...light],wake=0,trail=0,last=null,ctr=[0,0],un=1;
const shape=t=>1+W.shape[1]*Math.cos(2*t+W.shape[0])+W.shape[3]*Math.cos(3*t+W.shape[2]);
// press the letter into the rings, letter by letter, following the edge of the stone
function press(text){A.fillStyle='#000';A.fillRect(0,0,Z,Z);const k=Z/2.6,fs=.071*k;A.font=`650 ${fs}px Hand, sans-serif`;A.fillStyle='#fff';A.textAlign='center';A.textBaseline='middle';let t=-2.62,ring=0,start=t;for(const ch of text.replace(/\s+/g,' ')){const w=A.measureText(ch).width/k+.0035;const d=.4+.035+(ring+.5)*.095,R=d*shape(t),adv=w/R;t+=adv/2;if(ring>=S.rn)break;const rr=d*shape(t),e=.01,x=rr*Math.cos(t),y=rr*Math.sin(t),r2=d*shape(t+e);A.save();A.translate(Z/2+x*k,Z/2+y*k);A.rotate(Math.atan2(r2*Math.sin(t+e)-y,r2*Math.cos(t+e)-x));A.fillText(ch,0,0);A.restore();t+=adv/2;if(t-start>6.283-.10){ring++;t=start}}up(0,a);wake=60}
function look(w){W=w;wake=60}
function size(){const d=Math.min(2,devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight;cv.width=Math.round(w*d);cv.height=Math.round(h*d);const nar=w<=820;S.nar=nar;const gift=document.body.dataset.view==='gift';if(nar){S.rn=4;un=Math.min(w*.42,h*(gift?.27:.160));ctr=[w*.5,gift?h*.37:Math.max(h*.305,104+un*.97)]}else{S.rn=5;un=Math.min(h*.36,w*.19);ctr=[w*.765,h*.5]}S.d=d;wake=60}
function over(x,y){if(!W)return false;const p=[(x-ctr[0])/un,(y-ctr[1])/un];return Math.hypot(...p)<.42*shape(Math.atan2(p[1],p[0]))}
function rake(x,y){const X=x/cv.clientWidth*b.width,Y=b.height-y/cv.clientHeight*b.height;K.strokeStyle='rgba(255,255,255,.55)';K.lineCap='round';if(last){for(const o of[-4,0,4]){K.lineWidth=1.8;K.beginPath();const dx=X-last[0],dy=Y-last[1],q=Math.hypot(dx,dy)||1;K.moveTo(last[0]-dy/q*o,last[1]+dx/q*o);K.lineTo(X-dy/q*o,Y+dx/q*o);K.stroke()}}last=[X,Y];trail=420;wake=60}
function frame(now){if(!W)return;for(let i=0;i<3;i++){const d=lt[i]-light[i];light[i]+=d*.07;if(Math.abs(d)>.002)wake=Math.max(wake,2)}const dl=want-S.lift;S.lift+=dl*.12;if(Math.abs(dl)>.0006)wake=Math.max(wake,2);if(trail>0){trail--;if(trail%6===0){K.fillStyle='rgba(0,0,0,.045)';K.fillRect(0,0,b.width,b.height);up(1,b)}else if(last)up(1,b);wake=Math.max(wake,2);if(!trail){K.fillStyle='#000';K.fillRect(0,0,b.width,b.height);up(1,b)}}
 if(wake--<=0)return;gl.viewport(0,0,cv.width,cv.height);const f=(n,v)=>gl.uniform1f(u(n),v),v=(n,x)=>gl.uniform3f(u(n),...x);gl.uniform2f(u('res'),cv.width,cv.height);gl.uniform2f(u('ctr'),ctr[0]*S.d,ctr[1]*S.d);f('unit',un*S.d);f('rn',S.rn);f('hd',1-96/Math.max(300,cv.clientHeight));f('zoom',S.zoom);f('lift',S.lift);f('open_',1);f('flat_',1);f('narrow',S.nar?1:0);f('fade',S.fade);gl.uniform4f(u('shp'),...W.shape);v('L',light);const t=W.tone,s=hsl(t[0],Math.max(.11,Math.min(.26,t[1]*.45)),.80);v('sand',s);v('cA',W.cLow);v('cB',W.cHigh);v('cC',W.sea>0?W.cShal:W.cRock);v('cD',W.cSnow);v('off',W.off);gl.uniform1i(u('tx'),0);gl.uniform1i(u('tr'),1);gl.drawArrays(gl.TRIANGLES,0,3)}
K.fillStyle='#000';K.fillRect(0,0,b.width,b.height);up(1,b);
// the same garden, drawn once as a picture: this is the card people send
function snap(w,h,text){const k={...S},c=ctr,q=un,L0=[...light];press(text);cv.width=w;cv.height=h;ctr=[w*.755,h*.5];un=h*.415;Object.assign(S,{d:1,nar:false,rn:5,zoom:1,lift:0,fade:1});light=[-.62,-.55,.42];wake=2;want=0;const o=document.createElement('canvas');o.width=w;o.height=h;frame();o.getContext('2d').drawImage(cv,0,0);Object.assign(S,k);ctr=c;un=q;light=L0;size();return o}
return{look,press,size,over,rake,frame,snap,S,lift:x=>{want=x;wake=60},light:(x,y)=>{lt=[-.62+x*.34,-.55+y*.3,.42]},end:()=>{last=null},poke:()=>wake=60,get ctr(){return ctr}}})();
