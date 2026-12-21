"use client";

import { useState, useEffect, useRef } from "react";

const camLinks = [
  { name: "Santa Claus Village, Rovaniemi", road: "Rovaniemi", url: "", embedUrl: "https://www.youtube.com/embed/e90mfzdBBb8", noAnim: true, isEmbed: true },

  { name: "Lordin Aukio, Rovaniemi", road: "Rovaniemi", url: "https://www.rovaniemi.fi/roikpiwebcamimages/Kamera4_00001.jpg", noAnim: true },

  { name: "Näkymä Helsingistä, EK", road: "Helsinki", url: "", embedUrl: "https://www.youtube.com/embed/LMZQ7eFhm58", noAnim: true, isEmbed: true },
  { name: "Helsingin satama - Länsisatama - eteläinen kamera", road: "Helsinki", url: "", embedUrl: "https://www.youtube.com/embed/6hPWq2IG08M", noAnim: true, isEmbed: true },
  { name: "Pasila Overhead Cam", road: "Helsinki", url: "https://frames8.enlapser.cloud/506389784/en/frame_service/", noAnim: true },
  { name: "Paloheinä", road: "Helsinki", url: "https://esoypic.eu/images/paloheina.jpg", noAnim: true },

  { name: "Zero Point, Levi Ski Resort", road: "Other", url: "", embedUrl: "https://www.youtube.com/embed/LwihxyJ4V20", noAnim: true, isEmbed: true },
  { name: "South Point, Levi Ski Resort", road: "Other", url: "", embedUrl: "https://www.youtube.com/embed/89vRm9bb9_c", noAnim: true, isEmbed: true },
  { name: "Village View, Levi Ski Resort", road: "Other", url: "", embedUrl: "https://www.youtube.com/embed/X7tdyNFpp1g", noAnim: true, isEmbed: true },
  
  { name: "Turun kauppatori, Torilive", road: "Other", url: "", embedUrl: "https://www.youtube.com/embed/KLQLeZ9vjt4", noAnim: true, isEmbed: true },
  
  { name: "Earth Cam, International Space Station", road: "Space", url: "", embedUrl: "https://www.youtube.com/embed/vytmBNhc9ig", noAnim: true, isEmbed: true },
  { name: "Vessel Cam, International Space Station", road: "Space", url: "", embedUrl: "https://www.youtube.com/embed/sWasdbDVNvc", noAnim: true, isEmbed: true },

  { name: "Shibuya Crossing, Tokyo, Japan", road: "Other", url: "", embedUrl: "https://www.youtube.com/embed/dfVK7ld38Ys", noAnim: true, isEmbed: true },
  
  
  
  
  { name: "Tapiola Live 1", road: "Other", url: "https://hut.summitmedia.fi/tapiola/kamera1.m3u8", noAnim: true, isStream: true },
  { name: "Tapiola Live 2", road: "Other", url: "https://hut.summitmedia.fi/tapiola/kamera2.m3u8", noAnim: true, isStream: true },
  { name: "Tie 4 Leppäkorpi", road: "Tie 4", url: "https://weathercam.digitraffic.fi/C0153201.jpg", cameraId: "C01532", cameraPanId: "C0153201" },
  { name: "Tie 3 Klaukkalan liittymä", road: "Tie 3", url: "https://weathercam.digitraffic.fi/C0153300.jpg", cameraId: "C01533", cameraPanId: "C0153300" },
  { name: "Kehä III Vihdintie", road: "Kehä III", url: "https://weathercam.digitraffic.fi/C0157200.jpg", cameraId: "C01572", cameraPanId: "C0157200" },
  { name: "Kehä III Martinlaakso", road: "Kehä III", url: "https://weathercam.digitraffic.fi/C0157300.jpg", cameraId: "C01573", cameraPanId: "C0157300" },
  { name: "Kehä III Hämeenlinnanväylä", road: "Kehä III", url: "https://weathercam.digitraffic.fi/C0157400.jpg", cameraId: "C01574", cameraPanId: "C0157400" },
  { name: "Kehä III Tuupakka", road: "Kehä III", url: "https://weathercam.digitraffic.fi/C0157500.jpg", cameraId: "C01575", cameraPanId: "C0157500" },
  { name: "Kehä III Kalliosola", road: "Kehä III", url: "https://weathercam.digitraffic.fi/C0157600.jpg", cameraId: "C01576", cameraPanId: "C0157600" },
  { name: "Kehä III Lentoasema", road: "Kehä III", url: "https://weathercam.digitraffic.fi/C0157700.jpg", cameraId: "C01577", cameraPanId: "C0157700" },
  { name: "Kehä III Tuusulanväylä", road: "Kehä III", url: "https://weathercam.digitraffic.fi/C0157800.jpg", cameraId: "C01578", cameraPanId: "C0157800" },
  { name: "Kehä III Suutarila", road: "Kehä III", url: "https://weathercam.digitraffic.fi/C0157900.jpg", cameraId: "C01579", cameraPanId: "C0157900" },
  { name: "Kehä III Lahdenväylä", road: "Kehä III", url: "https://weathercam.digitraffic.fi/C0158101.jpg", cameraId: "C01581", cameraPanId: "C0158101" },
  { name: "Kehä III Porvoonväylä", road: "Kehä III", url: "https://weathercam.digitraffic.fi/C0158200.jpg", cameraId: "C01582", cameraPanId: "C0158200" },
  { name: "Tie 3 Keimola", road: "Tie 3", url: "https://weathercam.digitraffic.fi/C0165500.jpg", cameraId: "C01655", cameraPanId: "C0165500" },
  { name: "Tie 3 Kivistö pohjoinen", road: "Tie 3", url: "https://weathercam.digitraffic.fi/C0165600.jpg", cameraId: "C01656", cameraPanId: "C0165600" },
  { name: "Tie 3 Kivistö eteläinen", road: "Tie 3", url: "https://weathercam.digitraffic.fi/C0165700.jpg", cameraId: "C01657", cameraPanId: "C0165700" },
];

