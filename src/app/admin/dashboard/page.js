"use client";
import { useState, useEffect } from "react";
import { mockDailyStats, zones, mockBookings, getDailyVisitorLimit, setDailyVisitorLimit } from "@/data/zones";

export default function DashboardPage() {
    const [stats] = useState(mockDailyStats);
    const [animatedValues, setAnimatedValues] = useState({ sales: 0, bookings: 0, visitors: 0, revenue: 0 });
    const [visitorLimit, setVisitorLimit] = useState(500);
    const [limitSaved, setLimitSaved] = useState(false);

    useEffect(() => { setVisitorLimit(getDailyVisitorLimit()); }, []);

    // Animated counters
    useEffect(() => {
        const duration = 1500;
        const steps = 60;
        const interval = duration / steps;
        let step = 0;
        const timer = setInterval(() => {
            step++;
            const progress = step / steps;
            const ease = 1 - Math.pow(1 - progress, 3);
            setAnimatedValues({
                sales: Math.floor(stats.todaySales * ease),
                bookings: Math.floor(stats.totalBookings * ease),
                visitors: Math.floor(stats.visitorsToday * ease),
                revenue: Math.floor(stats.monthlyRevenue * ease),
            });
            if (step >= steps) clearInterval(timer);
        }, interval);
        return () => clearInterval(timer);
    }, []);

    // Load model-viewer script
    useEffect(() => {
        if (!customElements.get("model-viewer")) {
            const script = document.createElement("script");
            script.type = "module";
            script.src = "https://cdn.jsdelivr.net/npm/@google/model-viewer@latest/dist/model-viewer.min.js";
            document.head.appendChild(script);
        }
    }, []);

    const statCards = [
        { label: "ยอดขายวันนี้", value: `฿${animatedValues.sales.toLocaleString()}`, bg: "rgba(33,150,243,0.1)", color: "#1E88E5", icon: "฿" },
        { label: "การจองทั้งหมด", value: animatedValues.bookings, bg: "rgba(3,169,244,0.1)", color: "#039BE5", icon: "#" },
        { label: "ผู้เข้าชมวันนี้", value: animatedValues.visitors, bg: "rgba(76,175,80,0.1)", color: "#43A047", icon: "U" },
        { label: "รายได้เดือนนี้", value: `฿${animatedValues.revenue.toLocaleString()}`, bg: "rgba(255,152,0,0.1)", color: "#F57C00", icon: "R" },
    ];

    const statusLabel = { active: "เปิดให้บริการ", maintenance: "กำลังซ่อมบำรุง", suspended: "ปิดให้บริการ" };
    const statusColor = { active: "#22c55e", maintenance: "#f59e0b", suspended: "#ef4444" };
    const crowdLabel = { low: "น้อย", medium: "ปานกลาง", high: "มาก" };
    const crowdColor = { low: "#22c55e", medium: "#f59e0b", high: "#ef4444" };

    return (
        <div>
            <div style={{ marginBottom: 32 }}>
                <h1 className="gradient-text" style={{ fontSize: '1.875rem', fontWeight: 700 }}>แดชบอร์ด</h1>
                <p style={{ color: 'var(--text-secondary)', marginTop: 4 }}>ภาพรวมของ PAYAP PARK วันนี้</p>
            </div>

            {/* Stats Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16, marginBottom: 32 }}>
                {statCards.map((card, i) => (
                    <div key={i} style={{
                        background: 'white', padding: 24, borderRadius: 14,
                        boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                        border: '1px solid rgba(0,0,0,0.05)',
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                            <div style={{
                                width: 40, height: 40, borderRadius: 12,
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                background: card.bg,
                            }}>
                                <span style={{ fontSize: '1rem', fontWeight: 600, color: card.color }}>{card.icon}</span>
                            </div>
                        </div>
                        <p style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>{card.value}</p>
                        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: 4 }}>{card.label}</p>
                    </div>
                ))}
            </div>

            {/* Visitor Limit Setting */}
            <div style={{
                background: 'white', padding: 24, borderRadius: 14,
                boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                border: '1px solid rgba(0,0,0,0.05)',
                marginBottom: 32,
            }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 16 }}>
                    ตั้งค่าจำนวนผู้เข้าชมสูงสุดต่อวัน
                </h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                    <input
                        type="number"
                        value={visitorLimit}
                        onChange={e => setVisitorLimit(Number(e.target.value))}
                        min={1}
                        style={{
                            width: 140, padding: '10px 14px', borderRadius: 10,
                            border: '1.5px solid rgba(33,150,243,0.2)',
                            fontSize: '1rem', fontWeight: 600,
                            outline: 'none', transition: 'border-color 0.3s',
                        }}
                        onFocus={e => e.target.style.borderColor = 'var(--primary)'}
                        onBlur={e => e.target.style.borderColor = 'rgba(33,150,243,0.2)'}
                    />
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>คน / วัน</span>
                    <button
                        onClick={() => {
                            setDailyVisitorLimit(visitorLimit);
                            setLimitSaved(true);
                            setTimeout(() => setLimitSaved(false), 2000);
                        }}
                        style={{
                            padding: '10px 24px', borderRadius: 10,
                            background: 'var(--gradient-main)', color: 'white',
                            border: 'none', fontSize: '0.85rem', fontWeight: 600,
                            cursor: 'pointer', transition: 'all 0.3s',
                        }}
                    >
                        {limitSaved ? '✓ บันทึกแล้ว' : 'บันทึก'}
                    </button>
                </div>
                {limitSaved && (
                    <p style={{ marginTop: 10, fontSize: '0.8rem', color: '#22c55e', fontWeight: 500 }}>
                        บันทึกสำเร็จ! จำนวนผู้เข้าชมสูงสุด: {visitorLimit.toLocaleString()} คน/วัน
                    </p>
                )}
            </div>

            {/* Zone 3D Models */}
            <div style={{ marginBottom: 32 }}>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 16 }}>
                    โซนทั้งหมด
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(460px, 1fr))', gap: 20 }}>
                    {zones.map((zone) => (
                        <div key={zone.id} style={{
                            display: 'flex', gap: 0,
                            background: 'white', borderRadius: 16,
                            boxShadow: '0 2px 16px rgba(0,0,0,0.06)',
                            border: '1px solid rgba(0,0,0,0.05)',
                            overflow: 'hidden',
                            minHeight: 220,
                        }}>
                            {/* 3D Model */}
                            <div style={{
                                width: 200, minHeight: 220,
                                background: '#f8fafc',
                                borderRight: '1px solid rgba(0,0,0,0.05)',
                                flexShrink: 0,
                            }}>
                                <model-viewer
                                    src={zone.model}
                                    alt={zone.name}
                                    camera-controls
                                    auto-rotate
                                    auto-rotate-delay="0"
                                    rotation-per-second="20deg"
                                    shadow-intensity="0.5"
                                    exposure="1.1"
                                    camera-orbit="30deg 65deg 105%"
                                    interaction-prompt="none"
                                    style={{ width: '100%', height: '100%', '--poster-color': 'transparent' }}
                                ></model-viewer>
                            </div>

                            {/* Zone Details */}
                            <div style={{ flex: 1, padding: '20px 24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                                <div>
                                    {/* Header */}
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                                        <div style={{
                                            width: 36, height: 36, borderRadius: 10,
                                            background: `${zone.color}15`, border: `1.5px solid ${zone.color}30`,
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        }}>
                                            <img src={zone.icon} alt="" style={{ width: 22, height: 22, objectFit: 'contain' }} />
                                        </div>
                                        <div>
                                            <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>{zone.name}</h3>
                                            <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', margin: 0 }}>{zone.nameEn}</p>
                                        </div>
                                    </div>

                                    {/* Info Grid */}
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px 16px' }}>
                                        <div>
                                            <p style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', margin: 0 }}>สถานะ</p>
                                            <p style={{ fontSize: '0.8rem', fontWeight: 600, color: statusColor[zone.status], margin: '2px 0 0' }}>
                                                {statusLabel[zone.status]}
                                            </p>
                                        </div>
                                        <div>
                                            <p style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', margin: 0 }}>ราคา</p>
                                            <p style={{ fontSize: '0.8rem', fontWeight: 600, color: zone.free ? '#22c55e' : '#f97316', margin: '2px 0 0' }}>
                                                {zone.free ? 'ฟรี' : `${zone.price.toLocaleString()} ฿`}
                                            </p>
                                        </div>
                                        <div>
                                            <p style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', margin: 0 }}>ความจุ</p>
                                            <p style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-primary)', margin: '2px 0 0' }}>
                                                {zone.capacity} คน
                                            </p>
                                        </div>
                                        <div>
                                            <p style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', margin: 0 }}>ความหนาแน่น</p>
                                            <p style={{ fontSize: '0.8rem', fontWeight: 600, color: crowdColor[zone.crowd], margin: '2px 0 0' }}>
                                                {crowdLabel[zone.crowd]}
                                            </p>
                                        </div>
                                        <div>
                                            <p style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', margin: 0 }}>เวลาเปิด</p>
                                            <p style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-primary)', margin: '2px 0 0' }}>
                                                {zone.openTime} - {zone.closeTime}
                                            </p>
                                        </div>
                                        <div>
                                            <p style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', margin: 0 }}>เครื่องเล่น</p>
                                            <p style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-primary)', margin: '2px 0 0' }}>
                                                {zone.rides?.length || 0} รายการ
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Bottom bar */}
                                <div style={{
                                    display: 'flex', gap: 6, marginTop: 14, flexWrap: 'wrap',
                                }}>
                                    {zone.rides?.map(ride => (
                                        <span key={ride.id} style={{
                                            padding: '3px 10px', borderRadius: 20,
                                            fontSize: '0.65rem', fontWeight: 500,
                                            background: ride.status === 'active' ? 'rgba(34,197,94,0.1)' : 'rgba(239,68,68,0.1)',
                                            color: ride.status === 'active' ? '#16a34a' : '#ef4444',
                                            border: `1px solid ${ride.status === 'active' ? 'rgba(34,197,94,0.15)' : 'rgba(239,68,68,0.15)'}`,
                                        }}>
                                            {ride.name}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Recent Bookings */}
            <div style={{ padding: 24, borderRadius: 14, background: 'white', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', border: '1px solid rgba(0,0,0,0.05)' }}>
                <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: 16 }}>การจองล่าสุด</h3>
                <div style={{ overflowX: 'auto' }}>
                    <table className="table-modern">
                        <thead>
                            <tr>
                                <th>รหัส</th>
                                <th>โซน</th>
                                <th>วันที่</th>
                                <th>เวลา</th>
                                <th>จำนวน</th>
                                <th>ยอดรวม</th>
                                <th>สถานะ</th>
                            </tr>
                        </thead>
                        <tbody>
                            {mockBookings.map((b) => {
                                const zone = zones.find(z => z.id === b.zone);
                                return (
                                    <tr key={b.id}>
                                        <td style={{ fontFamily: 'monospace', color: 'var(--primary)' }}>{b.id}</td>
                                        <td>{zone?.name || b.zone}</td>
                                        <td>{b.date}</td>
                                        <td>{b.time}</td>
                                        <td>{b.adults + b.children + b.toddlers} คน</td>
                                        <td style={{ fontWeight: 600 }}>฿{b.total.toLocaleString()}</td>
                                        <td>
                                            <span className={`badge ${b.status === 'confirmed' ? 'badge-free' : 'badge-paid'}`}>
                                                {b.status === 'confirmed' ? 'ยืนยัน' : 'รอดำเนินการ'}
                                            </span>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
