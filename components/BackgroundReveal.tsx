"use client";

import { useEffect, useRef } from "react";

// A hidden layer of code sits behind the whole page. A soft, wobbling window
// follows the pointer and shows it. Clicking or tapping sends the window wide
// for a moment.

const TILE = 512; // WebGL can only repeat textures sized in powers of two

function drawTile(c: CanvasRenderingContext2D) {
  c.font = "22px ui-monospace, monospace";
  const text = "01101 ssh AWS 443 sudo nmap Azure SEC+ 10110 ";
  for (let row = 0; row < 16; row++) {
    c.fillStyle = row % 3 === 0 ? "#45454e" : "#2c2c33";
    c.fillText(text.repeat(2).slice((row * 7) % text.length), 0, 24 + row * 32);
  }
}

const vertex = `
attribute vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }`;

const fragment = `
precision highp float;
uniform sampler2D tile;
uniform vec2 pointer;
uniform float radius, time, ratio, height;
void main() {
  vec2 at = vec2(gl_FragCoord.x / ratio, height - gl_FragCoord.y / ratio);
  vec2 d = at - pointer;
  float a = atan(d.y, d.x);
  float edge = radius * (1.0 + 0.12 * sin(a * 3.0 + time * 2.0) + 0.08 * sin(a * 5.0 - time * 3.0));
  float mask = radius > 1.0 ? 1.0 - smoothstep(edge * 0.55, edge, length(d)) : 0.0;
  gl_FragColor = texture2D(tile, at / ${TILE}.0) * mask; // premultiplied alpha
}`;

export default function BackgroundReveal() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl");
    if (!canvas || !gl) return; // without WebGL the page is simply plain

    const program = gl.createProgram()!;
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const p = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(p);
    gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);

    const layer = document.createElement("canvas");
    layer.width = layer.height = TILE;
    drawTile(layer.getContext("2d")!);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, layer);

    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const u = {
      pointer: uniform("pointer"),
      radius: uniform("radius"),
      time: uniform("time"),
      ratio: uniform("ratio"),
      height: uniform("height"),
    };

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const at = { x: 0, y: 0 };
    const goal = { x: 0, y: 0 };
    let radius = 0;
    let pulse = 0;
    let over = false;
    let frame = 0;

    function resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = window.innerWidth * ratio;
      canvas!.height = window.innerHeight * ratio;
      gl!.viewport(0, 0, canvas!.width, canvas!.height);
      gl!.uniform1f(u.ratio, ratio);
      gl!.uniform1f(u.height, window.innerHeight);
      start();
    }
    function render(now: number) {
      frame = 0;
      const ease = still ? 1 : 0.14;
      at.x += (goal.x - at.x) * ease;
      at.y += (goal.y - at.y) * ease;
      pulse *= 0.93;
      radius += ((over ? 220 : 0) + pulse - radius) * ease;
      gl!.uniform2f(u.pointer, at.x, at.y);
      gl!.uniform1f(u.radius, radius);
      gl!.uniform1f(u.time, still ? 0 : now / 1000);
      gl!.drawArrays(gl!.TRIANGLES, 0, 3);
      // Keep animating only while there is something on screen.
      if (!still && (over || radius > 1)) start();
    }
    function start() {
      if (!frame) frame = requestAnimationFrame(render);
    }
    function move(x: number, y: number) {
      if (!over && radius < 1) Object.assign(at, { x, y }); // open where the pointer is
      Object.assign(goal, { x, y });
      over = true;
      start();
    }
    function leave() {
      over = false;
      start();
    }

    const onMouse = (e: PointerEvent) => e.pointerType !== "touch" && move(e.clientX, e.clientY);
    const onTouch = (e: TouchEvent) => move(e.touches[0].clientX, e.touches[0].clientY);
    const onDown = () => {
      if (!still) pulse = 260;
      start();
    };

    const listeners = [
      [window, "resize", resize],
      [window, "pointermove", onMouse],
      [window, "pointerdown", onDown],
      [window, "touchstart", onTouch],
      [window, "touchmove", onTouch],
      [window, "touchend", leave],
      [window, "touchcancel", leave],
      [window, "blur", leave],
      [document.documentElement, "pointerleave", leave],
    ] as [EventTarget, string, EventListener][];
    for (const [target, type, fn] of listeners) target.addEventListener(type, fn, { passive: true });
    resize();

    return () => {
      cancelAnimationFrame(frame);
      for (const [target, type, fn] of listeners) target.removeEventListener(type, fn);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />;
}
