export type Vec3 = [number, number, number]

export interface LensCamera {
  eye: Vec3
  focal: number
  focus: number
  aperture: number
  fade: number
}

export interface LineStyle {
  thickness: number
  colors: [Vec3, Vec3]
  colorAxis: Vec3
  intensity?: number
  angles?: [number, number]
  position?: Vec3
  scale?: number
}

export interface DotStyle {
  size: [number, number]
  time?: number
  drift?: number
  intensity?: number
}

export interface Dot {
  center: Vec3
  color: Vec3
  seed: number
}

export interface LensMesh {
  vao: WebGLVertexArrayObject | null
  count: number
}

export type LensRenderer = NonNullable<ReturnType<typeof createLensRenderer>>

export const PALETTE = {
  background: rgb('#0c0816'),
  sky: rgb('#b4e2f9'),
  blue: rgb('#5f78ef'),
  purple: rgb('#8251e9'),
  orchid: rgb('#ad56e3'),
  pink: rgb('#df7bf5'),
}
export const ACCENT_COLORS = [PALETTE.sky, PALETTE.blue, PALETTE.purple, PALETTE.orchid, PALETTE.pink]

const LENS_GLSL = `#version 300 es
precision highp float;
uniform mat3 uView;
uniform vec3 uEye;
uniform vec2 uResolution;
uniform float uFocal;
uniform float uFocus;
uniform float uAperture;
uniform float uIntensity;
const float NEAR = 0.2;

float circleOfConfusion(float depth) {
  return min(uAperture * abs(1.0 / uFocus - 1.0 / depth), uResolution.y * 0.12);
}
vec2 project(vec3 p) {
  return p.xy / p.z * uFocal;
}
vec4 toClip(vec2 pixels) {
  return vec4(pixels / (uResolution * 0.5), 0.0, 1.0);
}`

const LINE_VERTEX = `${LENS_GLSL}
in vec2 aCorner;
in vec3 aStart;
in vec3 aEnd;
uniform mat3 uRotation;
uniform vec3 uPosition;
uniform float uScale;
uniform vec3 uColorStart;
uniform vec3 uColorEnd;
uniform vec3 uColorAxis;
uniform float uThickness;
uniform float uFade;
out vec2 vPoint;
out float vRadius;
out float vWidth;
out vec3 vColor;
flat out float vLength;

vec3 toView(vec3 p) {
  return uView * (uRotation * p * uScale + uPosition - uEye);
}

void main() {
  vec3 a = toView(aStart);
  vec3 b = toView(aEnd);
  if (a.z < NEAR && b.z < NEAR) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }
  if (a.z < NEAR) a = mix(a, b, (NEAR - a.z) / (b.z - a.z));
  if (b.z < NEAR) b = mix(b, a, (NEAR - b.z) / (a.z - b.z));

  vec2 start = project(a);
  vec2 end = project(b);
  float len = max(distance(start, end), 1e-3);
  vec2 direction = (end - start) / len;
  vec2 normal = vec2(-direction.y, direction.x);

  bool atEnd = aCorner.x > 0.5;
  float depth = atEnd ? b.z : a.z;
  float radius = max(circleOfConfusion(depth), 0.9);
  float along = atEnd ? len + radius : -radius;

  vPoint = vec2(along, aCorner.y * radius);
  vRadius = radius;
  vLength = len;
  vWidth = uThickness * uFocal / depth;
  vec3 local = atEnd ? aEnd : aStart;
  vColor = mix(uColorStart, uColorEnd, smoothstep(-1.1, 1.1, dot(local, uColorAxis)))
    * exp(-max(depth - uFocus, 0.0) * uFade) * uIntensity;
  gl_Position = toClip(start + direction * along + normal * vPoint.y);
}`

const LINE_FRAGMENT = `#version 300 es
precision highp float;
in vec2 vPoint;
in float vRadius;
in float vWidth;
in vec3 vColor;
flat in float vLength;
out vec4 color;

void main() {
  // Length of the segment seen through the lens disc centered on this pixel
  float chord = sqrt(max(vRadius * vRadius - vPoint.y * vPoint.y, 0.0));
  float covered = max(min(vLength, vPoint.x + chord) - max(0.0, vPoint.x - chord), 0.0);
  float light = vWidth * covered / (3.14159 * vRadius * vRadius);
  color = vec4(vColor * (1.0 - exp(-light * 2.6)), 1.0);
}`

