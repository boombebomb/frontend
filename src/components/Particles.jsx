"use client";
import { useState, useEffect } from "react";

export default function Particles() {
    const [particles, setParticles] = useState([]);

    useEffect(() => {
        const colors = ['#7c3aed', '#ec4899', '#f97316', '#06b6d4', '#22c55e'];
        setParticles(
            Array.from({ length: 20 }, (_, i) => ({
                id: i,
                size: Math.random() * 6 + 2,
                left: Math.random() * 100,
                top: Math.random() * 100,
                delay: Math.random() * 5,
                duration: Math.random() * 8 + 6,
                color: colors[Math.floor(Math.random() * 5)],
            }))
        );
    }, []);

    if (particles.length === 0) return null;

    return (
        <div className="particles-bg">
            {particles.map((p) => (
                <div
                    key={p.id}
                    className="particle"
                    style={{
                        width: p.size,
                        height: p.size,
                        left: `${p.left}%`,
                        top: `${p.top}%`,
                        backgroundColor: p.color,
                        animationDelay: `${p.delay}s`,
                        animationDuration: `${p.duration}s`,
                    }}
                />
            ))}
        </div>
    );
}