const roadColors: Record<string, string> = {
  "Tie 4": "#e8ff47",
  "Tie 3": "#47d4ff",
  "Kehä III": "#ff6b35",
  "Helsinki": "#fe740e",
  "Rovaniemi": "#f5363c",
  "Space": "#7a038a",
  "Other": "#3477eb",
};

const roads = ["Kaikki", "Tie 3", "Tie 4", "Kehä III", "Helsinki", "Rovaniemi", "Space", "Other"];

type Cam = {
  name: string;
  road: string;
  url: string;
  cameraId?: string;
  cameraPanId?: string;
  noAnim?: boolean;
  isStream?: boolean;
  isEmbed?: boolean;
  embedUrl?: string;
};


function MatrixLoader({ color }: { color: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const fontSize = 12;
    const cols = Math.floor(canvas.width / fontSize);
    const drops = Array(cols).fill(1);

    const draw = () => {
      ctx.fillStyle = "rgba(0,0,0,0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = color;
      ctx.font = `${fontSize}px monospace`;

      drops.forEach((y, i) => {
        const char = String.fromCharCode(0x30A0 + Math.random() * 96);
        ctx.fillText(char, i * fontSize, y * fontSize);
        if (y * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      });
    };

    const interval = setInterval(draw, 50);
    return () => clearInterval(interval);
  }, [color]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-130 h-full opacity-60"
    />
  );
}

