#version 300 es
precision highp float;
uniform float time;
uniform float aspect;
uniform float layers;
uniform vec2 pointer;
uniform int pass;
uniform float variant;
out vec3 tint;
out float alpha;
out float edge;
float hash(float n){return fract(sin(n*65.17+2.03)*1457.19);}
void main(){
 float id=float(gl_InstanceID);
 float seed=hash(id);
 float group=floor(id/layers);
 float u=fract(id/layers)*2.-1.;
 float t=time*.55+variant;
 bool star=pass==2;
 float edgeSign=gl_VertexID%2==0?-1.:1.;
 float x=star?fract(hash(float(gl_VertexID)+id*67.)+time*(.029+.045*seed)):float(gl_VertexID/2)/180.;
 float phase=6.283*x;
 float f=phase*(1.06+.07*group)+group*1.61;
 float mobile=1.-smoothstep(.68,1.15,aspect);
 float curve=.49+.105*sin(f+t*.62)+.055*cos(phase*1.85-t*.53+group);
 float rise=.57*(x-.47)+.55*pow(max(0.,x-.54),1.6);
 float y=curve-rise+.06*group;
 float twist=phase*1.22-t*.7+group*2.2;
 float z=sin(twist+u*1.6);
 y+=.118*sin(twist+u*1.64)+.042*u+.024*sin(f*2.3+t+u*2.)+.01*(seed-.5);
 float influence=exp(-12.*pow(abs(x-pointer.x),2.));
 y+=.15*pointer.y*influence*(.75+.25*z);
 y=mix(y,.48+(y-.46)*.46,mobile);
 float depth=.5+.5*cos(twist+u*1.6);
 float wave=sin(phase*2.5-t*2.7+seed*3.+group);
 float highlight=pow(max(0.,wave),8.);
 tint=mix(vec3(.16,.52,1.),vec3(.61,.28,1.),.5+.5*sin(phase*1.6+t+group+u));
 tint+=vec3(.48,.42,.37)*highlight;
 float width=pass==1?.024:.00136;
 edge=edgeSign;
 float intensity=(.28+seed*.72)*(.49+depth*.51);
 alpha=pass==1?.032*intensity:(.34+.64*highlight)*intensity;
 if(star){
   width=0.;
   gl_PointSize=1.+(1.+wave)*1.15;
   alpha=intensity*(.51+highlight*1.7);
   tint+=vec3(.38);
 }
 gl_Position=vec4(2.*x-1.,1.-2.*(y+width*edgeSign),z*.1,1.);
}
