const settings = { speed: 0.368, curve: 0.15, colors: ['#0E4082', '#4494D8', '#80BCE8'] };

const vertex = `attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }`;
const fragment = `precision highp float;
uniform vec2 resolution;
uniform float time;
uniform float curve;
uniform float heroHeight;
uniform float sectionEnd;
uniform float pixelRatio;
uniform vec3 darkBlue;
uniform vec3 midBlue;
uniform vec3 lightBlue;
void main() {
  vec2 p = gl_FragCoord.xy / resolution;
  float pageY = (1.0 - p.y) * resolution.y;
  float y = pageY / heroHeight;
  float mobile = 1.0 - smoothstep(0.75, 1.25, resolution.x / heroHeight);
  float drift = 0.014 * sin(time + y * 3.1) + 0.007 * sin(time * 0.63 - y * 5.2);
  float shape = curve * (0.20 * sin(y * 3.5 + time * 0.45) + 0.20 * sin(y * 1.9 - 0.5));
  float bend = smoothstep(0.0, 0.85, y);
  float left = mix(0.19, 0.56, mobile) + mix(0.56, 0.31, mobile) * bend + shape + drift;
  float width = mix(mix(0.65, 0.29, bend), mix(0.48, 0.29, bend), mobile);
  width *= 1.0 - 0.04 * (1.0 - smoothstep(0.0, 0.45, y));
  width *= 1.0 + 0.045 * sin(time * 0.52 + y * 2.4);
  left += 0.30 * smoothstep(0.70, 1.0, y);
  float transition = smoothstep(0.76, 1.0, y);
  float lowerY = max(pageY - heroHeight, 0.0);
  float sectionProgress = clamp(lowerY / max(sectionEnd - heroHeight, 1.0), 0.0, 1.0);
  float sideMotion = sin(sectionProgress * 6.0 + time * 0.36);
  float leftSide = mix(-0.17, -0.23, mobile) + 0.012 * sideMotion;
  float leftWidth = mix(0.20, 0.25, mobile) + 0.012 * sin(sectionProgress * 5.0 - time * 0.30);
  float sweep = smoothstep(0.0, mix(320.0, 240.0, mobile) * pixelRatio, lowerY);
  float lowerLeft = mix(0.84, leftSide, sweep);
  float lowerWidth = mix(0.32, leftWidth, sweep);
  float bottomSweep = smoothstep(sectionEnd - mix(320.0, 240.0, mobile) * pixelRatio, sectionEnd, pageY);
  lowerLeft = mix(lowerLeft, 0.75, bottomSweep);
  lowerWidth = mix(lowerWidth, 0.27, bottomSweep);
  lowerLeft += drift * 0.45 + shape * 0.3;
  left = mix(left, lowerLeft, transition);
  width = mix(width, lowerWidth, transition);
  float band = (p.x - left) / width;
  float edge = 2.0 / min(resolution.x, resolution.y);
  float coverage = smoothstep(0.0, edge, band) * (1.0 - smoothstep(1.0 - edge, 1.0, band));
  float firstFold = 0.30 + 0.07 * sin(y * 3.4 + time * 0.58);
  float secondFold = 0.67 + 0.06 * sin(y * 3.2 - time * 0.48);
  vec3 color = mix(lightBlue, midBlue, smoothstep(firstFold - 0.10, firstFold + 0.10, band));
  color = mix(color, darkBlue, smoothstep(secondFold - 0.08, secondFold + 0.08, band));
  float foldCenter = 0.79 - 0.17 * smoothstep(0.25, 0.95, y) + 0.025 * sin(time * 0.6 + y * 4.0);
  float foldBand = (1.0 - smoothstep(0.04, 0.12, abs(band - foldCenter))) * smoothstep(0.08, 0.5, y);
  color = mix(color, mix(midBlue, lightBlue, 0.35), foldBand * 0.48);
  float fold = 0.016 * sin(band * 12.0 + y * 2.4 + time * 0.7);
  color = clamp(color + fold, 0.0, 1.0);
  float readability = mix(0.78, 1.0, smoothstep(0.36, 0.74, p.x));
  readability = mix(1.0, readability, smoothstep(0.0, 0.20, y));
  gl_FragColor = vec4(mix(vec3(1.0), color, coverage * readability), 1.0);
}`;