function CamCard({ cam, onClick, index }: { cam: Cam; onClick: (cam: Cam) => void; index: number }) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);
  const color = roadColors[cam.road];
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSrc(`${cam.url}?t=${Math.floor(Date.now() / 60000)}`);
    }, index * 300); // 300ms between each camera
    return () => clearTimeout(timer);
  }, [cam.url, index]);


  return (
    <div
      onClick={() => onClick(cam)}
      style={{
        background: "#0d0d0d",
        border: "1px solid #1e1e1e",
        borderRadius: "4px",
        overflow: "hidden",
        cursor: "pointer",
        transition: "transform 0.15s ease, border-color 0.15s ease",
        position: "relative",
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = "scale(1.02)";
        e.currentTarget.style.borderColor = color;
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = "scale(1)";
        e.currentTarget.style.borderColor = "#1e1e1e";
      }}
    >
      <div style={{ position: "relative", aspectRatio: "4/3", background: "#080808" }}>
        {(!src || (!loaded && !error)) && (
          <div className="absolute inset-0 bg-black overflow-hidden">
            <MatrixLoader color={color} />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-[13px] font-mono tracking-widest animate-pulse" style={{ color }}>
                LOADING...
              </span>
            </div>
          </div>
        )}
        {error && (
          <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6 }}>
            <span style={{ fontSize: 28, opacity: 0.3 }}>📷</span>
            <span style={{ fontSize: 11, color: "#444", fontFamily: "monospace" }}>ei signaalia</span>
          </div>
        )}
        {src && (
          <img
            src={src}
            alt={cam.name}
            onLoad={() => setLoaded(true)}
            onError={() => { setError(true); setLoaded(true); }}
            style={{
              width: "100%", height: "100%", objectFit: "contain",
              opacity: loaded && !error ? 1 : 0,
              transition: "opacity 1s ease",
              display: "block",
            }}
          />
        )}
        <div style={{
          position: "absolute", top: 8, left: 8,
          background: color, color: "#000",
          fontSize: 12, fontWeight: 700, letterSpacing: "0.08em",
          padding: "2px 6px", borderRadius: 2,
          fontFamily: "Geist",
        }}>
          {cam.road}
        </div>
      </div>
      <div style={{ padding: "10px 12px" }}>
        <div style={{
          fontSize: 12, color: "#bbb", fontFamily: "'Courier New', monospace",
          whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
          letterSpacing: "0.03em",
        }}>
          {cam.name}
        </div>
      </div>
    </div>
  );
}

