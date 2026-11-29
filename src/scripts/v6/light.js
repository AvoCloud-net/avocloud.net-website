/* v6 light engine. One WebGL context renders every light on the page (hero, chapter, product scenes, support, finale)
   into its own 2D canvas, only while that canvas is on screen. Five looks from one fragment shader:
   0 fan (curved light trails) · 1 reeds (chrome glass) · 2 warm (glowing field) · 3 chevron · 4 flare (lens beam).
   Every light follows the pointer a little and has an `amp` (energy) that scroll timelines animate. */

const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const FS = `precision highp float;
uniform vec2 uRes,uMouse;uniform float uTime,uMode,uAmp,uSeed,uAx,uTop,uW0,uGrow,uWarm;uniform vec3 uC1,uC2,uC3;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p=p*2.03+17.;a*=.5;}return v;}
float seg(vec2 p,vec2 a,vec2 b){vec2 pa=p-a,ba=b-a;float k=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*k);}
void main(){
  vec2 uv=gl_FragCoord.xy/uRes;float asp=uRes.x/uRes.y;float t=uTime;vec3 col=vec3(0.);
  vec2 m=uMouse-.5;
  if(uMode<.5){ /* fan: streaks born under a point, flowing down and spreading out */
    float yy=(1.-uv.y-uTop)/(1.-uTop);
    float ax=uAx+m.x*.06;
    float X=(uv.x-ax)*asp;
    float w=.035+1.05*pow(max(yy,0.),1.55)*(.78+.32*uAmp)*min(asp,1.6)/1.6*1.35;
    float s=X/w;
    s+=.10*sin(yy*2.6+t*.23+uSeed)*yy+m.x*.25*yy;
    float a=n(vec2(s*6.5+uSeed,yy*.85-t*.16));
    float b=n(vec2(s*17.+uSeed*3.,yy*1.5-t*.33));
    float str=pow(a,2.)*1.25+pow(b,3.)*.85;
    float env=smoothstep(1.08,.12,abs(s))*smoothstep(.0,.5,yy);
    float pulse=.72+.28*sin(yy*6.5-t*1.5+s*2.2);
    vec3 vio=mix(uC1,vec3(.62,.26,1.),.62);
    vec3 c=mix(uC1,vio,smoothstep(1.,.55,abs(s)+(a-.5)*.3));
    c=mix(c,uC2,smoothstep(.6,.08,abs(s)+(b-.5)*.3));
    c=mix(c,uC3,pow(max(0.,1.-abs(s)),6.)*yy*.9);
    float I=(str*pulse+.22)*env*(.45+.7*yy)*(.35+.85*uAmp);
    col=c*I*1.75;
  } else if(uMode<1.5){ /* reeds: ribs of fluted glass refracting a drifting gradient */
    float N=floor(34.+12.*min(asp,2.));float X=uv.x*N;float r=fract(X);float id=floor(X);
    float off=(r-.5)*(.8+.5*h(vec2(id,3.)));
    vec2 q=vec2(uv.x+off*.16-m.x*.12,uv.y);
    float g=fbm(vec2(q.x*1.5+t*.035+uSeed,q.y*.55-t*.045));
    g+=.12*sin(q.x*5.-t*.4);
    vec3 c=mix(vec3(0.),uC1,smoothstep(.28,.44,g));
    c=mix(c,uC2,smoothstep(.44,.56,g));c=mix(c,vec3(1.,.97,.92),smoothstep(.56,.62,g));c=mix(c,uC3,smoothstep(.62,.74,g));
    float shade=.22+.78*pow(sin(r*3.14159),1.1);
    float spec=smoothstep(.07,0.,abs(r-.27))*.45*smoothstep(.3,.6,g);
    float env=smoothstep(uAx-.5,uAx-.12,uv.x)*smoothstep(uAx+.62,uAx+.22,uv.x)*smoothstep(0.,.3,uv.y)*smoothstep(1.,.7,uv.y);
    col=(c*shade+spec)*env*(.5+.6*uAmp)*1.25;
  } else if(uMode<2.5){ /* warm: a glowing field that breathes */
    vec2 d=(uv-vec2(uAx+m.x*.04,.5+m.y*.04))*vec2(asp,1.);
    float wv=fbm(d*1.25+vec2(t*.05,-t*.04)+uSeed);
    float r=length(d+(wv-.5)*.42);
    float f=exp(-r*r*(4.2-1.4*uAmp))*(.62+.34*uAmp);
    vec3 c=mix(uC1*.15,uC1,smoothstep(.03,.38,f));c=mix(c,uC2,smoothstep(.32,.72,f));c=mix(c,uC3,smoothstep(.86,1.1,f)*.7);
    col=c*smoothstep(0.,.1,f)*.95;
  } else if(uMode<3.5){ /* chevron: sharp on the leading edge, melting into blur behind */
    vec2 p=(uv-vec2(uAx+m.x*.03,.5+m.y*.03))*vec2(asp,1.)/(.40*(.92+.12*uAmp));
    p.y=abs(p.y);
    float d=seg(p,vec2(-.55,1.),vec2(.52,0.))-.27;
    float bl=mix(.46,.028,smoothstep(-.7,.55,p.x));
    float a=1.-smoothstep(-bl,bl,d);
    float fl=fbm(p*1.4+vec2(-t*.12,0.)+uSeed);
    vec3 c=mix(uC2,uC1,smoothstep(-.9,.15,p.x+(fl-.5)*.5));c=mix(c,uC3,smoothstep(.05,.75,p.x-p.y*.35));
    float halo=exp(-max(d,0.)*3.)*.18;
    col=c*(a*(.85+.3*fl)+halo)*(.55+.55*uAmp);
  } else if(uMode<4.5){ /* flare: a lens beam with rays and an anamorphic streak */
    vec2 p=(uv-vec2(uAx+m.x*.03,.5+m.y*.05))*vec2(asp,1.);
    float ang=atan(p.y,p.x);float dist=length(p);
    float ray=.55+.45*n(vec2(ang*26.+uSeed,t*.35))+.25*n(vec2(ang*70.,t*.6));
    float beam=exp(-pow(ang/(.26+.08*uAmp),2.))*smoothstep(1.7,0.,dist)*smoothstep(-.02,.12,p.x);
    float core=exp(-dist*dist*70.)*1.4+exp(-dist*6.)*.35;
    float streak=exp(-abs(p.y)*110.)*smoothstep(1.3,0.,abs(p.x))*.5;
    vec3 c=mix(uC1,uC2,smoothstep(.0,.8,beam));c=mix(c,uC3,smoothstep(.6,1.3,beam*ray+core*.6));
    col=c*(beam*ray*1.2+core)*(.5+.6*uAmp)+uC3*streak*(.6+.4*uAmp);
  } else if(uMode<5.5){ /* strands: fibres of light that meet in one knot and part again */
    vec2 P=vec2((uv.x-uAx-m.x*.04)*asp,uv.y-.5-m.y*.05);
    vec3 cc=vec3(0.);
    for(int k=0;k<16;k++){
      float fk=float(k);float r=h(vec2(fk,uSeed));float r2=h(vec2(fk,uSeed+3.));
      float side=(r-.5)*2.;
      float y=side*.5*pow(abs(P.x)*.9,1.3)+.045*sin(P.x*(2.+r2*3.)+t*(.22+r*.25)+fk)*abs(P.x);
      float d=abs(P.y-y);float wid=.002+.005*r2+.006*abs(P.x);
      float li=exp(-d*d/(wid*wid))+exp(-d*24.)*.1;
      float along=.5+.5*sin(P.x*5.-t*(.8+r*.6)+fk*2.);
      cc+=mix(uC1,uC2,smoothstep(-1.,1.,P.x+(r-.5)*.6))*li*(.45+.55*along);
    }
    float knot=exp(-dot(P,P)*120.)*1.4+exp(-length(P)*6.)*.22;
    col=(cc*smoothstep(1.8,.3,abs(P.x))*.55+uC3*knot)*(.45+.65*uAmp);
  } else if(uMode<6.5){ /* horizon: the rim of a planet, lit by a rising sun */
    float R=1.6;
    vec2 P=vec2((uv.x-uAx-m.x*.03)*asp,uv.y);
    vec2 C=vec2(0.,.36-R);
    float d=length(P-C)-R;
    float ang=atan(P.x-C.x,P.y-C.y);
    float sunA=.1*sin(t*.06)+m.x*.06;float da=ang-sunA;
    float rim=exp(-abs(d)*150.)*exp(-da*da*5.)*1.3;
    float atm=exp(-max(d,0.)*6.)*exp(-da*da*1.4)*.7*step(0.,d);
    float inner=exp(d*6.)*step(d,0.)*exp(-da*da*2.5)*.22;
    vec2 S=C+(R+.004)*vec2(sin(sunA),cos(sunA));float sd=length(P-S);
    float sun=exp(-sd*sd*700.)*1.5+exp(-sd*8.)*.45;
    float streak=exp(-abs(P.y-S.y)*130.)*exp(-abs(P.x-S.x)*1.3)*.4;
    float tex=fbm(P*2.6+uSeed);
    vec3 c=uC1*atm+mix(uC2,uC3,.35)*rim+uC2*inner+uC3*(sun+streak);
    c+=uC1*.05*tex*exp(d*1.5)*step(d,0.);
    col=c*(.45+.65*uAmp);
  } else { /* drip: light pouring out of a line of type and spreading as it falls (the "soul" poster) */
    float yy=(1.-uv.y-uTop)/max(1.-uTop,.05);
    float X=(uv.x-uAx)*asp;
    float yp=max(yy,0.);
    float w=uW0+.8*pow(yp,1.3);
    float s=X/w+.05*sin(yp*3.+t*.25+uSeed)*yp;
    float a=n(vec2(s*9.+uSeed,yp*1.1-t*.2));
    float b=n(vec2(s*23.+uSeed*2.,yp*2.-t*.38));
    float str=pow(a,1.8)*1.1+pow(b,2.6)*.7;
    float edge=smoothstep(1.08,.84,abs(s));
    float grow=smoothstep(uGrow*1.3,uGrow*1.3-.35,yp);
    float fall=exp(-yp*2.1);
    vec3 c=mix(uC1,uC3,exp(-yp*5.));
    c=mix(c,uC2,smoothstep(uWarm-.12,uWarm+.12,s)*(1.-exp(-yp*4.))*.9);
    c=mix(c,uC1*1.15,smoothstep(.45,1.,abs(s))*.55);
    float I=(str*(.65+.35*sin(yp*5.-t*1.1+s*3.))+.22)*edge*grow*fall*smoothstep(-.035,.06,yy);  /* born behind the letters, no edge */
    col=c*I*(.4+.8*uAmp)*1.7;
    col+=uC3*exp(-abs(yy)*22.)*edge*.22*uAmp*min(uGrow*3.,1.);
  }
  col=1.-exp(-col*1.3);
  col+=(h(gl_FragCoord.xy+fract(t*7.)*91.)-.5)*.012;   /* dither only: the page grain lies over everything */
  vec3 bg=vec3(.008,.012,.035);col=bg+max(col,0.)*(1.-bg); /* black = the page black, so no light ever shows a box */
  gl_FragColor=vec4(max(col,0.),1.);
}`;