class WorkspaceRibbon extends HTMLElement {
  connectedCallback() {
    this.canvas = document.createElement('canvas');
    this.append(this.canvas);
    const gl = this.canvas.getContext('webgl', { alpha: false, antialias: true, powerPreference: 'low-power' });
    if (!gl) return;
    this.gl = gl;
    const shader = (type, source) => {
      const result = gl.createShader(type);
      gl.shaderSource(result, source); gl.compileShader(result);
      if (!gl.getShaderParameter(result, gl.COMPILE_STATUS)) { gl.deleteShader(result); return null; }
      return result;
    };
    const fragmentSource = gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT).precision ? fragment : fragment.replace('precision highp float;', 'precision mediump float;');
    const vs = shader(gl.VERTEX_SHADER, vertex), fs = shader(gl.FRAGMENT_SHADER, fragmentSource);
    if (!vs || !fs) return;
    const program = gl.createProgram();
    gl.attachShader(program, vs); gl.attachShader(program, fs); gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    const buffer = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, -1,1, 1,-1, 1,1]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'position');
    gl.enableVertexAttribArray(position); gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    this.uniforms = Object.fromEntries(['resolution', 'time', 'curve', 'heroHeight', 'sectionEnd', 'pixelRatio', 'darkBlue', 'midBlue', 'lightBlue'].map(name => [name, gl.getUniformLocation(program, name)]));
    const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
    gl.uniform3fv(this.uniforms.darkBlue, rgb(settings.colors[0]));
    gl.uniform3fv(this.uniforms.midBlue, rgb(settings.colors[1]));
    gl.uniform3fv(this.uniforms.lightBlue, rgb(settings.colors[2]));
    gl.uniform1f(this.uniforms.curve, settings.curve);
    this.motion = matchMedia('(prefers-reduced-motion: reduce)');
    this.resize = () => { const ratio = Math.min(devicePixelRatio || 1, 1.5); this.canvas.width = Math.max(1, Math.round(this.clientWidth * ratio)); this.canvas.height = Math.max(1, Math.round(this.clientHeight * ratio)); gl.viewport(0, 0, this.canvas.width, this.canvas.height); gl.uniform2f(this.uniforms.resolution, this.canvas.width, this.canvas.height); gl.uniform1f(this.uniforms.heroHeight, this.parentElement.querySelector('.hero').offsetHeight * ratio); gl.uniform1f(this.uniforms.sectionEnd, this.clientHeight * ratio); gl.uniform1f(this.uniforms.pixelRatio, ratio); this.draw(); };
    this.draw = () => { gl.uniform1f(this.uniforms.time, this.motion.matches ? 0 : performance.now() * 0.001 * settings.speed); gl.drawArrays(gl.TRIANGLES, 0, 6); };
    this.tick = () => { this.draw(); if (!this.motion.matches && !document.hidden && this.visible) this.frame = requestAnimationFrame(this.tick); };
    this.update = () => { cancelAnimationFrame(this.frame); this.tick(); };
    this.observer = new ResizeObserver(this.resize); this.observer.observe(this);
    this.intersection = new IntersectionObserver(entries => { this.visible = entries[0].isIntersecting; this.update(); }); this.intersection.observe(this);
    this.motion.addEventListener('change', this.update); document.addEventListener('visibilitychange', this.update);
    this.resize();
  }
  disconnectedCallback() { cancelAnimationFrame(this.frame); this.observer?.disconnect(); this.intersection?.disconnect(); this.motion?.removeEventListener('change', this.update); document.removeEventListener('visibilitychange', this.update); }
}
customElements.define('workspace-ribbon', WorkspaceRibbon);
