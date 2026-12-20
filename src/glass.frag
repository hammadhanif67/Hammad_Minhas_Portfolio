#version 300 es
precision highp float;
out vec4 color;
uniform vec2 resolution;
uniform float angle;
const int count=13;
const vec3 halfSize=vec3(1.83,.219,.72);
mat2 turn(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
// Intersect the ray with each tread in its own frame. Secondary
// rays inside the glass only need to test the current tread.
int hit(vec3 ro,vec3 rd,int inside,out vec3 normal,out float closest){
 closest=100.;
 int id=-1;
 for(int k=0;k<count;k++){
   int j=inside<0?k:inside;
   float i=float(j);
   vec3 o=ro,d=rd;
   o.y-=i*.47-2.82;
   if(o.y*d.y>0. && abs(o.y)>.22){if(inside>=0)break;continue;}
   mat2 m=turn(angle+i*.49+2.24);
   o.xz=m*o.xz-vec2(.91,0.);
   d.xz=m*d.xz;
   vec3 a=(-halfSize-o)/d,b=(halfSize-o)/d;
   vec3 l=min(a,b),h=max(a,b);
   float nearT=max(max(l.x,l.y),l.z),farT=min(min(h.x,h.y),h.z);
   float t=inside<0?nearT:farT;
   if(t>.0001 && t<closest && nearT<farT){
     vec3 p=o+d*t;
     vec3 q=abs(p)-halfSize+.058;
     vec3 n=normalize(sign(p)*max(q,0.));
     n.xz=transpose(m)*n.xz;
     normal=inside<0?n:-n;
     closest=t;
     id=j;
   }
   if(inside>=0)break;
 }
 return id;
}
float band(float x,float a,float w){return 1.-smoothstep(w*.75,w,abs(x-a));}
vec3 env(vec3 d){
 float a=atan(d.x,d.z);
 vec3 light=mix(vec3(.49,.56,.69),vec3(.97,.98,1.),smoothstep(-.4,.45,d.y));
 light+=vec3(.48)*band(d.y,.54,.26);
 light*=1.-.48*band(a,1.57,.42)-.43*band(a,-1.48,.34);
 light+=vec3(3.5)* (band(a,1.76,.045)+band(a,-1.38,.04)+band(a,2.66,.13)+band(a,-2.15,.11));
 light+=vec3(2.6)*band(d.y,.19,.022);
 light*=1.-.43*band(d.y,.025,.042);
 if(d.y<-.08) light=mix(light,vec3(.87,.9,.94),smoothstep(.08,.25,-d.y));
 return light;
}
vec3 trace(vec3 ro,vec3 rd){
 vec3 light=vec3(0.),throughput=vec3(1.);
 int inside=-1;
 for(int hop=0;hop<9;hop++){
  vec3 n;float dist;
  int id=hit(ro,rd,inside,n,dist);
  if(id<0){return light+throughput*env(rd);}
  if(inside>=0) throughput*=exp(-vec3(.112,.07,.044)*dist);
  ro+=rd*dist;
  vec3 reflected=reflect(rd,n);
  vec3 nextDir=refract(rd,n,inside<0?1./1.51:1.51);
  if(dot(nextDir,nextDir)<.1){rd=reflected;}
  else{
    float f=.044+.956*pow(1.-clamp(-dot(n,rd),0.,1.),5.);
    vec3 reflection=env(reflected);
    float prism=sin(16.*reflected.x+8.*reflected.y);
    reflection+=vec3(.24,.10,-.2)*prism;
    light+=throughput*f*reflection;
    throughput*=1.-f;
    rd=nextDir;
    inside=inside<0?id:-1;
  }
  ro+=rd*.0005;
 }
 return light+throughput*.58;
}
void main(){
 vec2 uv=(gl_FragCoord.xy/resolution-.5)*vec2(6.4,7.);
 vec3 eye=vec3(0.,1.98,13.);
 vec3 ray=normalize(vec3(uv.x,uv.y-eye.y,-13.));
 vec3 normal;float t;
 if(hit(eye,ray,-1,normal,t)<0){color=vec4(0.);return;}
 vec3 c=trace(eye,ray); c+=.065*sin(6.*uv.x+3.*uv.y)*smoothstep(.82,1.,abs(normal.z));
 color=vec4(pow(max(vec3(0.),c*1.07-.07),vec3(.78)),1.);
}