const PARTICLE_VERTEX = `${LENS_GLSL}
in vec2 aCorner;
in vec3 aCenter;
in vec3 aColor;
in float aSeed;
uniform float uTime;
uniform float uDrift;
uniform vec2 uSize;
out vec2 vPoint;
out float vRadius;
out vec3 vColor;

void main() {
  vec3 drift = uDrift * sin(uTime * vec3(0.21, 0.17, 0.13) * (0.5 + aSeed) + aSeed * vec3(40.0, 70.0, 90.0));
  vec3 p = uView * (aCenter + drift - uEye);
  if (p.z < NEAR) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }
  float size = (uSize.x + uSize.y * aSeed) * uFocal / p.z;
  float radius = max(circleOfConfusion(p.z) * 1.15, size);
  vec2 corner = vec2(aCorner.x * 2.0 - 1.0, aCorner.y);
  vRadius = radius + 1.0;
  vPoint = corner * vRadius;
  vColor = aColor * uIntensity * min(1.0, 14.0 * size * size / (radius * radius) + 0.035);
  gl_Position = toClip(project(p) + vPoint);
}`

const PARTICLE_FRAGMENT = `#version 300 es
precision highp float;
in vec2 vPoint;
in float vRadius;
in vec3 vColor;
out vec4 color;

void main() {
  float d = length(vPoint);
  float rim = 0.75 + 0.5 * pow(min(d / vRadius, 1.0), 4.0);
  color = vec4(vColor * rim * (1.0 - smoothstep(vRadius - 2.0, vRadius, d)), 1.0);
}`

const SCREEN_VERTEX = `#version 300 es
in vec2 aCorner;
void main() {
  gl_Position = vec4(aCorner.x * 2.0 - 1.0, aCorner.y, 0.0, 1.0);
}`

const SCREEN_FRAGMENT = `#version 300 es
precision highp float;
uniform sampler2D uScene;
uniform vec3 uBackground;
out vec4 color;

void main() {
  vec3 light = 1.0 - exp(-texelFetch(uScene, ivec2(gl_FragCoord.xy), 0).rgb * 1.25);
  // Dithering hides the banding of the very dark gradients
  float noise = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  color = vec4(uBackground + light * (1.0 - uBackground) + (noise - 0.5) / 255.0, 1.0);
}`

function rgb(hex: string): Vec3 {
  return [1, 3, 5].map(i => Number.parseInt(hex.slice(i, i + 2), 16) / 255) as Vec3
}

export function normalize(v: Vec3): Vec3 {
  const length = Math.hypot(...v)
  return [v[0] / length, v[1] / length, v[2] / length]
}

export function dot(a: Vec3, b: Vec3) {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
}

function cross(a: Vec3, b: Vec3): Vec3 {
  return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
}

function rotation(z: number, x: number) {
  const [cz, sz, cx, sx] = [Math.cos(z), Math.sin(z), Math.cos(x), Math.sin(x)]
  return [cz, cx * sz, sx * sz, -sz, cx * cz, sx * cz, 0, -sx, cx]
}

export function cameraAxes(eye: Vec3) {
  const forward = normalize([-eye[0], -eye[1], -eye[2]])
  const right = normalize(cross(forward, [0, 0, 1]))
  return { right, up: cross(right, forward), forward }
}