const hex = c => { const v = parseInt(c.slice(1), 16); return [(v >> 16 & 255) / 255, (v >> 8 & 255) / 255, (v & 255) / 255]; };
export const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const L = [];
let gl, glc, prog, U = {}, ok = false, ptr = { x: innerWidth / 2, y: innerHeight / 2 }, t0 = performance.now();

function init() {
  glc = document.createElement('canvas');
  gl = glc.getContext('webgl', { antialias: false, alpha: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
  if (!gl) return false;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return null; } return s; };
  const v = sh(gl.VERTEX_SHADER, VS), f = sh(gl.FRAGMENT_SHADER, FS); if (!v || !f) return false;
  prog = gl.createProgram(); gl.attachShader(prog, v); gl.attachShader(prog, f); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;
  gl.useProgram(prog);
  const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  ['uRes', 'uMouse', 'uTime', 'uMode', 'uAmp', 'uSeed', 'uAx', 'uTop', 'uW0', 'uGrow', 'uWarm', 'uC1', 'uC2', 'uC3'].forEach(k => U[k] = gl.getUniformLocation(prog, k));
  addEventListener('pointermove', e => { ptr.x = e.clientX; ptr.y = e.clientY; }, { passive: true });
  return true;
}

export class Light {
  constructor(canvas, o = {}) {
    this.c = canvas; this.ctx = canvas.getContext('2d', { alpha: false });
    this.mode = o.mode ?? 0; this.amp = o.amp ?? 1; this.ax = o.ax ?? .5; this.top = o.top ?? .04; this.seed = o.seed ?? Math.random() * 20;
    this.w0 = o.w0 ?? .3; this.grow = o.grow ?? 1; this.warm = o.warm ?? .4;
    this.scale = o.scale ?? .5; this.col = (o.colors || ['#2457e6', '#ff8a3c', '#ffe2b8']).map(hex);
    this.mx = .5; this.my = .5; this.vis = false; this.gate = null; this.dirty = true;
    new IntersectionObserver(e => { this.vis = e[0].isIntersecting; this.dirty = true; }, { rootMargin: '80px' }).observe(canvas);
    L.push(this);
  }
  draw(t) {
    const r = this.c.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return;
    const s = this.scale * Math.min(devicePixelRatio || 1, 1.5);
    const w = Math.max(2, Math.round(r.width * s)), h = Math.max(2, Math.round(r.height * s));
    if (this.c.width !== w || this.c.height !== h) { this.c.width = w; this.c.height = h; }
    if (glc.width < w || glc.height < h) { glc.width = Math.max(glc.width, w); glc.height = Math.max(glc.height, h); }
    const tx = Math.min(1, Math.max(0, (ptr.x - r.left) / r.width)), ty = 1 - Math.min(1, Math.max(0, (ptr.y - r.top) / r.height));
    this.mx += (tx - this.mx) * .05; this.my += (ty - this.my) * .05;
    gl.viewport(0, 0, w, h);
    gl.uniform2f(U.uRes, w, h); gl.uniform2f(U.uMouse, this.mx, this.my); gl.uniform1f(U.uTime, t);
    gl.uniform1f(U.uMode, this.mode); gl.uniform1f(U.uAmp, this.amp); gl.uniform1f(U.uSeed, this.seed); gl.uniform1f(U.uAx, this.ax); gl.uniform1f(U.uTop, this.top);
    gl.uniform1f(U.uW0, this.w0); gl.uniform1f(U.uGrow, this.grow); gl.uniform1f(U.uWarm, this.warm);
    gl.uniform3fv(U.uC1, this.col[0]); gl.uniform3fv(U.uC2, this.col[1]); gl.uniform3fv(U.uC3, this.col[2]);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    this.ctx.drawImage(glc, 0, glc.height - h, w, h, 0, 0, w, h);
    this.dirty = false;
  }
}

function loop(now) {
  requestAnimationFrame(loop);
  if (document.hidden) return;
  const t = reduce ? 12 : (now - t0) / 1000;
  for (const l of L) { if (!l.vis || (l.gate && !l.gate())) continue; if (reduce && !l.dirty) continue; l.draw(t); }
}

export function startLights() {
  ok = init();
  if (ok) { document.documentElement.classList.add('gl'); requestAnimationFrame(loop); }
  return ok;
}
export const lightsOn = () => ok;
addEventListener('resize', () => L.forEach(l => l.dirty = true));
