import { useState, useRef } from "react";

// 12 gallery items with real photos (Lorem Picsum — real photographs, seeded for consistency)
const INITIAL_IMAGES = [
  { id: 1,  name: "Sunset Beach",    src: "https://picsum.photos/seed/sunsetbeach/600/600" },
  { id: 2,  name: "Mountain View",   src: "https://picsum.photos/seed/mountainview/600/600" },
  { id: 3,  name: "City Lights",     src: "https://picsum.photos/seed/citylights/600/600" },
  { id: 4,  name: "Forest Trail",    src: "https://picsum.photos/seed/foresttrail/600/600" },
  { id: 5,  name: "Desert Dunes",    src: "https://picsum.photos/seed/desertdunes/600/600" },
  { id: 6,  name: "Ocean Waves",     src: "https://picsum.photos/seed/oceanwaves/600/600" },
  { id: 7,  name: "Autumn Leaves",   src: "https://picsum.photos/seed/autumnleaves/600/600" },
  { id: 8,  name: "Snowy Peaks",     src: "https://picsum.photos/seed/snowypeaks/600/600" },
  { id: 9,  name: "Lavender Fields", src: "https://picsum.photos/seed/lavenderfields/600/600" },
  { id: 10, name: "Starry Night",    src: "https://picsum.photos/seed/starrynight/600/600" },
  { id: 11, name: "Tropical Island", src: "https://picsum.photos/seed/tropicalisland/600/600" },
  { id: 12, name: "Northern Lights", src: "https://picsum.photos/seed/northernlights/600/600" },
];