export function createLensRenderer(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false })
  if (!gl || !(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'))) {
    return null
  }

  const createProgram = (vertex: string, fragment: string) => {
    const program = gl.createProgram()!
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const shader = gl.createShader(type)!
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      gl.attachShader(program, shader)
    }
    gl.bindAttribLocation(program, 0, 'aCorner')
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS) && !gl.isContextLost()) {
      const logs = gl.getAttachedShaders(program)?.map(shader => gl.getShaderInfoLog(shader))
      throw new Error(`Lens renderer: ${gl.getProgramInfoLog(program)} ${logs?.join(' ')}`)
    }
    const locations = new Map<string, WebGLUniformLocation | null>()
    const uniform = (name: string) => {
      if (!locations.has(name)) locations.set(name, gl.getUniformLocation(program, name))
      return locations.get(name)!
    }
    return { program, uniform }
  }

  const lines = createProgram(LINE_VERTEX, LINE_FRAGMENT)
  const particles = createProgram(PARTICLE_VERTEX, PARTICLE_FRAGMENT)
  const screen = createProgram(SCREEN_VERTEX, SCREEN_FRAGMENT)

  const corners = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, corners)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, -1, 1, -1, 0, 1, 1, 1]), gl.STATIC_DRAW)

  const createInstances = (program: WebGLProgram, data: Float32Array, attributes: [string, number][]) => {
    const vao = gl.createVertexArray()
    gl.bindVertexArray(vao)
    gl.bindBuffer(gl.ARRAY_BUFFER, corners)
    gl.enableVertexAttribArray(0)
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW)
    const stride = attributes.reduce((sum, [, size]) => sum + size, 0)
    let offset = 0
    for (const [name, size] of attributes) {
      const location = gl.getAttribLocation(program, name)
      gl.enableVertexAttribArray(location)
      gl.vertexAttribPointer(location, size, gl.FLOAT, false, stride * 4, offset * 4)
      gl.vertexAttribDivisor(location, 1)
      offset += size
    }
    return { vao, count: data.length / stride }
  }

  const texture = gl.createTexture()
  const framebuffer = gl.createFramebuffer()
  gl.bindTexture(gl.TEXTURE_2D, texture)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST)
  gl.blendFunc(gl.ONE, gl.ONE)

  const drawMesh = ({ vao, count }: LensMesh) => {
    gl.bindVertexArray(vao)
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, count)
  }

  return {
    createLines(segments: number[]): LensMesh {
      return createInstances(lines.program, new Float32Array(segments), [['aStart', 3], ['aEnd', 3]])
    },

    createDots(dots: Dot[]): LensMesh {
      const data = dots.flatMap(({ center, color, seed }) => [...center, ...color, seed])
      return createInstances(particles.program, new Float32Array(data), [['aCenter', 3], ['aColor', 3], ['aSeed', 1]])
    },

    resize(width: number, height: number, pixelRatio: number) {
      canvas.width = Math.max(1, Math.round(width * pixelRatio))
      canvas.height = Math.max(1, Math.round(height * pixelRatio))
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, canvas.width, canvas.height, 0, gl.RGBA, gl.HALF_FLOAT, null)
      gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer)
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0)
      gl.viewport(0, 0, canvas.width, canvas.height)
    },

    begin({ eye, focal, focus, aperture, fade }: LensCamera) {
      const { right, up, forward } = cameraAxes(eye)
      const view = [0, 1, 2].flatMap(i => [right[i]!, up[i]!, forward[i]!])
      for (const { program, uniform } of [lines, particles]) {
        gl.useProgram(program)
        gl.uniformMatrix3fv(uniform('uView'), false, view)
        gl.uniform3fv(uniform('uEye'), eye)
        gl.uniform2f(uniform('uResolution'), canvas.width, canvas.height)
        gl.uniform1f(uniform('uFocal'), focal)
        gl.uniform1f(uniform('uFocus'), focus)
        gl.uniform1f(uniform('uAperture'), focal * aperture)
      }
      gl.useProgram(lines.program)
      gl.uniform1f(lines.uniform('uFade'), fade)

      gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer)
      gl.clearColor(0, 0, 0, 1)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.enable(gl.BLEND)
    },

    drawLines(mesh: LensMesh, style: LineStyle) {
      const { uniform } = lines
      gl.useProgram(lines.program)
      gl.uniformMatrix3fv(uniform('uRotation'), false, rotation(...style.angles ?? [0, 0]))
      gl.uniform3fv(uniform('uPosition'), style.position ?? [0, 0, 0])
      gl.uniform1f(uniform('uScale'), style.scale ?? 1)
      gl.uniform1f(uniform('uThickness'), style.thickness)
      gl.uniform1f(uniform('uIntensity'), style.intensity ?? 1)
      gl.uniform3fv(uniform('uColorStart'), style.colors[0])
      gl.uniform3fv(uniform('uColorEnd'), style.colors[1])
      gl.uniform3fv(uniform('uColorAxis'), style.colorAxis)
      drawMesh(mesh)
    },

    drawDots(mesh: LensMesh, style: DotStyle) {
      const { uniform } = particles
      gl.useProgram(particles.program)
      gl.uniform1f(uniform('uTime'), style.time ?? 0)
      gl.uniform1f(uniform('uDrift'), style.drift ?? 0)
      gl.uniform2fv(uniform('uSize'), style.size)
      gl.uniform1f(uniform('uIntensity'), style.intensity ?? 1)
      drawMesh(mesh)
    },

    end() {
      gl.bindFramebuffer(gl.FRAMEBUFFER, null)
      gl.disable(gl.BLEND)
      gl.useProgram(screen.program)
      gl.uniform3fv(screen.uniform('uBackground'), PALETTE.background)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    },

    destroy() {
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    },
  }
}
