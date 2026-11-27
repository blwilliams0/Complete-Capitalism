const PORTRAIT_FS=`
precision highp float;
uniform vec2 uRes;
uniform vec3 uSkin,uHair,uSuit,uAcc,uBg;
uniform float uHairStyle,uEye,uMask,uHood,uSeed,uJaw,uW,uKind,uImpl,uYaw;
float sdEll(vec3 p,vec3 r){float k0=length(p/r);float k1=length(p/(r*r));return k0*(k0-1.0)/k1;}
float sdCap(vec3 p,vec3 a,vec3 b,float r){vec3 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h)-r;}
float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float smax(float a,float b,float k){return -smin(-a,-b,k);}
float sdBox(vec3 p,vec3 b){vec3 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.);}
vec2 U(vec2 a,vec2 b){return a.x<b.x?a:b;}
vec2 map(vec3 p){
  float c=cos(uYaw),s=sin(uYaw);p.xz=mat2(c,-s,s,c)*p.xz;
  vec3 h=p-vec3(0.,.42,0.);
  float W=uW;
  float cran=sdEll(h-vec3(0.,.05,-.03),vec3(.27*W,.285,.295));
  float jaw=sdEll(h-vec3(0.,-.115,.03),vec3(.205*W*uJaw,.185,.22));
  jaw=smin(jaw,sdEll(h-vec3(0.,-.22,.12),vec3(.07*uJaw,.06,.07)),.06);
  float head=smin(cran,jaw,.12);
  head=smin(head,sdEll(h-vec3(0.,.085,.2),vec3(.19*W,.035,.07)),.04);
  head=smin(head,sdCap(h,vec3(0.,.02,.26),vec3(0.,-.06,.305),.032),.045);
  head=smin(head,sdEll(vec3(abs(h.x)-.255*W,h.y-.0,h.z+.02),vec3(.035,.065,.03)),.02);
  head=smin(head,sdEll(vec3(abs(h.x)-.12*W,h.y+.06,h.z-.17),vec3(.07,.05,.06)),.05);
  vec3 ep=vec3(abs(h.x)-.09*W,h.y-.025,h.z-.22);
  head=smax(head,-(length(ep)-.045),.02);
  vec2 res=vec2(head,1.);
  float lips=sdEll(h-vec3(0.,-.145,.245),vec3(.055,.017,.03));
  res=U(res,vec2(lips,10.));
  if(uEye<.5){
    float band=abs(sdEll(h-vec3(0.,.03,.0),vec3(.285*W,.29,.30)))-.014;
    band=smax(band,abs(h.y-.035)-.048,.01);band=smax(band,-(h.z-.02),.02);
    res=U(res,vec2(band,5.));
  }else{
    float eyes=length(ep-vec3(0.,0.,-.008))-.036;
    res=U(res,vec2(eyes,6.));
  }
  if(uImpl>.5){
    float im=sdCap(h,vec3(-.262*W,.13,.06),vec3(-.25*W,-.03,.13),.011);
    im=min(im,length(h-vec3(-.268*W,.13,.06))-.022);
    res=U(res,vec2(im,7.));
  }
  float brow=sdCap(vec3(abs(h.x),h.y,h.z),vec3(.04*W,.1,.268),vec3(.13*W,.108,.242),.016);
  if(uHood<.5||true)res=U(res,vec2(brow,2.));
  float hs=uHairStyle;
  if(hs>.5&&uHood<.5){
    float shell=sdEll(h-vec3(0.,.075,-.03),vec3(.29*W,.31,.315));
    shell+=.004*sin(atan(h.x,h.z)*38.+h.y*12.)*smoothstep(.0,.2,h.y+.1);
    float cut=h.y-(.03+.5*h.z);
    float hair=smax(shell,-cut,.03);
    if(hs>1.5&&hs<2.5){hair=1e3;hair=min(hair,sdBox(h-vec3(0.,.31,-.03),vec3(.032,.07,.24))-.03);hair=smin(hair,smax(shell-.004,-cut,.03)+.006,.01);}
    if(hs>2.5&&hs<3.5){hair=smin(hair,sdBox(vec3(abs(h.x)-.245*W,h.y+.13,h.z+.07),vec3(.04,.22,.16))-.05,.06);}
    if(hs>3.5&&hs<4.5){hair=smin(hair,sdEll(h-vec3(0.,.29,.12),vec3(.2*W,.095,.17)),.06);}
    if(hs>4.5){hair=smin(hair,length(h-vec3(0.,.3,-.24))-.1,.05);}
    res=U(res,vec2(hair,2.));
  }
  float neck=sdCap(p,vec3(0.,-.05,-.02),vec3(0.,.25,-.01),.105);
  res=U(res,vec2(neck,1.));
  float torso=sdBox(p-vec3(0.,-.48,-.03),vec3(.36,.34,.17))-.12;
  torso=smin(torso,sdCap(p,vec3(-.36,-.17,-.04),vec3(.36,-.17,-.04),.115),.12);
  torso=smin(torso,sdCap(p,vec3(0.,-.06,-.02),vec3(0.,.02,-.02),.14),.06);
  res=U(res,vec2(torso,3.));
  if(uMask>.5){
    float m=abs(sdEll(h-vec3(0.,-.1,.03),vec3(.225*W,.2,.245)))-.016;
    m=smax(m,h.y+.02,.02);m=smax(m,-(h.z+.02),.02);
    res=U(res,vec2(m,8.));
  }
  if(uHood>.5){
    float hd=abs(sdEll(h-vec3(0.,.04,-.05),vec3(.345*W,.385,.37)))-.03;
    hd=smax(hd,h.z-.13-.25*max(0.,-h.y),.05);
    hd=smin(hd,torso+.0,.0);
    res=U(res,vec2(hd,9.));
  }
  return res;
}
vec3 nrm(vec3 p){vec2 e=vec2(.0007,-.0007);return normalize(e.xyy*map(p+e.xyy).x+e.yyx*map(p+e.yyx).x+e.yxy*map(p+e.yxy).x+e.xxx*map(p+e.xxx).x);}
float shadow(vec3 ro,vec3 rd){float r=1.,t=.02;for(int i=0;i<32;i++){float h=map(ro+rd*t).x;r=min(r,10.*h/t);t+=clamp(h,.01,.12);if(r<.002||t>2.5)break;}return clamp(r,0.,1.);}
float ao(vec3 p,vec3 n){float o=0.,s=1.;for(int i=1;i<6;i++){float d=.025*float(i);o+=(d-map(p+n*d).x)*s;s*=.75;}return clamp(1.-2.5*o,0.,1.);}
float h21(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1))+uSeed*13.7)*45758.5);}
vec3 bg(vec2 uv){
  vec3 c=mix(uBg*.6,uBg+uAcc*.18,smoothstep(-.6,.9,uv.y));
  for(int i=0;i<14;i++){float fi=float(i);vec2 cp=vec2(h21(vec2(fi,1.))*2.2-1.1,h21(vec2(fi,2.))*1.6-.7);
    float r=.04+.1*h21(vec2(fi,3.));float d=length(uv-cp);
    vec3 bc=mix(mix(vec3(.31,.82,.77),vec3(.88,.38,.6),step(.5,h21(vec2(fi,4.)))),vec3(.94,.72,.38),step(.78,h21(vec2(fi,5.))));
    c+=bc*.22*smoothstep(r,r*.55,d)*(.4+.6*h21(vec2(fi,6.)));}
  return c;
}
void main(){
  vec2 uv=(gl_FragCoord.xy*2.-uRes)/uRes.y;
  vec3 ro=vec3(0.,.27,2.15),rd=normalize(vec3(uv*.31,-1.));
  float t=1.2;vec2 h=vec2(0.);bool hit=false;
  for(int i=0;i<110;i++){h=map(ro+rd*t);if(h.x<.0006){hit=true;break;}t+=h.x*.9;if(t>3.6)break;}
  vec3 col=bg(uv);
  if(hit){
    vec3 p=ro+rd*t,n=nrm(p);float m=h.y;
    vec3 L1=normalize(vec3(-.55,.55,.75)),L2=normalize(vec3(.75,.35,-.6)),L3=normalize(vec3(.7,-.1,.6));
    float sh=shadow(p+n*.003,L1),oc=ao(p,n);
    float fr=pow(1.-max(dot(n,-rd),0.),4.);
    vec3 base=uSkin;float spec=.18,shine=28.,emis=0.,metal=0.;
    vec3 q=p;float c=cos(uYaw),s=sin(uYaw);q.xz=mat2(c,-s,s,c)*q.xz;
    if(m<1.5){base=uSkin;}
    else if(m<2.5){base=uHair;spec=.35;shine=60.;}
    else if(m<3.5){
      base=uSuit;spec=.22;shine=14.;
      float v=q.y+.02;float w=.13*(1.+v/.3);
      float lap=abs(abs(q.x)-w);if(uKind<.5&&q.z>.05&&lap<.05&&v<.0&&abs(q.x)>w){base=uSuit*1.6;spec=.3;}
      if(uKind<.5&&q.z>.05&&abs(q.x)<w&&v<0.){base=vec3(.92,.91,.88);if(abs(q.x)<.028&&v<-.035){base=uAcc*.9;spec=.4;}}
      if(uKind<.5&&q.z>.05&&abs(q.x-.2)<.018&&abs(v+.12)<.018){base=uAcc;emis=1.2;}
      if(uKind>.5&&uKind<1.5&&abs(abs(q.x)-w)<.012&&v<0.&&q.z>.05){base=uAcc;emis=.5;}
      if(uKind>1.5){base=uSuit*1.1;}
    }
    else if(m<5.5){base=uAcc*.15;spec=1.2;shine=90.;emis=.9;metal=1.;}
    else if(m<6.5){
      vec3 hp=q-vec3(0.,.42,0.);vec3 ec=vec3(sign(hp.x)*.093*uW,.025,.21);
      vec3 d=normalize(hp-ec);float z=d.z;base=vec3(.93,.92,.9);spec=.9;shine=120.;
      vec3 iris=mix(vec3(.25,.16,.1),uAcc,.35+.4*step(.5,fract(uSeed*7.)));
      if(z>.86)base=iris;if(z>.955)base=vec3(.02);
    }
    else if(m<7.5){base=uAcc;emis=2.2;}
    else if(m<8.5){base=vec3(.05,.05,.06);spec=.25;shine=30.;if(abs(q.y-.32)<.006)base=uAcc,emis=1.;}
    else if(m<9.5){base=uSuit*1.15;spec=.08;}
    else{base=uSkin*vec3(.78,.55,.55);spec=.3;}
    float d1=max(dot(n,L1),0.);
    vec3 dif;
    if(m<1.5||m>9.5){float w=max((dot(n,L1)+.35)/1.35,0.);dif=vec3(1.,.93,.86)*1.55*w*mix(.35,1.,sh);dif+=vec3(.9,.25,.15)*.12*smoothstep(.0,.4,w)*(1.-smoothstep(.4,.9,w));}
    else dif=vec3(1.,.93,.86)*1.55*d1*sh;
    vec3 rim=uAcc*2.2*pow(max(dot(n,L2),0.),1.5)*(.4+fr);
    vec3 fill=vec3(.45,.55,.9)*.35*max(dot(n,L3)*.5+.5,0.);
    vec3 amb=mix(uBg*.5,uBg+uAcc*.2,n.y*.5+.5)*.6;
    col=base*(dif+fill+amb)*oc+rim*base*.9+rim*.12;
    vec3 hv=normalize(L1-rd);col+=spec*pow(max(dot(n,hv),0.),shine)*sh*vec3(1.,.95,.9);
    if(metal>.5){vec3 r=reflect(rd,n);col=mix(col,bg(r.xy*.8)*1.4+uAcc*.25,.55+.4*fr);col+=uAcc*emis*.35*(.6+.4*sin(q.x*60.));}
    col+=base*emis;
    col=mix(col,bg(uv),smoothstep(2.2,3.4,t)*.0);
  }
  col*=1.-.35*dot(uv*.55,uv*.55);
  col=(col*(2.51*col+.03))/(col*(2.43*col+.59)+.14);
  col=pow(clamp(col,0.,1.),vec3(1./2.2));
  col+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9,78.2)))*43758.)-.5)*.02;
  gl_FragColor=vec4(col,1.);
}`;
const Portraits=(function(){
  let gl=null,cv=null,prog=null,loc={},failed=false;const SZ=320;
  function init(){
    if(gl||failed)return !!gl;
    try{
      cv=document.createElement('canvas');cv.width=SZ;cv.height=SZ;
      gl=cv.getContext('webgl',{preserveDrawingBuffer:true,antialias:false});
      if(!gl){failed=true;return false;}
      const vs=gl.createShader(gl.VERTEX_SHADER);gl.shaderSource(vs,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}');gl.compileShader(vs);
      const fs=gl.createShader(gl.FRAGMENT_SHADER);gl.shaderSource(fs,PORTRAIT_FS);gl.compileShader(fs);
      if(!gl.getShaderParameter(fs,gl.COMPILE_STATUS)){console.warn(gl.getShaderInfoLog(fs));failed=true;gl=null;return false;}
      prog=gl.createProgram();gl.attachShader(prog,vs);gl.attachShader(prog,fs);gl.linkProgram(prog);gl.useProgram(prog);
      const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
      const al=gl.getAttribLocation(prog,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
      ['uRes','uSkin','uHair','uSuit','uAcc','uBg','uHairStyle','uEye','uMask','uHood','uSeed','uJaw','uW','uKind','uImpl','uYaw'].forEach(n=>loc[n]=gl.getUniformLocation(prog,n));
      return true;
    }catch(e){failed=true;gl=null;return false;}
  }
  const hex=h=>{h=h.replace('#','');return [parseInt(h.slice(0,2),16)/255,parseInt(h.slice(2,4),16)/255,parseInt(h.slice(4,6),16)/255].map(x=>Math.pow(x,2.2));};
  function draw(P){
    if(!init())return null;
    gl.viewport(0,0,SZ,SZ);
    gl.uniform2f(loc.uRes,SZ,SZ);
    ['uSkin','uHair','uSuit','uAcc','uBg'].forEach(k=>gl.uniform3fv(loc[k],hex(P[k])));
    ['uHairStyle','uEye','uMask','uHood','uSeed','uJaw','uW','uKind','uImpl','uYaw'].forEach(k=>gl.uniform1f(loc[k],P[k]));
    gl.drawArrays(gl.TRIANGLES,0,3);
    return cv.toDataURL('image/jpeg',.9);
  }
  return {draw,ok:()=>init()};
})();
