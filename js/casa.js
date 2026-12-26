import './calma.js';
import viva, { semMovimento, entra } from './viva.js';
const topo = document.querySelector('.topo'), cheio = () => topo.classList.toggle('cheio', scrollY > innerWidth * .06); addEventListener('scroll', cheio, { passive: true }); cheio();
if (!semMovimento) document.documentElement.classList.add('gira');
entra('.sb-prato, .sb-carta', '0px 0px -14% 0px');
// Água em volta do aro: ondas que saem do centro do ofurô e acompanham o ponteiro.
const c = document.querySelector('.sb-capa') ? [.5, .632, .44, .60] : [.5, 1.05, .5, 1.1];
viva(document.querySelector('.sb-agua'), `vec2 q=(uv-c.xy)*vec2(A,1.);float d=length(q/vec2(A*c.z,c.w));vec2 e=q/max(length(q),.001);float w=ruido(q*3.+T*.06);vec2 m=(uv-M)*vec2(A,1.);float md=length(m);
float h1=ruido(vec2(e.x*3.+e.y*2.+w*1.6,d*15.-T*.3+w*5.)),h2=ruido(vec2(e.x*4.-e.y*3.+w*2.,d*58.-T*.8+w*9.)+9.),h3=ruido(vec2(e.x*8.+e.y*6.,d*130.-T*1.4+w*14.)+31.);
float h=.5*h1+.32*h2+.18*h3+sin(md*70.-T*4.)*.10*exp(-md*7.);float s=clamp((ruido(q*1.9+vec2(4.,T*.03))-.24)*3.,0.,1.);
float b=pow(clamp((h-.60)*6.,0.,1.),2.)*s*clamp(1.5-max(d-1.,0.)*1.2,.15,1.)+pow(1.-abs(2.*h2-1.),16.)*s*.75+pow(1.-abs(2.*h3-1.),12.)*s*s*.4+pow(clamp((h2*h3-.42)*4.,0.,1.),1.6)*s*.7;
return vec3(.022,.085,.074)+h*vec3(.055,.143,.132)-clamp(.45-h1,0.,1.)*vec3(.05,.15,.13)+b*vec3(.52,.72,.70);`, { u: () => ({ c }), max: 1 });
