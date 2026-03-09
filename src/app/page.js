"use client";
import { useEffect, useState } from "react";
import { zones, mockDailyStats, getDailyVisitorLimit } from "@/data/zones";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();
  const [visitorsToday] = useState(mockDailyStats.visitorsToday);
  const [modelLoaded, setModelLoaded] = useState(false);
  const [DAILY_VISITOR_LIMIT] = useState(() => getDailyVisitorLimit());

  const crowdLabel = { low: "น้อย", medium: "ปานกลาง", high: "มาก" };
  const crowdIcon = { low: "", medium: "", high: "" };

  const activeZones = zones.filter(z => z.status !== "suspended");

  const visitorPercent = Math.min((visitorsToday / DAILY_VISITOR_LIMIT) * 100, 100);
  const remaining = DAILY_VISITOR_LIMIT - visitorsToday;
  const isFull = remaining <= 0;
  const isAlmostFull = remaining > 0 && remaining <= 50;

  // Load model-viewer script
  useEffect(() => {
    if (!customElements.get("model-viewer")) {
      const script = document.createElement("script");
      script.type = "module";
      script.src = "https://cdn.jsdelivr.net/npm/@google/model-viewer@latest/dist/model-viewer.min.js";
      document.head.appendChild(script);
    }
  }, []);

  // Listen for model load
  useEffect(() => {
    const checkModel = setInterval(() => {
      const mv = document.querySelector('model-viewer');
      if (mv) {
        clearInterval(checkModel);
        mv.addEventListener('load', () => setModelLoaded(true));
        // Fallback in case event already fired
        if (mv.loaded) setModelLoaded(true);
      }
    }, 200);
    return () => clearInterval(checkModel);
  }, []);

  const goToZone = (zone) => router.push(`/zone/${zone.id}`);

  return (
    <div style={{ minHeight: "100vh" }}>

      {/* Loading Popup */}
      {!modelLoaded && (
        <div style={{
          position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
          zIndex: 9999,
          background: "rgba(255,255,255,0.85)",
          backdropFilter: "blur(8px)",
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
          transition: "opacity 0.5s ease",
        }}>
          <div style={{
            background: "white",
            borderRadius: 20,
            padding: "40px 48px",
            boxShadow: "0 20px 60px rgba(33,150,243,0.15)",
            textAlign: "center",
            border: "1px solid rgba(33,150,243,0.1)",
          }}>
            <div className="model-loading-spinner" style={{
              width: 48, height: 48,
              border: "4px solid rgba(33,150,243,0.15)",
              borderTopColor: "var(--primary)",
              borderRadius: "50%",
              margin: "0 auto 20px",
            }} />
            <p style={{ fontSize: "1rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: 6 }}>
              กำลังโหลดแผนที่ 3D
            </p>
            <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
              กรุณารอสักครู่...
            </p>
          </div>
        </div>
      )}


      {/* Interactive 3D Map — FULL PAGE */}
      <section id="map-section" style={{ padding: "0", width: "100%" }}>
        <div style={{ textAlign: "center", marginBottom: 16, padding: "0 16px" }}>
          <h2 style={{ fontSize: "1.4rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: 4, marginTop: 16 }}>
            แผนที่สวนสนุก
          </h2>
          <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>คลิกที่ไอคอนโซนบนแผนที่ หรือเลือกจากด้านล่าง</p>
        </div>

        <div style={{ overflow: "hidden", position: "relative", boxShadow: "0 8px 40px rgba(33,150,243,0.1)" }}>
          {/* 3D Map Model — Full Viewport */}
          <div style={{
            position: "relative",
            width: "100%",
            height: "100vh",
            minHeight: 600,
            overflow: "hidden",
            background: "linear-gradient(135deg, #e0f2fe 0%, #f0fdf4 50%, #fef9c3 100%)",
          }}>
            <model-viewer
              src="/glb/map.glb"
              alt="PayapPark Map"
              camera-controls
              disable-zoom
              disable-pan
              rotation-per-second="15deg"
              shadow-intensity="1.2"
              exposure="1.1"
              camera-orbit="45deg 55deg 90%"
              min-camera-orbit="auto auto 90%"
              max-camera-orbit="auto auto 90%"
              interaction-prompt="auto"
              style={{
                width: "100%",
                height: "100%",
                "--poster-color": "transparent",
              }}
            >
              {/* Zone Hotspots */}
              {activeZones.map((zone, index) => (
                <button
                  key={zone.id}
                  className="zone-hotspot"
                  slot={`hotspot-${zone.id}`}
                  data-position={zone.hotspot?.position || "0m 0m 0m"}
                  data-normal={zone.hotspot?.normal || "0m 1m 0m"}
                  data-visibility-attribute="visible"
                  onClick={() => goToZone(zone)}
                  style={{ "--zone-color": zone.color, "--pulse-delay": `${index * 0.4}s` }}
                >
                  <div className="hotspot-icon">
                    <img src={zone.icon} alt={zone.name} style={{ width: 30, height: 30, objectFit: "contain" }} onError={(e) => { e.target.style.display = 'none'; }} />
                  </div>
                  <div className="hotspot-label" style={{ borderColor: zone.color, color: zone.color }}>{zone.name}</div>
                </button>
              ))}
            </model-viewer>
          </div>
        </div>
      </section>

      {/* Zone Cards */}
      <section style={{ padding: "32px 16px 40px", maxWidth: 1200, margin: "0 auto" }}>
        <h2 style={{ fontSize: "1.3rem", fontWeight: 700, color: "var(--text-primary)", textAlign: "center", marginBottom: 20 }}>
          โซนทั้งหมด
        </h2>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: 16,
        }}>
          {activeZones.map((zone) => (
            <button
              key={zone.id}
              onClick={() => goToZone(zone)}
              className="zone-card"
              style={{ "--zone-color": zone.color }}
            >
              {/* Card Header Color Strip */}
              <div style={{
                height: 4,
                borderRadius: "14px 14px 0 0",
                background: zone.color,
              }} />
              <div style={{ padding: "16px" }}>
                {/* Icon + Name */}
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                  <div style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    background: `${zone.color}12`,
                    border: `1.5px solid ${zone.color}30`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}>
                    <img src={zone.icon} alt={zone.name} style={{ width: 28, height: 28, objectFit: "contain" }} onError={(e) => { e.target.style.display = 'none'; }} />
                  </div>
                  <div style={{ textAlign: "left" }}>
                    <div style={{ fontSize: "0.9rem", fontWeight: 700, color: "var(--text-primary)" }}>{zone.name}</div>
                    <div style={{ fontSize: "0.7rem", color: "var(--text-secondary)" }}>{zone.nameEn}</div>
                  </div>
                </div>

                {/* Info Row */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "0.75rem" }}>
                  <span style={{
                    padding: "3px 10px",
                    borderRadius: 20,
                    fontWeight: 600,
                    fontSize: "0.7rem",
                    background: zone.free ? "rgba(34,197,94,0.1)" : "rgba(249,115,22,0.1)",
                    color: zone.free ? "#16a34a" : "#ea580c",
                  }}>
                    {zone.free ? "ฟรี" : `${zone.price?.toLocaleString()} ฿`}
                  </span>
                  <span style={{ display: "flex", alignItems: "center", gap: 4, color: "var(--text-secondary)" }}>
                    {crowdIcon[zone.crowd]} {crowdLabel[zone.crowd]}
                  </span>
                </div>

                {/* Time */}
                <div style={{
                  marginTop: 8,
                  fontSize: "0.7rem",
                  color: "var(--text-secondary)",
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                }}>
                  {zone.openTime} - {zone.closeTime} | {zone.duration}
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Quick Stats */}
      <section style={{ padding: "24px 16px 32px", maxWidth: 800, margin: "0 auto" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 12,
        }}>
          {[
            { value: "5", label: "โซนสนุก" },
            { value: "9+", label: "เครื่องเล่น" },
            { value: "09:00-20:00", label: "เปิดบริการ" },
            { value: `${visitorsToday}/${DAILY_VISITOR_LIMIT}`, label: "ผู้เข้าชมวันนี้" },
          ].map(stat => (
            <div key={stat.label} style={{
              textAlign: "center",
              padding: "20px 8px",
              borderRadius: 14,
              background: "white",
              border: "1.5px solid rgba(33,150,243,0.08)",
              boxShadow: "0 2px 12px rgba(33,150,243,0.06)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}>
              <div style={{ fontSize: "1.2rem", fontWeight: 700, color: "var(--primary)", marginBottom: 4 }}>{stat.value}</div>
              <div style={{ fontSize: "0.7rem", color: "var(--text-secondary)", fontWeight: 500 }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      <style jsx>{`
        @keyframes hotspot-pulse {
          0%, 100% {
            box-shadow: 0 0 0 0 var(--zone-color);
          }
          50% {
            box-shadow: 0 0 18px 8px var(--zone-color);
          }
        }

        .zone-hotspot {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0;
          transition: transform 0.2s;
        }
        .zone-hotspot:hover {
          transform: scale(1.15);
        }
        .zone-hotspot:hover .hotspot-label {
          opacity: 1;
          transform: translateY(0);
        }

        .hotspot-icon {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: rgba(255,255,255,0.95);
          border: 2px solid var(--zone-color);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 2px 10px rgba(0,0,0,0.12);
          animation: hotspot-pulse 2s infinite ease-in-out;
          animation-delay: var(--pulse-delay, 0s);
          transition: box-shadow 0.2s;
        }
        .zone-hotspot:hover .hotspot-icon {
          animation: none;
          box-shadow: 0 4px 16px rgba(0,0,0,0.2);
        }

        .hotspot-label {
          background: rgba(255,255,255,0.95);
          padding: 3px 10px;
          border-radius: 8px;
          font-size: 0.6rem;
          font-weight: 700;
          white-space: nowrap;
          border: 1.5px solid;
          box-shadow: 0 2px 8px rgba(0,0,0,0.06);
          opacity: 0.85;
          transform: translateY(2px);
          transition: all 0.2s;
        }

        .zone-card {
          background: white;
          border: 1.5px solid rgba(0,0,0,0.06);
          border-radius: 14px;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
          text-align: left;
          padding: 0;
          box-shadow: 0 2px 12px rgba(0,0,0,0.04);
          overflow: hidden;
        }
        .zone-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 30px rgba(0,0,0,0.1);
          border-color: var(--zone-color);
        }

        .model-loading-spinner {
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
