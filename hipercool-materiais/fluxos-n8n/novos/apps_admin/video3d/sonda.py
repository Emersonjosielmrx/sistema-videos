# -*- coding: utf-8 -*-
"""Sonda: o navegador consegue desenhar em 3D e gravar MP4 dentro de uma página isolada como as do n8n?
Usa os cabeçalhos reais de uma página no ar, mas a página de teste é entregue pelo próprio Playwright (não toca no servidor)."""
import json
import shutil
import subprocess
import sys
import urllib.request
from pathlib import Path

from playwright.sync_api import sync_playwright

A = Path(__file__).parent
sys.stdout.reconfigure(encoding="utf-8", errors="replace")
B = f"https://{sys.argv[1]}.inovareinteligenciaartificial.com/webhook/"
r = urllib.request.urlopen(urllib.request.Request(B + "pet3-tv", headers={"User-Agent": "Mozilla/5.0"}), timeout=40)
cab = {k: v for k, v in r.headers.items() if k.lower() in ("content-security-policy", "content-type", "x-content-type-options", "cross-origin-opener-policy", "permissions-policy")}
print("cabeçalhos:", json.dumps(cab, ensure_ascii=False))

PAG = r"""<!DOCTYPE html><meta charset="utf-8"><script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.js","three/addons/":"https://cdn.jsdelivr.net/npm/three@0.187.0/examples/jsm/"} }</script>
<script type="module">
const R = {};
window.onerror = m => { R.erro = String(m); };
try {
  R.seguro = isSecureContext; R.origem = String(origin);
  R.temVideo = typeof VideoEncoder; R.temAudio = typeof AudioEncoder;
  const V = { width: 1080, height: 1920, bitrate: 8e6, framerate: 30, avc: { format: 'avc' } };
  for (const c of ['avc1.640028', 'avc1.4d0028', 'avc1.42e028']) R[c] = typeof VideoEncoder === 'function' && (await VideoEncoder.isConfigSupported({ ...V, codec: c })).supported;
  for (const c of ['mp4a.40.2', 'opus']) R[c] = typeof AudioEncoder === 'function' && (await AudioEncoder.isConfigSupported({ codec: c, sampleRate: 48000, numberOfChannels: 1, bitrate: 128000 })).supported;
  const THREE = await import('three'); R.three = THREE.REVISION;
  await import('three/addons/loaders/GLTFLoader.js'); R.addons = true;
  const M = await import('https://cdn.jsdelivr.net/npm/mp4-muxer@5.1.3/+esm'); R.muxer = Object.keys(M).slice(0, 4);
  const g = new THREE.WebGLRenderer({ preserveDrawingBuffer: true }); g.setSize(1080, 1920, false);
  const s = new THREE.Scene(), cam = new THREE.PerspectiveCamera(40, 1080 / 1920, .1, 50); cam.position.z = 4;
  const m = new THREE.Mesh(new THREE.BoxGeometry(), new THREE.MeshNormalMaterial()); s.add(m);
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1920; const x = c.getContext('2d');
  const svg = new Image(); svg.src = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><circle cx="100" cy="100" r="90" fill="gold"/></svg>'); await svg.decode();
  const cod = ['avc1.640028', 'avc1.4d0028', 'avc1.42e028'].find(k => R[k]);
  const aac = R['mp4a.40.2'] ? 'aac' : 'opus';
  const mux = new M.Muxer({ target: new M.ArrayBufferTarget(), video: { codec: 'avc', width: 1080, height: 1920 }, audio: { codec: aac, sampleRate: 48000, numberOfChannels: 1 }, fastStart: 'in-memory' });
  const ve = new VideoEncoder({ output: (a, b) => mux.addVideoChunk(a, b), error: e => { R.erroVideo = String(e); } }); ve.configure({ ...V, codec: cod });
  const ae = new AudioEncoder({ output: (a, b) => mux.addAudioChunk(a, b), error: e => { R.erroAudio = String(e); } }); ae.configure({ codec: aac === 'aac' ? 'mp4a.40.2' : 'opus', sampleRate: 48000, numberOfChannels: 1, bitrate: 128000 });
  const t0 = performance.now();
  for (let i = 0; i < 60; i++) {
    m.rotation.set(i / 20, i / 15, 0); g.render(s, cam); x.drawImage(g.domElement, 0, 0); x.drawImage(svg, 440, 200); x.font = '900 80px Arial'; x.fillStyle = '#fff'; x.fillText('Quadro ' + i, 340, 1300);
    const f = new VideoFrame(c, { timestamp: i * 1e6 / 30, duration: 1e6 / 30 }); ve.encode(f, { keyFrame: i % 30 === 0 }); f.close();
    while (ve.encodeQueueSize > 4) await new Promise(k => setTimeout(k, 2));
  }
  for (let i = 0; i < 2; i++) { const d = new Float32Array(48000).map((_, k) => Math.sin(k / 20) * .2); const a = new AudioData({ format: 'f32-planar', sampleRate: 48000, numberOfFrames: 48000, numberOfChannels: 1, timestamp: i * 1e6, data: d }); ae.encode(a); a.close(); }
  await ve.flush(); await ae.flush(); mux.finalize(); R.ms60quadros = Math.round(performance.now() - t0);
  const buf = new Uint8Array(mux.target.buffer); R.bytes = buf.length; let b = ''; for (let i = 0; i < buf.length; i += 32768) b += String.fromCharCode(...buf.subarray(i, i + 32768)); window.MP4 = btoa(b);
} catch (e) { R.parou = String(e && e.stack || e); }
window.FIM = R;
</script>"""
import base64  # noqa: E402

with sync_playwright() as p:
    nav = p.chromium.launch(executable_path=r"C:\Program Files\Google\Chrome\Application\chrome.exe", headless=True, args=["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"])
    pg = nav.new_page()
    pg.on("console", lambda m: print("console:", m.text[:300]) if m.type == "error" else None)
    pg.route(B + "sonda-local", lambda rt: rt.fulfill(status=200, headers={**cab, "Content-Type": "text/html; charset=utf-8"}, body=PAG))
    pg.goto(B + "sonda-local")
    pg.wait_for_function("window.FIM", timeout=90000)
    print(json.dumps(pg.evaluate("window.FIM"), ensure_ascii=False, indent=1))
    v = pg.evaluate("window.MP4 || ''")
    nav.close()
if v:
    (A / "sonda.mp4").write_bytes(base64.b64decode(v))
    x = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "stream=codec_name,width,height,nb_frames,duration", "-of", "compact", str(A / "sonda.mp4")], capture_output=True, text=True)
    print("ffprobe:", x.stdout, x.stderr)
print("node/npx:", shutil.which("node"), shutil.which("npx"))