export default function ImageGalleryApp() {
  const [images, setImages] = useState(INITIAL_IMAGES);
  const [selected, setSelected] = useState(null);
  const [preview, setPreview] = useState(null);
  const [toast, setToast] = useState(null);
  const fileInputRef = useRef(null);
  const pendingIndexRef = useRef(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 1800);
  };

  const handleClick = (img, index) => {
    setSelected(index);
    showToast(`Selected: ${img.name}`);
    setPreview(img);
  };

  // ── Change photo flow ──────────────────────────────────────────
  const openFilePicker = (index, e) => {
    e.stopPropagation(); // don't trigger the cell's onClick (preview)
    pendingIndexRef.current = index;
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    const index = pendingIndexRef.current;
    if (!file || index === null) return;

    const url = URL.createObjectURL(file);
    setImages((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], src: url };
      return next;
    });

    showToast(`Photo updated: ${images[index].name}`);
    // reset input so the same file can be picked again later if needed
    e.target.value = "";
    pendingIndexRef.current = null;
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }
        body {
          font-family: 'Inter', sans-serif;
          background: radial-gradient(ellipse at 30% 30%, #e0e7ff 0%, #f1f5f9 60%);
          min-height: 100vh;
          display: flex; align-items: center; justify-content: center;
          padding: 24px 16px;
        }
        @keyframes toastIn {
          from { opacity: 0; transform: translate(-50%, 10px); }
          to   { opacity: 1; transform: translate(-50%, 0); }
        }
        @keyframes previewIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes previewScale {
          from { transform: scale(0.85); opacity: 0; }
          to   { transform: scale(1); opacity: 1; }
        }
        @keyframes cellPop {
          0% { transform: scale(1); }
          50% { transform: scale(0.95); }
          100% { transform: scale(1); }
        }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 99px; }
      `}</style>

      {/* Hidden file input shared by all "change photo" buttons */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        style={{ display: "none" }}
        onChange={handleFileChange}
      />

      {/* Phone shell */}
      <div style={{
        width: "100%", maxWidth: 390,
        background: "#1e293b",
        borderRadius: 46,
        padding: "12px 10px",
        boxShadow: "0 40px 100px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.07)",
      }}>
        {/* Notch */}
        <div style={{
          width: 126, height: 30, background: "#0f172a",
          borderRadius: 20, margin: "0 auto 8px",
          display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
        }}>
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#1e3a5f" }} />
          <div style={{ width: 60, height: 8, borderRadius: 8, background: "#1e3a5f" }} />
        </div>

        {/* Screen */}
        <div style={{
          background: "#f1f5f9", borderRadius: 36,
          overflow: "hidden", height: 700,
          display: "flex", flexDirection: "column",
          position: "relative",
        }}>
          {/* Status bar */}
          <div style={{
            background: "#4f46e5", padding: "8px 20px 6px",
            display: "flex", justifyContent: "space-between", alignItems: "center",
            flexShrink: 0,
          }}>
            <span style={{ color: "#fff", fontSize: 12, fontWeight: 700 }}>9:41</span>
            <div style={{ display: "flex", gap: 5 }}>
              {[16, 12, 12].map((w, i) => (
                <div key={i} style={{ width: w, height: 8, background: "rgba(255,255,255,0.65)", borderRadius: 3 }} />
              ))}
            </div>
          </div>

          {/* App bar */}
          <div style={{ background: "#4f46e5", padding: "14px 20px 16px", flexShrink: 0 }}>
            <h1 style={{ color: "#fff", fontSize: 22, fontWeight: 800 }}>🖼️ Image Gallery</h1>
            <p style={{ color: "#D6D9FF", fontSize: 12, marginTop: 2 }}>Tap photo to preview · ✏️ to change</p>
          </div>

          {/* Info bar */}
          <div style={{ padding: "12px 12px 0" }}>
            <div style={{
              background: "#EEF2FF", borderRadius: 14, padding: "10px 12px",
              textAlign: "center",
            }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: "#3730A3" }}>
                {selected === null
                  ? "No image selected yet"
                  : `Selected: ${images[selected].name}  (${selected + 1}/12)`}
              </span>
            </div>
          </div>

          {/* Grid */}
          <div style={{
            flex: 1, overflowY: "auto", padding: 10,
            display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8,
            alignContent: "start",
          }}>
            {images.map((img, i) => (
              <div
                key={img.id}
                onClick={() => handleClick(img, i)}
                style={{
                  position: "relative",
                  aspectRatio: "1 / 1",
                  borderRadius: 14,
                  border: selected === i ? "4px solid #4F46E5" : "4px solid transparent",
                  overflow: "hidden",
                  cursor: "pointer",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
                  transition: "transform 0.15s, border 0.2s",
                  animation: selected === i ? "cellPop 0.3s ease" : "none",
                  background: "#e2e8f0",
                }}
                onMouseDown={e => e.currentTarget.style.transform = "scale(0.95)"}
                onMouseUp={e => e.currentTarget.style.transform = "scale(1)"}
                onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
              >
                <img
                  src={img.src}
                  alt={img.name}
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />

                {/* Change-photo button */}
                <button
                  onClick={(e) => openFilePicker(i, e)}
                  title="Change photo"
                  style={{
                    position: "absolute", top: 6, right: 6,
                    width: 26, height: 26, borderRadius: "50%",
                    border: "none", background: "rgba(0,0,0,0.55)",
                    color: "#fff", fontSize: 13,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    cursor: "pointer",
                    backdropFilter: "blur(2px)",
                  }}
                >
                  ✏️
                </button>

                {/* Label */}
                <div style={{
                  position: "absolute", bottom: 0, left: 0, right: 0,
                  background: "rgba(0,0,0,0.55)",
                  color: "#fff", fontSize: 10, fontWeight: 700,
                  padding: "4px 6px",
                  whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                  textAlign: "left",
                }}>
                  {img.name}
                </div>
              </div>
            ))}
          </div>

          {/* Home indicator */}
          <div style={{ display: "flex", justifyContent: "center", padding: "8px 0 10px", flexShrink: 0 }}>
            <div style={{ width: 100, height: 5, background: "#cbd5e1", borderRadius: 99 }} />
          </div>

          {/* Toast */}
          {toast && (
            <div style={{
              position: "absolute", bottom: 70, left: "50%",
              background: "#1e293b", color: "#fff",
              padding: "10px 18px", borderRadius: 99,
              fontSize: 13, fontWeight: 600,
              animation: "toastIn 0.25s ease",
              whiteSpace: "nowrap",
              boxShadow: "0 4px 16px rgba(0,0,0,0.25)",
              transform: "translateX(-50%)",
            }}>
              {toast}
            </div>
          )}

          {/* Full-screen preview */}
          {preview && (
            <div
              onClick={() => setPreview(null)}
              style={{
                position: "absolute", inset: 0,
                background: "rgba(0,0,0,0.9)",
                display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center",
                padding: 32, cursor: "pointer",
                animation: "previewIn 0.22s ease",
              }}
            >
              <div style={{
                width: "100%", flex: 1, maxHeight: "60%",
                borderRadius: 20, overflow: "hidden",
                boxShadow: "0 12px 40px rgba(0,0,0,0.5)",
                animation: "previewScale 0.22s ease",
              }}>
                <img
                  src={preview.src}
                  alt={preview.name}
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
              </div>
              <h2 style={{ color: "#fff", fontSize: 18, fontWeight: 800, marginTop: 20 }}>
                {preview.name}
              </h2>
              <p style={{ color: "#94a3b8", fontSize: 12, marginTop: 6 }}>
                Tap anywhere to close
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