function EmbedCard({ cam, onClick }: { cam: Cam; onClick: (cam: Cam) => void }) {
  const color = roadColors[cam.road];
  return (
    <div
      onClick={() => onClick(cam)}
      style={{
        background: "#0d0d0d", border: "1px solid #1e1e1e",
        borderRadius: "4px", overflow: "hidden", cursor: "pointer",
        transition: "transform 0.15s ease, border-color 0.15s ease",
      }}
      onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.02)"; e.currentTarget.style.borderColor = color; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.borderColor = "#1e1e1e"; }}
    >
      <div style={{ position: "relative", aspectRatio: "16/9", background: "#080808", pointerEvents: "none" }}>
        <h1 style={{ fontFamily: "monospace", }} className="text-center py-4">
          Youtube live
        </h1>
        <iframe
          src={`${cam.embedUrl}?autoplay=1&mute=1`}
          style={{ width: "100%", height: "100%", border: "none", display: "block", }}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
        <div style={{
          position: "absolute", top: 8, left: 8,
          background: color, color: "#000",
          fontSize: 12, fontWeight: 700, letterSpacing: "0.08em",
          padding: "2px 6px", borderRadius: 2, fontFamily: "Geist",
        }}>
          {cam.road}
        </div>
        <div style={{
          position: "absolute", top: 8, right: 8,
          background: "#ff3333", color: "#fff",
          fontSize: 9, fontWeight: 700, letterSpacing: "0.1em",
          padding: "2px 6px", borderRadius: 2, fontFamily: "monospace",
        }}>
          ● LIVE
        </div>
      </div>
      <div style={{ padding: "10px 12px" }}>
        <div style={{ fontSize: 12, color: "#bbb", fontFamily: "monospace", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
          {cam.name}
        </div>
      </div>
    </div>
  );
}

function StreamCard({ cam, onClick }: { cam: Cam; onClick: (cam: Cam) => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const color = roadColors[cam.road];

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      // Safari native HLS
      video.src = cam.url;
    } else {
      import("hls.js").then(({ default: Hls }) => {
        if (Hls.isSupported()) {
          const hls = new Hls();
          hls.loadSource(cam.url);
          hls.attachMedia(video);
          return () => hls.destroy();
        }
      });
    }
  }, [cam.url]);

  return (
    <div
      onClick={() => onClick(cam)}
      style={{
        background: "#0d0d0d", border: "1px solid #1e1e1e",
        borderRadius: "4px", overflow: "hidden", cursor: "pointer",
        transition: "transform 0.15s ease, border-color 0.15s ease",
      }}
      onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.02)"; e.currentTarget.style.borderColor = color; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.borderColor = "#1e1e1e"; }}
    >
      <div style={{ position: "relative", aspectRatio: "4/3", background: "#080808" }}>
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }}
        />
        <div style={{
          position: "absolute", top: 8, left: 8,
          background: color, color: "#000",
          fontSize: 12, fontWeight: 700, letterSpacing: "0.08em",
          padding: "2px 6px", borderRadius: 2, fontFamily: "Geist",
        }}>
          {cam.road}
        </div>
        <div style={{
          position: "absolute", top: 8, right: 8,
          background: "#ff3333", color: "#fff",
          fontSize: 9, fontWeight: 700, letterSpacing: "0.1em",
          padding: "2px 6px", borderRadius: 2, fontFamily: "monospace",
        }}>
          ● LIVE
        </div>
      </div>
      <div style={{ padding: "10px 12px" }}>
        <div style={{ fontSize: 12, color: "#bbb", fontFamily: "monospace", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
          {cam.name}
        </div>
      </div>
    </div>
  );
}

