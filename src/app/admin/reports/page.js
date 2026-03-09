"use client";
import { useEffect, useState, useRef } from "react";
import { mockDailyStats, mockBookings, zones } from "@/data/zones";

function ZoneCard({ zone, statusLabel, statusColor }) {
    const modelRef = useRef(null);

    useEffect(() => {
        const mv = modelRef.current;
        if (!mv) return;
        const updateHotspot = () => {
            const el = mv.querySelector(`[slot="hotspot-info-${zone.id}"]`);
            if (el) {
                el.setAttribute('data-position', zone.hotspot?.position || '0m 0.5m 0m');
                el.setAttribute('data-normal', zone.hotspot?.normal || '0m 1m 0m');
                try { mv.updateHotspot({ name: `hotspot-info-${zone.id}`, position: zone.hotspot?.position || '0m 0.5m 0m', normal: zone.hotspot?.normal || '0m 1m 0m' }); } catch (e) { }
            }
        };
        mv.addEventListener('load', updateHotspot);
        updateHotspot();
        return () => mv.removeEventListener('load', updateHotspot);
    }, [zone.hotspot?.position, zone.hotspot?.normal, zone.id]);

    return (
        <div style={{
            background: 'white', borderRadius: 18,
            boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
            border: '1px solid rgba(0,0,0,0.05)',
            overflow: 'hidden',
        }}>
            <div style={{ height: 4, background: `linear-gradient(90deg, ${zone.color}, ${zone.color}88)` }} />

            {/* Zone Title Header */}
            <div style={{ padding: '14px 20px', display: 'flex', alignItems: 'center', gap: 10, borderBottom: '1px solid #f1f5f9' }}>
                <div style={{
                    width: 36, height: 36, borderRadius: 10,
                    background: `${zone.color}12`, border: `1.5px solid ${zone.color}25`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>
                    <img src={zone.icon} alt="" style={{ width: 22, height: 22, objectFit: 'contain' }} />
                </div>
                <div>
                    <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>{zone.name}</h3>
                    <p style={{ fontSize: '0.65rem', color: '#94a3b8', margin: '1px 0 0' }}>{zone.nameEn}</p>
                </div>
            </div>

            {/* 3D Model + Info Hotspot */}
            <div style={{ height: 400, background: 'linear-gradient(135deg, #f8fafc, #f1f5f9)' }}>
                <model-viewer
                    ref={modelRef}
                    src={zone.model}
                    alt={zone.name}
                    camera-controls
                    shadow-intensity="0.8"
                    exposure="1.1"
                    camera-orbit="30deg 60deg 105%"
                    interaction-prompt="none"
                    style={{ width: '100%', height: '100%', '--poster-color': 'transparent' }}
                >
                    {/* Info Hotspot — rotates with model */}
                    <div
                        className="zone-info-hotspot"
                        slot={`hotspot-info-${zone.id}`}
                        data-position={zone.hotspot?.position || '0m 0.5m 0m'}
                        data-normal="0m 1m 0m"
                        data-visibility-attribute="visible"
                        style={{
                            background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(10px)',
                            borderRadius: 12, padding: '10px 14px',
                            boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
                            display: 'flex', flexDirection: 'column', gap: 6,
                            minWidth: 150,
                            border: `1.5px solid ${zone.color}30`,
                        }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                            <span style={{ fontSize: '0.6rem', color: '#94a3b8' }}>สถานะ</span>
                            <span style={{
                                padding: '2px 8px', borderRadius: 20, fontSize: '0.58rem', fontWeight: 600,
                                background: statusColor[zone.status] + '15', color: statusColor[zone.status],
                            }}>{statusLabel[zone.status]}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                            <span style={{ fontSize: '0.6rem', color: '#94a3b8' }}>ราคา</span>
                            <span style={{ fontSize: '0.7rem', fontWeight: 700, color: zone.free ? '#16a34a' : '#ea580c' }}>
                                {zone.free ? 'ฟรี' : `${zone.price?.toLocaleString()} ฿`}
                            </span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                            <span style={{ fontSize: '0.6rem', color: '#94a3b8' }}>ความจุ</span>
                            <span style={{ fontSize: '0.7rem', fontWeight: 600, color: 'var(--text-primary)' }}>{zone.capacity} คน</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                            <span style={{ fontSize: '0.6rem', color: '#94a3b8' }}>ความหนาแน่น</span>
                            <span style={{
                                padding: '2px 8px', borderRadius: 20, fontSize: '0.58rem', fontWeight: 600,
                                background: zone.crowd === 'high' ? 'rgba(239,68,68,0.1)' : zone.crowd === 'medium' ? 'rgba(249,115,22,0.1)' : 'rgba(34,197,94,0.1)',
                                color: zone.crowd === 'high' ? '#ef4444' : zone.crowd === 'medium' ? '#f97316' : '#22c55e',
                            }}>
                                {zone.crowd === 'high' ? 'มาก' : zone.crowd === 'medium' ? 'ปานกลาง' : 'น้อย'}
                            </span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                            <span style={{ fontSize: '0.6rem', color: '#94a3b8' }}>เวลาเปิด</span>
                            <span style={{ fontSize: '0.7rem', fontWeight: 600, color: 'var(--text-primary)' }}>{zone.openTime} - {zone.closeTime}</span>
                        </div>
                    </div>
                </model-viewer>
            </div>
        </div>
    );
}

export default function ReportsPage() {
    const stats = mockDailyStats;

    const monthlyTotal = stats.monthlySales.reduce((sum, m) => sum + m.revenue, 0);
    const avgMonthly = Math.floor(monthlyTotal / stats.monthlySales.length);
    const maxMonthlyRev = Math.max(...stats.monthlySales.map(s => s.revenue));
    const totalZoneCount = stats.popularZones.reduce((s, z) => s + z.count, 0);
    const zoneColors = ['#7c3aed', '#ec4899', '#f97316', '#06b6d4', '#22c55e'];

    const statusLabel = { active: "เปิดให้บริการ", maintenance: "กำลังซ่อมบำรุง", suspended: "ปิดให้บริการ" };
    const statusColor = { active: "#22c55e", maintenance: "#f59e0b", suspended: "#ef4444" };

    // Load model-viewer script
    useEffect(() => {
        if (!customElements.get("model-viewer")) {
            const script = document.createElement("script");
            script.type = "module";
            script.src = "https://cdn.jsdelivr.net/npm/@google/model-viewer@latest/dist/model-viewer.min.js";
            document.head.appendChild(script);
        }
    }, []);

    return (
        <div>
            <div style={{ marginBottom: 32 }}>
                <h1 className="gradient-text" style={{ fontSize: '1.875rem', fontWeight: 700 }}>รายงาน</h1>
                <p style={{ color: 'var(--text-secondary)', marginTop: 4 }}>สถิติยอดขายและการใช้งานสวนสนุก</p>
            </div>

            {/* Summary Stat Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 32 }}>
                {[
                    { label: "รายได้รวม (6 เดือน)", value: `฿${monthlyTotal.toLocaleString()}`, color: "#1E88E5", bg: "rgba(33,150,243,0.08)" },
                    { label: "เฉลี่ยรายเดือน", value: `฿${avgMonthly.toLocaleString()}`, color: "#039BE5", bg: "rgba(3,169,244,0.08)" },
                    { label: "การจองทั้งหมด", value: stats.totalBookings, color: "#22c55e", bg: "rgba(34,197,94,0.08)" },
                ].map((card, i) => (
                    <div key={i} style={{
                        padding: 24, borderRadius: 14, background: 'white',
                        boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                        border: '1px solid rgba(0,0,0,0.05)',
                    }}>
                        <p style={{ fontSize: '1.75rem', fontWeight: 700, color: card.color, margin: 0 }}>{card.value}</p>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: 6 }}>{card.label}</p>
                    </div>
                ))}
            </div>

            {/* ===== 3D Rides Info Section ===== */}
            <div style={{ marginBottom: 32 }}>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 20 }}>
                    ข้อมูลเครื่องเล่น 3D
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))', gap: 20 }}>
                    {zones.map((zone) => (
                        <ZoneCard
                            key={zone.id}
                            zone={zone}
                            statusLabel={statusLabel}
                            statusColor={statusColor}
                        />
                    ))}
                </div>
            </div>

            {/* Two-column layout: Monthly Revenue + Zone Revenue */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 32 }}>

                {/* Monthly Revenue Bar Chart */}
                <div style={{
                    padding: 24, borderRadius: 14, background: 'white',
                    boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                    border: '1px solid rgba(0,0,0,0.05)',
                }}>
                    <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 20 }}>รายได้รายเดือน</h3>
                    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 12, height: '220px' }}>
                        {stats.monthlySales.map((m, i) => {
                            const barHeight = Math.max((m.revenue / maxMonthlyRev) * 180, 12);
                            const barColors = ['#1E88E5', '#039BE5', '#0288D1', '#0277BD', '#01579B', '#004c8c'];
                            return (
                                <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', gap: 6, height: '100%' }}>
                                    <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                                        ฿{(m.revenue / 1000).toFixed(0)}K
                                    </span>
                                    <div style={{
                                        width: '100%', maxWidth: 60, borderRadius: '8px 8px 0 0',
                                        height: `${barHeight}px`,
                                        background: `linear-gradient(180deg, ${barColors[i]}, ${barColors[i]}cc)`,
                                        boxShadow: `0 2px 8px ${barColors[i]}40`,
                                        transition: 'height 1s ease',
                                    }}></div>
                                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 500 }}>{m.month}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Zone Revenue */}
                <div style={{
                    padding: 24, borderRadius: 14, background: 'white',
                    boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                    border: '1px solid rgba(0,0,0,0.05)',
                }}>
                    <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 20 }}>รายได้ตามโซน</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                        {stats.popularZones.map((zone, i) => {
                            const pct = ((zone.count / totalZoneCount) * 100).toFixed(1);
                            return (
                                <div key={i}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                            <div style={{ width: 10, height: 10, borderRadius: '50%', background: zoneColors[i] }}></div>
                                            <span style={{ fontSize: '0.85rem', color: 'var(--text-primary)', fontWeight: 500 }}>{zone.name}</span>
                                        </div>
                                        <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600 }}>{zone.count} ครั้ง ({pct}%)</span>
                                    </div>
                                    <div style={{ width: '100%', height: 8, borderRadius: 99, background: '#f1f5f9', overflow: 'hidden' }}>
                                        <div style={{
                                            height: '100%', borderRadius: 99,
                                            width: `${pct}%`,
                                            background: zoneColors[i],
                                            transition: 'width 1s ease',
                                        }}></div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Monthly Revenue Table */}
            <div style={{
                padding: 24, borderRadius: 14, background: 'white',
                boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                border: '1px solid rgba(0,0,0,0.05)',
                marginBottom: 32,
            }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 16 }}>สรุปรายได้รายเดือน</h3>
                <div style={{ overflowX: 'auto' }}>
                    <table className="table-modern">
                        <thead>
                            <tr>
                                <th>เดือน</th>
                                <th>รายได้</th>
                                <th>สัดส่วน</th>
                                <th>แนวโน้ม</th>
                            </tr>
                        </thead>
                        <tbody>
                            {stats.monthlySales.map((m, i) => {
                                const pct = ((m.revenue / maxMonthlyRev) * 100).toFixed(1);
                                const prevRev = i > 0 ? stats.monthlySales[i - 1].revenue : m.revenue;
                                const change = ((m.revenue - prevRev) / prevRev * 100).toFixed(1);
                                const isUp = parseFloat(change) >= 0;
                                return (
                                    <tr key={i}>
                                        <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{m.month}</td>
                                        <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>฿{m.revenue.toLocaleString()}</td>
                                        <td>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                                <div style={{ width: 80, height: 6, borderRadius: 99, background: '#f1f5f9', overflow: 'hidden' }}>
                                                    <div style={{ height: '100%', borderRadius: 99, width: `${pct}%`, background: 'var(--primary)' }}></div>
                                                </div>
                                                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{pct}%</span>
                                            </div>
                                        </td>
                                        <td>
                                            <span style={{
                                                fontSize: '0.8rem', fontWeight: 600,
                                                color: isUp ? '#16a34a' : '#ef4444',
                                                padding: '2px 8px', borderRadius: 6,
                                                background: isUp ? 'rgba(34,197,94,0.1)' : 'rgba(239,68,68,0.1)',
                                            }}>
                                                {isUp ? '+' : ''}{change}%
                                            </span>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Booking History */}
            <div style={{
                padding: 24, borderRadius: 14, background: 'white',
                boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                border: '1px solid rgba(0,0,0,0.05)',
            }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 16 }}>ประวัติการจองทั้งหมด</h3>
                <div style={{ overflowX: 'auto' }}>
                    <table className="table-modern">
                        <thead>
                            <tr>
                                <th>รหัส</th>
                                <th>รหัสตั๋ว</th>
                                <th>โซน</th>
                                <th>วันที่</th>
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
                                        <td style={{ fontFamily: 'monospace', color: '#06b6d4' }}>{b.ticketCode}</td>
                                        <td>{zone?.name || b.zone}</td>
                                        <td>{b.date}</td>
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

            {/* Styles for 3D Ride Info Hotspots */}
            <style jsx>{`
                .ride-info-hotspot {
                    background: none;
                    border: none;
                    cursor: pointer;
                    padding: 0;
                    transition: transform 0.2s;
                }
                .ride-info-hotspot:hover {
                    transform: scale(1.1);
                }
                .ride-hotspot-bubble {
                    background: rgba(255,255,255,0.96);
                    padding: 8px 12px;
                    border-radius: 10px;
                    border: 1.5px solid var(--ride-color, #3b82f6);
                    box-shadow: 0 4px 16px rgba(0,0,0,0.12);
                    min-width: 100px;
                    text-align: left;
                    backdrop-filter: blur(8px);
                }
                .ride-info-hotspot:hover .ride-hotspot-bubble {
                    box-shadow: 0 6px 24px rgba(0,0,0,0.18);
                }
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(8px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </div>
    );
}
