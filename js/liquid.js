/* ═══════════════════════════════════════════
   liquid.js — WebGL liquid metal background
   Thick molten chrome with mouse physics
   ═══════════════════════════════════════════ */
(function () {
  'use strict';

  var canvas = document.getElementById('liquid-bg');
  if (!canvas) return;

  var gl = canvas.getContext('webgl', { alpha: false, antialias: false });
  if (!gl) return;

  var MAX_RIPPLES = 16;

  var vertSrc = 'attribute vec2 a_pos; void main(){gl_Position=vec4(a_pos,0.,1.);}';

  var fragSrc = [
    'precision highp float;',
    'uniform float u_time;',
    'uniform vec2 u_res;',
    'uniform vec2 u_mouse;',
    'uniform vec2 u_vel;',
    'uniform float u_mouseIn;',
    'uniform float u_press;',
    'uniform vec4 u_ripples[' + MAX_RIPPLES + '];',
    'uniform int u_rippleCount;',
    '',
    'vec3 mod289(vec3 x){return x-floor(x/289.)*289.;}',
    'vec2 mod289(vec2 x){return x-floor(x/289.)*289.;}',
    'vec3 permute(vec3 x){return mod289(((x*34.)+1.)*x);}',
    '',
    'float snoise(vec2 v){',
    '  const vec4 C=vec4(.211324865405187,.366025403784439,-.577350269189626,.024390243902439);',
    '  vec2 i=floor(v+dot(v,C.yy));',
    '  vec2 x0=v-i+dot(i,C.xx);',
    '  vec2 i1=(x0.x>x0.y)?vec2(1.,0.):vec2(0.,1.);',
    '  vec4 x12=x0.xyxy+C.xxzz; x12.xy-=i1;',
    '  i=mod289(i);',
    '  vec3 p=permute(permute(i.y+vec3(0.,i1.y,1.))+i.x+vec3(0.,i1.x,1.));',
    '  vec3 m=max(.5-vec3(dot(x0,x0),dot(x12.xy,x12.xy),dot(x12.zw,x12.zw)),0.);',
    '  m=m*m; m=m*m;',
    '  vec3 x=2.*fract(p*C.www)-1.;',
    '  vec3 h=abs(x)-.5;',
    '  vec3 ox=floor(x+.5);',
    '  vec3 a0=x-ox;',
    '  m*=1.79284291400159-.85373472095314*(a0*a0+h*h);',
    '  vec3 g;',
    '  g.x=a0.x*x0.x+h.x*x0.y;',
    '  g.yz=a0.yz*x12.xz+h.yz*x12.yw;',
    '  return 130.*dot(m,g);',
    '}',
    '',
    'float fbm(vec2 p){',
    '  float f=0.;',
    '  f+=.5*snoise(p); p*=2.01;',
    '  f+=.25*snoise(p); p*=2.02;',
    '  f+=.125*snoise(p); p*=2.03;',
    '  f+=.0625*snoise(p);',
    '  return f/.9375;',
    '}',
    '',
    'void main(){',
    '  vec2 uv=gl_FragCoord.xy/u_res;',
    '  float ar=u_res.x/u_res.y;',
    '  vec2 p=uv*vec2(ar,1.);',
    '  float t=u_time*.04;',
    '',
    '  // Pattern scale',
    '  vec2 sp=p*.85;',
    '',
    '  // Mouse repulsion',
    '  vec2 mp=u_mouse*vec2(ar,1.);',
    '  vec2 diff=p-mp;',
    '  float dist=length(diff);',
    '  vec2 dir=normalize(diff+.0001);',
    '  float hover=u_mouseIn*smoothstep(.6,0.,dist);',
    '  vec2 push=dir*hover*.25;',
    '',
    '  // Drag — cursor pulls liquid along its path',
    '  vec2 vel=u_vel*vec2(ar,1.);',
    '  float vm=length(vel);',
    '  float dragZone=u_mouseIn*smoothstep(.5,0.,dist)*min(vm*4.,1.);',
    '  vec2 drag=-vel*dragZone*.8;',
    '',
    '  // Press — nearby liquid gets sucked toward click point',
    '  float pressPull=u_press*u_mouseIn*smoothstep(.4,0.,dist)*.15;',
    '  vec2 suck=-dir*pressPull;',
    '',
    '  // Ripple displacement — expanding rings that push the domain',
    '  vec2 rippleOffset=vec2(0.);',
    '  for(int i=0;i<' + MAX_RIPPLES + ';i++){',
    '    if(i>=u_rippleCount)break;',
    '    vec2 rp=u_ripples[i].xy*vec2(ar,1.);',
    '    float rTime=u_ripples[i].z;',
    '    float rStr=u_ripples[i].w;',
    '    float age=u_time-rTime;',
    '    if(age<0.||age>5.)continue;',
    '    vec2 rd=p-rp;',
    '    float rDist=length(rd);',
    '    vec2 rDir=normalize(rd+.0001);',
    '',
    '    // Expanding ring radius',
    '    float ringR=age*.35;',
    '    float ringW=.12+age*.03;',
    '    float ring=exp(-pow(rDist-ringR,2.)/(2.*ringW*ringW));',
    '',
    '    // Push outward from center',
    '    float fade=exp(-age*.8)*rStr;',
    '    rippleOffset+=rDir*ring*fade*.3;',
    '',
    '    // Central dip — liquid pulls in then rebounds',
    '    float dip=exp(-rDist*5.)*exp(-age*.6)*rStr;',
    '    float rebound=exp(-rDist*3.)*sin(age*4.)*.5*exp(-age*1.2)*rStr;',
    '    rippleOffset-=rDir*(dip*.2-rebound*.1);',
    '  }',
    '',
    '  // Domain warping — thick, blobby, organic',
    '  vec2 warp=push+drag+suck+rippleOffset;',
    '  vec2 q=vec2(fbm(sp+t*.5+warp),',
    '              fbm(sp+vec2(5.2,1.3)+t*.4+warp));',
    '  vec2 r=vec2(fbm(sp+2.5*q+vec2(1.7,9.2)+t*.2),',
    '              fbm(sp+2.5*q+vec2(8.3,2.8)+t*.25));',
    '  float f=fbm(sp+2.5*r);',
    '',
    '  // Caustics — bold, chunky',
    '  float c1=abs(snoise((sp+r)*2.+t));',
    '  float c2=abs(snoise((sp+q)*3.-t*.6));',
    '  float caustics=pow(c1*c2,.5)*.8;',
    '',
    '  // Chrome highlights',
    '  float val=f*.5+.5;',
    '  float spec=pow(val,2.5);',
    '  float hl=smoothstep(.55,.9,spec)*.6;',
    '',
    '  // Color palette — dark obsidian to chrome',
    '  vec3 deep=vec3(.015,.015,.025);',
    '  vec3 mid=vec3(.05,.05,.07);',
    '  vec3 light=vec3(.15,.15,.2);',
    '  vec3 chrome=vec3(.45,.45,.5);',
    '',
    '  vec3 col=mix(deep,mid,smoothstep(.15,.45,val));',
    '  col=mix(col,light,smoothstep(.45,.7,val));',
    '  col+=chrome*hl;',
    '  col+=vec3(.06,.06,.08)*caustics;',
    '',
    '  // Ripple brightness — rings glow faintly',
    '  for(int i=0;i<' + MAX_RIPPLES + ';i++){',
    '    if(i>=u_rippleCount)break;',
    '    vec2 rp=u_ripples[i].xy*vec2(ar,1.);',
    '    float age=u_time-u_ripples[i].z;',
    '    float rStr=u_ripples[i].w;',
    '    if(age<0.||age>5.)continue;',
    '    float rDist=length(p-rp);',
    '    float ringR=age*.35;',
    '    float ringGlow=exp(-pow(rDist-ringR,2.)/.02)*exp(-age*1.)*rStr*.12;',
    '    float center=exp(-rDist*4.)*exp(-max(age-.1,0.)*3.)*rStr*.2;',
    '    col+=vec3(ringGlow+center);',
    '  }',
    '',
    '  // Mouse proximity glow',
    '  col+=vec3(u_mouseIn*exp(-dist*dist*6.)*.06);',
    '',
    '  gl_FragColor=vec4(col,1.);',
    '}'
  ].join('\n');

  function compile(type, src) {
    var s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      console.error(gl.getShaderInfoLog(s));
      return null;
    }
    return s;
  }

  var vs = compile(gl.VERTEX_SHADER, vertSrc);
  var fs = compile(gl.FRAGMENT_SHADER, fragSrc);
  if (!vs || !fs) return;

  var prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    console.error(gl.getProgramInfoLog(prog));
    return;
  }
  gl.useProgram(prog);

  var buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
  var aPos = gl.getAttribLocation(prog, 'a_pos');
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  var uTime = gl.getUniformLocation(prog, 'u_time');
  var uRes = gl.getUniformLocation(prog, 'u_res');
  var uMouse = gl.getUniformLocation(prog, 'u_mouse');
  var uVel = gl.getUniformLocation(prog, 'u_vel');
  var uMouseIn = gl.getUniformLocation(prog, 'u_mouseIn');
  var uPress = gl.getUniformLocation(prog, 'u_press');
  var uRippleCount = gl.getUniformLocation(prog, 'u_rippleCount');
  var uRipples = [];
  for (var i = 0; i < MAX_RIPPLES; i++) {
    uRipples.push(gl.getUniformLocation(prog, 'u_ripples[' + i + ']'));
  }

  var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  function resize() {
    var w = window.innerWidth;
    var h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    gl.viewport(0, 0, canvas.width, canvas.height);
  }
  resize();
  window.addEventListener('resize', resize);

  var mouseX = 0.5, mouseY = 0.5;
  var smoothX = 0.5, smoothY = 0.5;
  var prevSX = 0.5, prevSY = 0.5;
  var velX = 0, velY = 0;
  var mouseInPage = 0;
  var targetMouseIn = 0;
  var pressing = 0;
  var targetPress = 0;
  var isDragging = false;
  var dragFrame = 0;

  var ripples = [];

  function addRipple(nx, ny, strength) {
    ripples.push({ x: nx, y: ny, time: performance.now() / 1000, strength: strength });
    if (ripples.length > MAX_RIPPLES) ripples.shift();
  }

  document.addEventListener('mousemove', function (e) {
    mouseX = e.clientX / window.innerWidth;
    mouseY = 1.0 - e.clientY / window.innerHeight;
    targetMouseIn = 1;

    if (isDragging) {
      dragFrame++;
      if (dragFrame % 3 === 0) {
        addRipple(mouseX, mouseY, 0.5);
      }
    }
  }, { passive: true });

  document.addEventListener('mouseenter', function () { targetMouseIn = 1; });
  document.addEventListener('mouseleave', function () { targetMouseIn = 0; });

  document.addEventListener('mousedown', function (e) {
    isDragging = true;
    dragFrame = 0;
    targetPress = 1;
    var nx = e.clientX / window.innerWidth;
    var ny = 1.0 - e.clientY / window.innerHeight;
    addRipple(nx, ny, 1.2);
  });

  document.addEventListener('mouseup', function () {
    if (isDragging) {
      var nx = mouseX;
      var ny = mouseY;
      addRipple(nx, ny, 0.6);
    }
    isDragging = false;
    targetPress = 0;
  });

  function pruneRipples(now) {
    var cutoff = now - 5.0;
    while (ripples.length > 0 && ripples[0].time < cutoff) {
      ripples.shift();
    }
  }

  var startTime = performance.now() / 1000;

  function frame() {
    var now = performance.now() / 1000;
    var t = now - startTime;

    smoothX += (mouseX - smoothX) * 0.07;
    smoothY += (mouseY - smoothY) * 0.07;
    velX = smoothX - prevSX;
    velY = smoothY - prevSY;
    prevSX = smoothX;
    prevSY = smoothY;

    mouseInPage += (targetMouseIn - mouseInPage) * 0.05;
    pressing += (targetPress - pressing) * 0.12;

    pruneRipples(now);

    gl.uniform1f(uTime, t);
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform2f(uMouse, smoothX, smoothY);
    gl.uniform2f(uVel, velX, velY);
    gl.uniform1f(uMouseIn, mouseInPage);
    gl.uniform1f(uPress, pressing);
    gl.uniform1i(uRippleCount, ripples.length);

    for (var i = 0; i < MAX_RIPPLES; i++) {
      if (i < ripples.length) {
        var r = ripples[i];
        gl.uniform4f(uRipples[i], r.x, r.y, r.time - startTime, r.strength);
      } else {
        gl.uniform4f(uRipples[i], 0, 0, -10, 0);
      }
    }

    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
})();
