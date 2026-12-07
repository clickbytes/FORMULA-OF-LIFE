// FORMULA-OF-LIFE maquette framework: WebGL2 helpers (FW.gl). Three programs: shaded balls, glows, flat lines and
// triangles; one interleaved buffer layout (position, colour, and a point size for balls and glows).
(function (root) {
  "use strict";
  const FW = (root.FW = root.FW || {});
  function shader(gl, type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  }
  function program(gl, vs, fs) {
    const q = gl.createProgram();
    gl.attachShader(q, shader(gl, gl.VERTEX_SHADER, vs));
    gl.attachShader(q, shader(gl, gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(q);
    if (!gl.getProgramParameter(q, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(q));
    return q;
  }
  const VS_PTS = `#version 300 es
    in vec3 pos; in vec4 col; in float size; uniform mat4 mvp; uniform float scale; out vec4 vcol;
    void main() { gl_Position = mvp * vec4(pos, 1.0); gl_PointSize = size * scale / gl_Position.w; vcol = col; }`;
  const FS_BALL = `#version 300 es
    precision mediump float; in vec4 vcol; out vec4 o;
    void main() { vec2 d = gl_PointCoord - 0.5; float r = dot(d, d); if (r > 0.25) discard;
      float shade = 0.55 + 0.45 * (1.0 - r * 4.0); o = vec4(vcol.rgb * shade, vcol.a); }`;
  const FS_GLOW = `#version 300 es
    precision mediump float; in vec4 vcol; out vec4 o;
    void main() { float r = length(gl_PointCoord - 0.5) * 2.0; if (r > 1.0) discard;
      float core = smoothstep(0.35, 0.0, r), halo = pow(1.0 - r, 2.0);
      o = vec4(mix(vcol.rgb, vec3(1.0), core * 0.6), vcol.a * (0.25 * halo + core)); }`;
  const VS_FLAT = `#version 300 es
    in vec3 pos; in vec4 col; uniform mat4 mvp; out vec4 vcol;
    void main() { gl_Position = mvp * vec4(pos, 1.0); vcol = col; }`;
  const FS_FLAT = `#version 300 es
    precision mediump float; in vec4 vcol; out vec4 o; void main() { o = vcol; }`;

  function setup(gl) {
    const progs = { pts: program(gl, VS_PTS, FS_BALL), glow: program(gl, VS_PTS, FS_GLOW), flat: program(gl, VS_FLAT, FS_FLAT) };
    const buffer = (prog, pts) => {
      const vao = gl.createVertexArray(), b = gl.createBuffer(), stride = pts ? 8 : 7;
      gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      const attr = (name, n, off) => {
        const loc = gl.getAttribLocation(prog, name);
        if (loc < 0) return;
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, n, gl.FLOAT, false, stride * 4, off * 4);
      };
      attr("pos", 3, 0); attr("col", 4, 3);
      if (pts) attr("size", 1, 7);
      gl.bindVertexArray(null);
      return { vao, b, count: 0, stride };
    };
    return { progs, buffer };
  }
  function upload(gl, buf, data) { gl.bindBuffer(gl.ARRAY_BUFFER, buf.b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW); buf.count = data.length / buf.stride; }

  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  const scale = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const norm = (a) => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  function persp(fovy, aspect, near, far) {
    const f = 1 / Math.tan(fovy / 2), nf = 1 / (near - far);
    return [f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) * nf, -1, 0, 0, 2 * far * near * nf, 0];
  }
  function lookAt(eye, t, up) {
    const z = norm(sub(eye, t)), x = norm(cross(up, z)), y = cross(z, x);
    return [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, eye), -dot(y, eye), -dot(z, eye), 1];
  }
  function mul(a, b) {
    const o = new Array(16).fill(0);
    for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k];
    return o;
  }
  function project(m, v, w, h) {
    const X = m[0] * v[0] + m[4] * v[1] + m[8] * v[2] + m[12], Y = m[1] * v[0] + m[5] * v[1] + m[9] * v[2] + m[13], W = m[3] * v[0] + m[7] * v[1] + m[11] * v[2] + m[15];
    return W <= 0 ? null : [(X / W * 0.5 + 0.5) * w, (1 - (Y / W * 0.5 + 0.5)) * h];
  }
  FW.gl = { setup, upload, persp, lookAt, mul, project, sub, add, scale, dot, cross, norm };
})(this);
