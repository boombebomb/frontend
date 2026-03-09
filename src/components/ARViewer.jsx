"use client";
import { useEffect, useRef, useState } from "react";

export default function ARViewer({ src, alt = "AR 3D Model", style = {} }) {
    const containerRef = useRef(null);
    const [arSupported, setArSupported] = useState(false);
    const [arActive, setArActive] = useState(false);

    useEffect(() => {
        // Dynamically load model-viewer library
        if (!customElements.get("model-viewer")) {
            const script = document.createElement("script");
            script.type = "module";
            script.src = "https://cdn.jsdelivr.net/npm/@google/model-viewer@latest/dist/model-viewer.min.js";
            document.head.appendChild(script);
        }

        // Check AR support
        if (typeof navigator !== "undefined" && navigator.xr) {
            navigator.xr.isSessionSupported("immersive-ar").then(supported => {
                setArSupported(supported);
            }).catch(() => setArSupported(false));
        }
    }, []);

    const handleARClick = () => {
        setArActive(true);
        // model-viewer handles AR activation via the ar attribute
        const modelViewer = containerRef.current?.querySelector("model-viewer");
        if (modelViewer?.activateAR) {
            modelViewer.activateAR();
        }
    };

    return (
        <div ref={containerRef} className="w-full h-full relative" style={{ borderRadius: 12, overflow: 'hidden', ...style }}>
            <model-viewer
                src={src}
                alt={alt}
                ar
                ar-modes="webxr scene-viewer quick-look"
                camera-controls
                auto-rotate
                shadow-intensity="1"
                style={{
                    width: "100%",
                    height: "100%",
                    minHeight: 250,
                    background: "radial-gradient(circle, rgba(124,58,237,0.1) 0%, transparent 70%)",
                    borderRadius: "12px",
                }}
            >
                <button slot="ar-button" style={{
                    position: 'absolute', bottom: 12, right: 12,
                    padding: '8px 16px', borderRadius: 10,
                    background: 'var(--gradient-main)',
                    color: 'white', border: 'none', fontWeight: 600,
                    fontSize: '0.8rem', cursor: 'pointer',
                    boxShadow: '0 4px 12px rgba(37,99,235,0.3)',
                }}>
                    เปิด AR
                </button>
            </model-viewer>

            {/* AR Status */}
            <div style={{
                position: 'absolute', top: 8, right: 8,
                padding: '4px 10px', borderRadius: 8,
                background: arSupported ? 'rgba(34,197,94,0.9)' : 'rgba(100,116,139,0.8)',
                fontSize: '0.65rem', fontWeight: 600, color: 'white',
            }}>
                {arSupported ? "AR พร้อมใช้งาน" : "AR (ต้องใช้มือถือ/Tablet)"}
            </div>

            {/* Manual AR trigger for non-supported devices */}
            {!arSupported && (
                <div style={{
                    position: 'absolute', bottom: 12, left: 12, right: 12,
                    padding: '8px 12px', borderRadius: 10,
                    background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)',
                    textAlign: 'center',
                }}>
                    <p style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.8)', margin: 0 }}>
                        สแกน QR Code หรือเปิดหน้านี้บนมือถือเพื่อใช้ AR
                    </p>
                </div>
            )}
        </div>
    );
}