function Modal({ cam, onClose }: { cam: Cam; onClose: () => void }) {
  const color = roadColors[cam.road];
  const [ts, setTs] = useState(Date.now());
  const [tab, setTab] = useState<"live" | "24h">("live");

  useEffect(() => {
    const handler = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const animUrl = `https://liikennetilanne.fintraffic.fi/kelikamerat/kameraGif/?cameraId=${cam.cameraId}&cameraPanId=${cam.cameraPanId}&interval=100&iframe=true`;

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.94)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        padding: 24,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="lg:mx-40"
        style={{
          background: "#0d0d0d",
          border: `1px solid ${color}`,
          borderRadius: 6,
          width: "100%",
          maxWidth: 1400,
          maxHeight: "92vh",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          boxShadow: `0 0 60px ${color}22`,
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "12px 16px",
            borderBottom: "1px solid #1e1e1e",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span
              style={{
                background: color,
                color: "#000",
                fontSize: 11,
                fontWeight: 700,
                padding: "2px 8px",
                borderRadius: 2,
                fontFamily: "monospace",
              }}
            >
              {cam.road}
            </span>

            <span
              style={{
                color: "#ddd",
                fontSize: 14,
                fontFamily: "monospace",
              }}
            >
              {cam.name}
            </span>
          </div>

          <div style={{ display: "flex", gap: 10 }}>
            {tab === "live" && (
              <button
                onClick={() => setTs(Date.now())}
                style={{
                  background: "transparent",
                  border: "1px solid #333",
                  color: "#888",
                  borderRadius: 3,
                  padding: "4px 10px",
                  cursor: "pointer",
                  fontSize: 11,
                  fontFamily: "monospace",
                }}
              >
                ↺ päivitä
              </button>
            )}

            <button
              onClick={onClose}
              style={{
                background: "transparent",
                border: "none",
                color: "#555",
                cursor: "pointer",
                fontSize: 20,
              }}
            >
              ×
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", borderBottom: "1px solid #1a1a1a" }}>
          {(["live", ...(cam.noAnim ? [] : ["24h"])] as ("live" | "24h")[]).map(
            (t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                style={{
                  flex: 1,
                  padding: "8px 0",
                  background: tab === t ? "#161616" : "transparent",
                  color: tab === t ? color : "#555",
                  border: "none",
                  borderBottom:
                    tab === t
                      ? `2px solid ${color}`
                      : "2px solid transparent",
                  cursor: "pointer",
                  fontSize: 11,
                  fontFamily: "monospace",
                  letterSpacing: "0.1em",
                }}
              >
                {t === "live" ? "LIVE" : "24H ANIMAATIO"}
              </button>
            )
          )}
        </div>

        {/* Content */}
        <div
          style={{
            flex: 1,
            background: "#050505",
            overflow: "auto",
            padding: 10,
            display: "flex",
            justifyContent: "center",
          }}
        >
          {tab === "live" ? (
            cam.isStream ? (
              <video
                src={cam.url}
                autoPlay
                muted
                controls
                playsInline
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                }}
              />
            ) : cam.isEmbed ? (
              <div
              style={{
                width: "100%",
                maxWidth: "1200px",
                aspectRatio: "16 / 9",
              }}
            >
              <iframe
                src={`${cam.embedUrl}?autoplay=1&mute=1`}
                style={{
                  width: "100%",
                  height: "100%",
                  border: "none",
                }}
                allow="autoplay; encrypted-media"
                allowFullScreen
              />
            </div>
            ) : (
              <img
                key={ts}
                src={`${cam.url}?t=${ts}`}
                alt={cam.name}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                }}
              />
            )
          ) : (
            <iframe
              src={animUrl}
              style={{
                width: "100%",
                height: "100%",
                border: "none",
              }}
            />
          )}
        </div>

        {/* URL bar */}
        <div
          style={{
            padding: "8px 16px",
            borderTop: "1px solid #1a1a1a",
          }}
        >
          <a
            href={tab === "live" ? cam.url : animUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: "#444",
              fontSize: 11,
              fontFamily: "monospace",
              textDecoration: "none",
            }}
          >
            {tab === "live" ? cam.url : animUrl}
          </a>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [visibleCount, setVisibleCount] = useState(12);
  const [filter, setFilter] = useState("Kaikki");
  const [selected, setSelected] = useState<Cam | null>(null);
  const [now, setNow] = useState(new Date());
  const [liveOnly, setLiveOnly] = useState(false);

  
  const filtered = camLinks
    .filter(c => filter === "Kaikki" ? true : c.road === filter)
    .filter(c => liveOnly ? (c.isEmbed || c.isStream) : true);

  useEffect(() => {
    setVisibleCount(12);
  }, [filter, liveOnly]);
  const visible = filtered.slice(0, visibleCount);
  const hasMore = filtered.length > visibleCount;


  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(t);
  }, []);


  return (
    <div style={{
      minHeight: "100vh",
      background: "#060606",
      color: "#eee",
      fontFamily: "'Courier New', Courier, monospace",
    }}>
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
      `}</style>

      {/* Header */}
      <div style={{
        borderBottom: "1px solid #1a1a1a",
        padding: "20px 24px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 16,
        flexWrap: "wrap",
      }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 11, color: "#e8ff47", letterSpacing: "0.2em", textTransform: "uppercase" }}>
              parpanet
            </span>
            <span style={{ color: "#333", fontSize: 11 }}>/</span>
            <span style={{ fontSize: 20, fontWeight: 700, letterSpacing: "0.05em", color: "#fff" }}>
              Cameras
            </span>
            <span className="hidden sm:inline" style={{ fontSize: 11, color: "#555", letterSpacing: "0.1em" }}>
              Eye over Finland
            </span>
          </div>
          <div style={{ fontSize: 11, color: "#444", marginTop: 4 }}>
            {now.toLocaleDateString("fi-FI")} · {now.toLocaleTimeString("fi-FI", { hour: "2-digit", minute: "2-digit" })} · {camLinks.length} kameraa
          </div>
        </div>

        {/* Filter buttons */}
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {roads.map(road => {
            const active = filter === road;
            const color = road === "Kaikki" ? "#fff" : roadColors[road];
            return (
              <button
                key={road}
                onClick={() => setFilter(road)}
                style={{
                  background: active ? color : "transparent",
                  color: active ? "#000" : "#666",
                  border: `1px solid ${active ? color : "#2a2a2a"}`,
                  borderRadius: 3,
                  padding: "5px 12px",
                  cursor: "pointer",
                  fontSize: 11,
                  fontFamily: "monospace",
                  fontWeight: active ? 700 : 400,
                  letterSpacing: "0.08em",
                  transition: "all 0.15s",
                }}
                onMouseEnter={e => {
                  if (!active) { e.currentTarget.style.borderColor = color; e.currentTarget.style.color = color; }
                }}
                onMouseLeave={e => {
                  if (!active) { e.currentTarget.style.borderColor = "#2a2a2a"; e.currentTarget.style.color = "#666"; }
                }}
              >
                {road === "Kaikki" ? `KAIKKI (${camLinks.length})` : road}
              </button>
            );
          })}
          <button
            onClick={() => setLiveOnly(v => !v)}
            style={{
              background: liveOnly ? "#ff3333" : "transparent",
              color: liveOnly ? "#fff" : "#666",
              border: `1px solid ${liveOnly ? "#ff3333" : "#2a2a2a"}`,
              borderRadius: 3,
              padding: "5px 12px",
              cursor: "pointer",
              fontSize: 11,
              fontFamily: "monospace",
              fontWeight: liveOnly ? 700 : 400,
              letterSpacing: "0.08em",
              transition: "all 0.15s",
            }}
            onMouseEnter={e => { if (!liveOnly) { e.currentTarget.style.borderColor = "#ff3333"; e.currentTarget.style.color = "#ff3333"; } }}
            onMouseLeave={e => { if (!liveOnly) { e.currentTarget.style.borderColor = "#2a2a2a"; e.currentTarget.style.color = "#666"; } }}
          >
            ● LIVE
          </button>
        </div>
      </div>

      {/* Grid */}
      <div style={{
        padding: 24,
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(min(340px, 100%), 1fr))",
        gap: 12,
      }}>
        {visible.map((cam, index) => (
          cam.isEmbed
            ? <EmbedCard key={index} cam={cam} onClick={setSelected} />
            : cam.isStream
              ? <StreamCard key={index} cam={cam} onClick={setSelected} />
              : <CamCard key={index} cam={cam} onClick={setSelected} index={index} />
        ))}
        {hasMore && (
          <div style={{ gridColumn: "1 / -1", display: "flex", justifyContent: "center", paddingTop: 8 }}>
            <button
              onClick={() => setVisibleCount(v => v + 12)}
              style={{
                background: "transparent",
                border: "1px solid #2a2a2a",
                color: "#fff",
                borderRadius: 3,
                padding: "8px 24px",
                cursor: "pointer",
                fontSize: 14,
                fontFamily: "monospace",
                letterSpacing: "0.08em",
                transition: "all 0.15s",
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "#fff"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "#2a2a2a"; }}
            >
              NÄYTÄ LISÄÄ ({filtered.length - visibleCount} jäljellä)
            </button>
          </div>
        )}
      </div>

      {/* Footer */}
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        borderTop: "1px solid #111",
        padding: "14px 24px",
        fontSize: 10,
        color: "#333",
        letterSpacing: "0.08em",
      }}>
        <span>Lähde: Fintraffic / digitraffic.fi · CC 4.0 BY · Kuvat päivittyvät ~10–30 min välein</span>
        <span>Parpanet</span>
      </div>

      {selected && <Modal cam={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
