"use client";
import { useEffect, useRef } from "react";

export default function ModelViewer({ src, alt = "3D Model", style = {} }) {
    const containerRef = useRef(null);

    useEffect(() => {
        // Dynamically load model-viewer script
        if (!customElements.get("model-viewer")) {
            const script = document.createElement("script");
            script.type = "module";
            script.src = "https://cdn.jsdelivr.net/npm/@google/model-viewer@latest/dist/model-viewer.min.js";
            document.head.appendChild(script);
        }
    }, []);

    return (
        <div ref={containerRef} className="w-full h-full relative rounded-xl overflow-hidden" style={{ minHeight: 250, ...style }}>
            <model-viewer
                src={src}
                alt={alt}
                auto-rotate
                camera-controls
                shadow-intensity="1"
                style={{
                    width: "100%",
                    height: "100%",
                    minHeight: 250,
                    background: "radial-gradient(circle, rgba(124,58,237,0.1) 0%, transparent 70%)",
                    borderRadius: "12px",
                    ...style,
                }}
            ></model-viewer>
        </div>
    );
}
