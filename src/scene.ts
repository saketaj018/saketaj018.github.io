import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export function launch(canvas: HTMLCanvasElement) {
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(32, 1, 0.1, 80);
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    preserveDrawingBuffer: true,
  });
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  const pmrem = new T.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  scene.environment = pmrem.fromScene(room, 0.04).texture;
  scene.environmentIntensity = 0.45;
  pmrem.dispose();
  room.dispose();
  camera.position.set(0, 0, 8.8);
  const pi = Math.PI;
  function group(parent: T.Object3D, x = 0, y = 0, z = 0) {
    const g = new T.Group();
    parent.add(g);
    g.position.set(x, y, z);
    return g;
  }
  const rig = group(scene),
    head = group(rig, 0, 0.53, 0),
    suit = group(rig);
  const mat = (color: number, metalness = 0.35, roughness = 0.38) =>
    new T.MeshStandardMaterial({ color, metalness, roughness });
  const porcelain = mat(0xdedbd1, 0.45, 0.28),
    alloy = mat(0x85909c, 0.85, 0.28),
    carbon = mat(0x151821, 0.58, 0.38),
    rubber = mat(0x080a10, 0.12, 0.62),
    orange = mat(0xff500d, 0.46, 0.26);
  const visor = new T.MeshPhysicalMaterial({
    color: 0x070912,
    metalness: 0.76,
    roughness: 0.16,
    clearcoat: 1,
    clearcoatRoughness: 0.13,
    envMapIntensity: 0.8,
  });
  const led = new T.MeshBasicMaterial({ color: 0xff6527, toneMapped: false }),
    white = new T.MeshBasicMaterial({ color: 0xffebcc, toneMapped: false });
  function mesh(
    parent: T.Object3D,
    geo: T.BufferGeometry,
    m: T.Material,
    x: number,
    y: number,
    z: number,
  ) {
    const o = new T.Mesh(geo, m);
    o.position.set(x, y, z);
    parent.add(o);
    return o;
  }
  function box(
    g: T.Object3D,
    m: T.Material,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    r = 0.04,
  ) {
    return mesh(g, new RoundedBoxGeometry(w, h, d, 2, r), m, x, y, z);
  }
  function ball(
    g: T.Object3D,
    m: T.Material,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
  ) {
    const o = mesh(g, new T.SphereGeometry(1, 64, 44), m, x, y, z);
    o.scale.set(w, h, d);
    return o;
  }
  function disc(
    g: T.Object3D,
    m: T.Material,
    x: number,
    y: number,
    z: number,
    r: number,
    h: number,
  ) {
    return mesh(g, new T.CylinderGeometry(r, r, h, 64), m, x, y, z);
  }
  function rim(
    g: T.Object3D,
    m: T.Material,
    x: number,
    y: number,
    z: number,
    r: number,
    t: number,
  ) {
    return mesh(g, new T.TorusGeometry(r, t, 10, 72), m, x, y, z);
  }
  function cable(g: T.Object3D, m: T.Material, r: number, ...pts: number[][]) {
    const curve = new T.CatmullRomCurve3(pts.map((p) => new T.Vector3(...p)));
    return mesh(g, new T.TubeGeometry(curve, 36, r, 8, false), m, 0, 0, 0);
  }
  function decal(
    g: T.Object3D,
    text: string,
    x: number,
    y: number,
    z: number,
    width: number,
    c = "#222631",
  ) {
    const el = document.createElement("canvas");
    el.width = 512;
    el.height = 128;
    const ctx = el.getContext("2d")!;
    ctx.font = "bold 85px monospace";
    ctx.fillStyle = c;
    ctx.textAlign = "center";
    ctx.fillText(text, 256, 94);
    const map = new T.CanvasTexture(el);
    map.colorSpace = T.SRGBColorSpace;
    return mesh(
      g,
      new T.PlaneGeometry(width, width / 4),
      new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false }),
      x,
      y,
      z,
    );
  }
  // Pressurized shell, wraparound glass and layered lower face guard.
  ball(head, porcelain, 0, 0.04, -0.06, 1.11, 1.22, 1.15);
  ball(head, rubber, 0, -0.045, 0.28, 1.09, 1.01, 1.11);
  ball(head, alloy, 0, -0.06, 0.35, 1.07, 0.95, 1.108);
  ball(head, visor, 0, -0.065, 0.389, 1.055, 0.916, 1.1);
  const brow = box(head, carbon, 0, 0.91, 0.655, 0.54, 0.15, 0.29, 0.05);
  brow.rotation.x = 0.48;
  box(head, led, 0, 0.926, 0.803, 0.23, 0.028, 0.015);
  // Light reflected in the faceplate follows its ellipsoidal surface.
  for (const h of [0.18, 0.215]) {
    const pts = Array.from({ length: 27 }, (_, i) => {
      const a = -0.92 + i * 0.061,
        v = h + 0.09 * Math.sin(a * 1.9);
      return [
        1.059 * Math.cos(v) * Math.sin(a),
        0.916 * Math.sin(v) - 0.065,
        0.389 + 1.104 * Math.cos(v) * Math.cos(a),
      ];
    });
    cable(head, h === 0.18 ? led : orange, h === 0.18 ? 0.016 : 0.005, ...pts);
  }
  for (let i = 0; i < 7; i++)
    box(
      head,
      i < 4 ? white : carbon,
      -0.14 + 0.048 * i,
      0.032,
      1.49,
      0.023,
      0.016,
      0.009,
    );
  const chin = box(head, porcelain, 0, -0.89, 0.825, 1.12, 0.44, 0.53, 0.16);
  chin.rotation.x = -0.32;
  box(head, carbon, 0, -0.87, 1.11, 0.63, 0.237, 0.087, 0.06).rotation.x =
    -0.32;
  for (let i = -3; i <= 3; i++)
    box(head, alloy, i * 0.072, -0.875, 1.165, 0.022, 0.146, 0.018).rotation.x =
      -0.32;
  for (const side of [-1, 1]) {
    const ear = group(head, side * 1.023, -0.027, 0.015);
    ear.rotation.z = (-side * pi) / 2;
    for (const [material, r, y, h] of [
      [rubber, 0.609, 0, 0.21],
      [alloy, 0.575, 0.12, 0.105],
      [carbon, 0.54, 0.185, 0.08],
      [orange, 0.478, 0.234, 0.04],
      [porcelain, 0.434, 0.265, 0.11],
      [carbon, 0.335, 0.328, 0.02],
    ] as const)
      disc(ear, material, 0, y, 0, r, h);
    rim(ear, alloy, 0, 0.346, 0, 0.275, 0.012).rotation.x = pi / 2;
    for (let j = 0; j < 12; j++)
      box(
        ear,
        j < 4 ? led : alloy,
        0.231 * Math.cos((j * pi) / 6),
        0.347,
        0.231 * Math.sin((j * pi) / 6),
        0.048,
        0.012,
        0.021,
      ).rotation.y = (-j * pi) / 6;
    disc(ear, alloy, 0, 0.36, 0, 0.13, 0.033);
    disc(ear, rubber, 0, 0.38, 0, 0.087, 0.025);
    box(
      head,
      porcelain,
      side * 0.8,
      -0.691,
      0.56,
      0.37,
      0.47,
      0.89,
      0.12,
    ).rotation.x = 0.48;
    box(
      head,
      carbon,
      side * 0.971,
      -0.656,
      0.56,
      0.09,
      0.275,
      0.48,
      0.06,
    ).rotation.x = 0.48;
    for (let j = 0; j < 4; j++)
      box(
        head,
        alloy,
        side * 1.026,
        -0.623 - 0.033 * j,
        0.431 + j * 0.078,
        0.023,
        0.154,
        0.031,
      ).rotation.x = 0.48;
    box(head, carbon, side * 0.99, 0.35, -0.642, 0.38, 0.33, 0.38);
    box(head, alloy, side * 0.989, 0.735, -0.664, 0.086, 0.56, 0.085);
    box(head, led, side * 0.989, 1.016, -0.664, 0.083, 0.057, 0.082);
    cable(
      head,
      rubber,
      0.074,
      [side * 1.15, -0.38, -0.24],
      [side * 1.19, -0.8, -0.19],
      [side * 0.895, -1.19, 0.26],
      [side * 0.83, -1.28, 0.29],
    );
    cable(
      head,
      orange,
      0.025,
      [side * 1.13, -0.38, -0.31],
      [side * 1.24, -0.92, -0.25],
      [side * 0.88, -1.25, 0.21],
    );
  }
  disc(suit, rubber, 0, -0.76, 0, 0.713, 0.9);
  for (let j = 0; j < 8; j++)
    disc(suit, j === 5 ? alloy : carbon, 0, -0.52 - j * 0.069, 0, 0.752, 0.045);
  ball(suit, carbon, 0, -2.25, -0.12, 1.73, 1.31, 1.03);
  for (const [y, r, m] of [
    [-0.9, 0.88, alloy],
    [-0.98, 0.95, orange],
    [-1.07, 1, carbon],
    [-1.16, 1.075, porcelain],
  ] as const)
    rim(suit, m, 0, y, 0, r, 0.088).rotation.x = pi / 2;
  for (const s of [-1, 1]) {
    box(
      suit,
      carbon,
      s * 1.32,
      -1.54,
      -0.57,
      0.69,
      1.54,
      0.63,
      0.17,
    ).rotation.z = s * -0.28;
    ball(suit, rubber, s * 1.59, -2, 0.01, 0.678, 0.89, 0.69);
    const pad = group(suit, s * 1.64, -1.71, 0.05);
    pad.rotation.z = -s * 0.37;
    box(pad, porcelain, 0, 0, 0, 1.18, 0.896, 1.39, 0.32);
    box(pad, orange, 0, -0.298, 0, 1.185, 0.105, 1.399, 0.058);
    box(pad, carbon, 0, 0.065, 0.683, 0.61, 0.16, 0.05);
    for (let j = 0; j < 5; j++)
      box(
        pad,
        j === 0 ? led : alloy,
        -0.197 + j * 0.093,
        0.065,
        0.716,
        0.043,
        0.093,
        0.022,
      );
    const strap = group(suit, s * 0.907, -1.915, 0.718);
    strap.rotation.z = -s * 0.25;
    box(strap, rubber, 0, 0, 0, 0.346, 1.38, 0.24);
    box(strap, alloy, 0, 0.18, 0.14, 0.389, 0.33, 0.08);
    box(strap, carbon, 0, 0.18, 0.19, 0.27, 0.2, 0.034);
    for (let j = 0; j < 5; j++)
      box(strap, orange, 0, -0.088 - j * 0.072, 0.129, 0.2, 0.025, 0.018);
  }
  box(suit, porcelain, 0, -1.86, 0.904, 1.27, 0.842, 0.282, 0.13);
  decal(suit, "SK / 01", 0, -1.679, 1.051, 0.928);
  box(suit, rubber, 0, -1.99, 1.054, 0.936, 0.15, 0.051);
  for (let j = 0; j < 11; j++)
    box(
      suit,
      j < 3 ? led : alloy,
      -0.37 + j * 0.074,
      -1.99,
      1.088,
      0.046,
      0.066,
      0.024,
    );
  const light = (c: number, x: number, y: number, z: number, i: number) => {
    const l = new T.DirectionalLight(c, i);
    l.position.set(x, y, z);
    scene.add(l);
  };
  light(0xffedd7, -3, 5, 3, 2.6);
  light(0xff511c, 4, 1, -3, 8);
  light(0x7287ff, -3, 1, -4, 5);
  const pointer = { x: 0, y: 0 },
    ease = { x: 0, y: 0 };
  let yaw = 0,
    drag: number | null = null,
    dirty = true;
  function resize() {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    dirty = true;
  }
  new ResizeObserver(resize).observe(canvas);
  resize();
  window.addEventListener("pointermove", (e) => {
    pointer.x = (e.clientX / innerWidth) * 2 - 1;
    pointer.y = (e.clientY / innerHeight) * 2 - 1;
    if (drag !== null) {
      yaw += (e.clientX - drag) * 0.009;
      drag = e.clientX;
      dirty = true;
    }
  });
  canvas.onpointerdown = (e) => {
    drag = e.clientX;
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onlostpointercapture = () => (drag = null);
  canvas.ondblclick = () => {
    yaw = 0;
    dirty = true;
  };
  let start = performance.now(),
    last = 0,
    shown = true;
  new IntersectionObserver(([entry]) => {
    shown = entry.isIntersecting;
    dirty = true;
  }).observe(canvas);
  const render = (now: number) => {
    requestAnimationFrame(render);
    const still = document.body.classList.contains("still");
    if (!shown || document.hidden || (!dirty && (still || now - last < 32)))
      return;
    dirty = false;
    last = now;
    const t = (now - start) / 1000;
    const progress = still
      ? 0
      : Math.min(1, Math.max(0, scrollY / innerHeight));
    ease.x += (pointer.x - ease.x) * 0.075;
    ease.y += (pointer.y - ease.y) * 0.075;
    rig.rotation.y = -0.32 + yaw + progress * 1.25;
    rig.rotation.z = 0.018;
    head.rotation.y =
      -0.15 + (still ? 0 : ease.x * 0.24 + 0.07 * Math.sin(t * 0.75));
    head.rotation.x =
      0.047 + (still ? 0 : ease.y * 0.16 + 0.025 * Math.sin(t * 1.3));
    rig.position.y = 0.075 + (still ? 0 : 0.028 * Math.sin(t * 1.5));
    camera.position.z = 8.8 - progress * 1.6;
    renderer.render(scene, camera);
    canvas.classList.add("ready");
  };
  new MutationObserver(() => (dirty = true)).observe(document.body, {
    attributes: true,
    attributeFilter: ["class"],
  });
  render(start);
}
