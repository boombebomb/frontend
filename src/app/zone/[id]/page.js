"use client";
import { useParams, useRouter } from "next/navigation";
import { zones, ticketPrices, timeSlots } from "@/data/zones";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

const ModelViewer = dynamic(() => import("@/components/ModelViewer"), { ssr: false });
const ARViewer = dynamic(() => import("@/components/ARViewer"), { ssr: false });

export default function ZoneDetailPage() {
    const params = useParams();
    const router = useRouter();
    const { user, isLoggedIn } = useAuth();
    const zone = zones.find(z => z.id === params.id);
    const [viewMode, setViewMode] = useState("3d");
    const [selectedSeats, setSelectedSeats] = useState([]);
    const [activeRide, setActiveRide] = useState(null);
    // Booking form state
    const [showBookingForm, setShowBookingForm] = useState(false);
    const bookingFormRef = useRef(null);
    const [bookDate, setBookDate] = useState("");
    const [bookTime, setBookTime] = useState("");
    const [adults, setAdults] = useState(1);
    const [children, setChildren] = useState(0);
    const [toddlers, setToddlers] = useState(0);
    const [guestName, setGuestName] = useState("");
    const [guestEmail, setGuestEmail] = useState("");
    const [bookError, setBookError] = useState("");
    const today = new Date().toISOString().split("T")[0];

    const crowdColor = { low: "#22c55e", medium: "#f59e0b", high: "#ef4444" };
    const crowdLabel = { low: "น้อย", medium: "ปานกลาง", high: "มาก" };
    const crowdBg = { low: "rgba(34,197,94,0.08)", medium: "rgba(245,158,11,0.08)", high: "rgba(239,68,68,0.08)" };
    const statusLabel = { active: "เปิดให้บริการ", maintenance: "กำลังซ่อมบำรุง", suspended: "ปิดให้บริการ" };
    const statusColor = { active: "#22c55e", maintenance: "#f59e0b", suspended: "#ef4444" };

    // Load model-viewer script for seat hotspots
    useEffect(() => {
        if (!customElements.get("model-viewer")) {
            const script = document.createElement("script");
            script.type = "module";
            script.src = "https://cdn.jsdelivr.net/npm/@google/model-viewer@latest/dist/model-viewer.min.js";
            document.head.appendChild(script);
        }
    }, []);

    // Set the first ride with seats as active
    useEffect(() => {
        if (zone) {
            const rideWithSeats = zone.rides?.find(r => r.seats && r.seats.length > 0);
            if (rideWithSeats) setActiveRide(rideWithSeats);
        }
    }, [zone]);

    const toggleSeat = (seat) => {
        if (seat.status === "occupied") return;
        setSelectedSeats(prev =>
            prev.includes(seat.id)
                ? prev.filter(id => id !== seat.id)
                : [...prev, seat.id]
        );
    };

    const getSeatColor = (seat) => {
        if (selectedSeats.includes(seat.id)) return "#3b82f6";
        if (seat.status === "occupied") return "#ef4444";
        return "#ffffff";
    };

    const getSeatBorder = (seat) => {
        if (selectedSeats.includes(seat.id)) return "#2563eb";
        if (seat.status === "occupied") return "#dc2626";
        return "#d1d5db";
    };

    if (!zone) {
        return (
            <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 16 }}>
                <p style={{ fontSize: "1.2rem", color: "var(--text-secondary)" }}>ไม่พบโซนที่ต้องการ</p>
                <Link href="/" className="btn-primary" style={{ textDecoration: "none" }}>กลับหน้าหลัก</Link>
            </div>
        );
    }

    // Group seats by row for 2D map
    const seatRows = activeRide?.seats
        ? Object.values(activeRide.seats.reduce((acc, seat) => {
            if (!acc[seat.row]) acc[seat.row] = [];
            acc[seat.row].push(seat);
            return acc;
        }, {}))
        : [];

    return (
        <div style={{ minHeight: "100vh", paddingBottom: 40 }}>
            {/* Header Bar */}
            <div style={{
                position: "sticky", top: 64, zIndex: 40,
                background: "rgba(255,255,255,0.92)", backdropFilter: "blur(12px)",
                borderBottom: "1.5px solid rgba(0,0,0,0.06)",
                padding: "12px 16px",
            }}>
                <div style={{ maxWidth: 1000, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <Link href="/" style={{ textDecoration: "none", color: "var(--text-secondary)", fontSize: "0.85rem", display: "flex", alignItems: "center", gap: 4 }}>
                            กลับ
                        </Link>
                        <div style={{ width: 1, height: 20, background: "rgba(0,0,0,0.1)" }} />
                        <div style={{
                            width: 32, height: 32, borderRadius: 8,
                            background: `${zone.color}12`, border: `1.5px solid ${zone.color}30`,
                            display: "flex", alignItems: "center", justifyContent: "center",
                        }}>
                            <img src={zone.icon} alt="" style={{ width: 20, height: 20, objectFit: "contain" }} />
                        </div>
                        <span style={{ fontWeight: 700, fontSize: "0.95rem" }}>{zone.name}</span>
                    </div>
                    {!zone.free && (
                        <Link href={`/booking?zone=${zone.id}`} style={{ textDecoration: "none" }}>
                            <button className="btn-primary" style={{ padding: "6px 18px", fontSize: "0.8rem", borderRadius: 10 }}>
                                จองตั๋ว
                            </button>
                        </Link>
                    )}
                </div>
            </div>

            <div style={{ maxWidth: 1000, margin: "0 auto", padding: "24px 16px" }}>
                {/* Zone Title */}
                <div style={{ marginBottom: 24 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 8 }}>
                        <div style={{
                            width: 56, height: 56, borderRadius: 14,
                            background: `${zone.color}12`, border: `2px solid ${zone.color}30`,
                            display: "flex", alignItems: "center", justifyContent: "center",
                        }}>
                            <img src={zone.icon} alt={zone.name} style={{ width: 36, height: 36, objectFit: "contain" }} />
                        </div>
                        <div>
                            <h1 style={{ fontSize: "1.6rem", fontWeight: 800, color: "var(--text-primary)", margin: 0 }}>{zone.name}</h1>
                            <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", margin: 0 }}>{zone.nameEn}</p>
                        </div>
                    </div>
                </div>

                {/* Status + Quick Info Cards */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 12, marginBottom: 24 }}>
                    <div style={{ padding: "14px 16px", borderRadius: 14, background: "white", border: "1.5px solid rgba(0,0,0,0.06)", boxShadow: "0 2px 8px rgba(0,0,0,0.03)" }}>
                        <p style={{ fontSize: "0.7rem", color: "var(--text-secondary)", margin: "0 0 4px" }}>สถานะ</p>
                        <p style={{ fontSize: "0.9rem", fontWeight: 700, margin: 0, color: statusColor[zone.status] }}>{statusLabel[zone.status]}</p>
                    </div>
                    <div style={{ padding: "14px 16px", borderRadius: 14, background: "white", border: "1.5px solid rgba(0,0,0,0.06)", boxShadow: "0 2px 8px rgba(0,0,0,0.03)" }}>
                        <p style={{ fontSize: "0.7rem", color: "var(--text-secondary)", margin: "0 0 4px" }}>ราคา</p>
                        <p style={{ fontSize: "0.9rem", fontWeight: 700, margin: 0, color: zone.free ? "#22c55e" : "#f97316" }}>
                            {zone.free ? "ฟรี" : `${zone.price?.toLocaleString()} ฿`}
                        </p>
                    </div>
                    <div style={{ padding: "14px 16px", borderRadius: 14, background: "white", border: "1.5px solid rgba(0,0,0,0.06)", boxShadow: "0 2px 8px rgba(0,0,0,0.03)" }}>
                        <p style={{ fontSize: "0.7rem", color: "var(--text-secondary)", margin: "0 0 4px" }}>เวลาเปิด</p>
                        <p style={{ fontSize: "0.9rem", fontWeight: 700, margin: 0 }}>{zone.openTime} - {zone.closeTime}</p>
                    </div>
                    <div style={{ padding: "14px 16px", borderRadius: 14, background: "white", border: "1.5px solid rgba(0,0,0,0.06)", boxShadow: "0 2px 8px rgba(0,0,0,0.03)" }}>
                        <p style={{ fontSize: "0.7rem", color: "var(--text-secondary)", margin: "0 0 4px" }}>ระยะเวลา</p>
                        <p style={{ fontSize: "0.9rem", fontWeight: 700, margin: 0 }}>{zone.duration}</p>
                    </div>
                    <div style={{ padding: "14px 16px", borderRadius: 14, background: "white", border: "1.5px solid rgba(0,0,0,0.06)", boxShadow: "0 2px 8px rgba(0,0,0,0.03)" }}>
                        <p style={{ fontSize: "0.7rem", color: "var(--text-secondary)", margin: "0 0 4px" }}>ความจุ</p>
                        <p style={{ fontSize: "0.9rem", fontWeight: 700, margin: 0 }}>{zone.capacity} คน</p>
                    </div>
                    <div style={{ padding: "14px 16px", borderRadius: 14, background: crowdBg[zone.crowd], border: "1.5px solid rgba(0,0,0,0.06)", boxShadow: "0 2px 8px rgba(0,0,0,0.03)" }}>
                        <p style={{ fontSize: "0.7rem", color: "var(--text-secondary)", margin: "0 0 4px" }}>ความหนาแน่น</p>
                        <p style={{ fontSize: "0.9rem", fontWeight: 700, margin: 0, color: crowdColor[zone.crowd] }}>{crowdLabel[zone.crowd]}</p>
                    </div>
                </div>

                {/* 3D Model with Seat Selection */}
                {activeRide ? (
                    <div style={{ marginBottom: 24 }}>
                        <h3 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: 12, color: "var(--text-primary)" }}>
                            เลือกที่นั่ง — {activeRide.name}
                        </h3>

                        {/* Model + Seat Map (always 2-column) */}
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: 16, alignItems: "stretch" }}>
                            {/* 3D Model with seat hotspots */}
                            <div style={{ borderRadius: 18, overflow: "hidden", minHeight: 450, boxShadow: "0 4px 24px rgba(0,0,0,0.08)", position: "relative" }}>
                                <model-viewer
                                    src={zone.model}
                                    alt={zone.name}
                                    camera-controls
                                    auto-rotate
                                    auto-rotate-delay="5000"
                                    rotation-per-second="10deg"
                                    shadow-intensity="1"
                                    exposure="1.1"
                                    camera-orbit="30deg 60deg 105%"
                                    min-camera-orbit="auto auto 60%"
                                    max-camera-orbit="auto auto 200%"
                                    style={{ width: "100%", height: "100%", "--poster-color": "transparent" }}
                                >
                                    {activeRide.seats.map((seat) => (
                                        <button
                                            key={seat.id}
                                            className="seat-hotspot"
                                            slot={`hotspot-seat-${seat.id}`}
                                            data-position={seat.position}
                                            data-normal="0m 1m 0m"
                                            data-visibility-attribute="visible"
                                            onClick={() => toggleSeat(seat)}
                                            style={{
                                                "--seat-bg": getSeatColor(seat),
                                                "--seat-border": getSeatBorder(seat),
                                                cursor: seat.status === "occupied" ? "not-allowed" : "pointer",
                                            }}
                                        >
                                            <span className="seat-dot"></span>
                                            <span className="seat-id">{seat.id}</span>
                                        </button>
                                    ))}
                                </model-viewer>
                            </div>

                            {/* 2D Seat Map Panel */}
                            <div style={{
                                borderRadius: 16, padding: "20px 16px",
                                background: "white", border: "1.5px solid rgba(0,0,0,0.06)",
                                boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
                                display: "flex", flexDirection: "column",
                                alignSelf: "stretch", justifyContent: "space-between",
                            }}>
                                <h4 style={{ fontSize: "0.85rem", fontWeight: 700, marginBottom: 12, textAlign: "center", color: "var(--text-primary)" }}>
                                    แผนผังที่นั่ง
                                </h4>

                                {/* Legend */}
                                <div style={{ display: "flex", gap: 12, justifyContent: "center", marginBottom: 16, flexWrap: "wrap" }}>
                                    {[
                                        { color: "#fff", border: "#d1d5db", label: "ว่าง" },
                                        { color: "#ef4444", border: "#dc2626", label: "ไม่ว่าง" },
                                        { color: "#3b82f6", border: "#2563eb", label: "เลือกแล้ว" },
                                    ].map(l => (
                                        <div key={l.label} style={{ display: "flex", alignItems: "center", gap: 4, fontSize: "0.65rem", color: "var(--text-secondary)" }}>
                                            <div style={{ width: 14, height: 14, borderRadius: 4, background: l.color, border: `2px solid ${l.border}` }} />
                                            {l.label}
                                        </div>
                                    ))}
                                </div>

                                {/* Direction indicator */}
                                <div style={{ textAlign: "center", fontSize: "0.6rem", color: "var(--text-secondary)", marginBottom: 8, padding: "4px", background: "#f8fafc", borderRadius: 6 }}>
                                    ด้านหน้า
                                </div>

                                {/* Seat Grid */}
                                <div style={{ display: "flex", flexDirection: "column", gap: 6, alignItems: "center", flex: 1 }}>
                                    {seatRows.map((row, rowIdx) => (
                                        <div key={rowIdx} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                                            <span style={{ width: 16, fontSize: "0.65rem", fontWeight: 700, color: "var(--text-secondary)" }}>{row[0]?.row}</span>
                                            {row.map(seat => (
                                                <button
                                                    key={seat.id}
                                                    onClick={() => toggleSeat(seat)}
                                                    title={`${seat.id} — ${seat.status === "occupied" ? "ไม่ว่าง" : selectedSeats.includes(seat.id) ? "เลือกแล้ว" : "ว่าง"}`}
                                                    style={{
                                                        width: 36, height: 36,
                                                        borderRadius: 6,
                                                        border: `2px solid ${getSeatBorder(seat)}`,
                                                        background: getSeatColor(seat),
                                                        cursor: seat.status === "occupied" ? "not-allowed" : "pointer",
                                                        color: seat.status === "occupied" || selectedSeats.includes(seat.id) ? "white" : "#374151",
                                                        fontSize: "0.6rem", fontWeight: 700,
                                                        transition: "all 0.15s",
                                                        display: "flex", alignItems: "center", justifyContent: "center",
                                                    }}
                                                >
                                                    {seat.num}
                                                </button>
                                            ))}
                                        </div>
                                    ))}
                                </div>

                                {/* Selected seats summary */}
                                <div style={{ marginTop: 16, borderTop: "1px solid #f1f5f9", paddingTop: 12 }}>
                                    <p style={{ fontSize: "0.7rem", color: "var(--text-secondary)", marginBottom: 6 }}>
                                        เลือกแล้ว: <span style={{ fontWeight: 700, color: "var(--primary)" }}>{selectedSeats.length} ที่นั่ง</span>
                                    </p>
                                    {selectedSeats.length > 0 && (
                                        <>
                                            <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginBottom: 10 }}>
                                                {selectedSeats.map(id => (
                                                    <span key={id} style={{
                                                        padding: "3px 8px", borderRadius: 6, fontSize: "0.65rem", fontWeight: 600,
                                                        background: "rgba(59,130,246,0.1)", color: "#3b82f6", border: "1px solid rgba(59,130,246,0.2)",
                                                    }}>{id}</span>
                                                ))}
                                            </div>
                                            <p style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: 8 }}>
                                                รวม: {(selectedSeats.length * zone.price).toLocaleString()} ฿
                                            </p>
                                            {!showBookingForm && (
                                                <button onClick={() => { setShowBookingForm(true); setTimeout(() => bookingFormRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100); }} className="btn-primary" style={{ width: "100%", fontSize: "0.8rem", padding: "8px 16px", borderRadius: 10 }}>
                                                    จองที่นั่งนี้
                                                </button>
                                            )}
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Booking Form Panel (below model) */}
                        {showBookingForm && selectedSeats.length > 0 && (
                            <div ref={bookingFormRef} style={{
                                marginTop: 20, borderRadius: 18, padding: '28px 32px',
                                background: 'white', border: '1.5px solid rgba(0,0,0,0.06)',
                                boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
                            }}>
                                <h4 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 24, color: 'var(--text-primary)' }}>
                                    รายละเอียดการจอง
                                </h4>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
                                    {/* Left Column: Form fields */}
                                    <div>
                                        {/* Date */}
                                        <div style={{ marginBottom: 18 }}>
                                            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 8 }}>วันที่</label>
                                            <input type="date" className="input-field" min={today} value={bookDate} onChange={e => setBookDate(e.target.value)} style={{ fontSize: '0.9rem', padding: '10px 14px' }} />
                                        </div>

                                        {/* Time Slot Buttons */}
                                        <div style={{ marginBottom: 18 }}>
                                            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 8 }}>รอบเวลา</label>
                                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                                                {timeSlots.map(t => (
                                                    <button key={t} type="button" onClick={() => setBookTime(t)} style={{
                                                        padding: '8px 14px', borderRadius: 10, fontSize: '0.8rem', fontWeight: 600,
                                                        border: bookTime === t ? '2px solid var(--primary)' : '1.5px solid #e2e8f0',
                                                        background: bookTime === t ? 'var(--primary)' : 'white',
                                                        color: bookTime === t ? 'white' : 'var(--text-primary)',
                                                        cursor: 'pointer', transition: 'all 0.15s',
                                                    }}>{t}</button>
                                                ))}
                                            </div>
                                        </div>

                                        {/* People Count */}
                                        <div style={{ marginBottom: 18 }}>
                                            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 8 }}>จำนวนผู้เข้าชม</label>
                                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
                                                {[
                                                    { label: `ผู้ใหญ่ (${ticketPrices.adult.price}฿)`, val: adults, set: setAdults },
                                                    { label: `เด็ก (${ticketPrices.child.price}฿)`, val: children, set: setChildren },
                                                    { label: "เด็กเล็ก (ฟรี)", val: toddlers, set: setToddlers },
                                                ].map(p => (
                                                    <div key={p.label}>
                                                        <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: 4 }}>{p.label}</p>
                                                        <input type="number" className="input-field" min={0} max={20} value={p.val}
                                                            onChange={e => p.set(Math.max(0, parseInt(e.target.value) || 0))}
                                                            style={{ textAlign: 'center', fontSize: '0.9rem', padding: '8px 6px' }} />
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Guest fields */}
                                        {!isLoggedIn && (
                                            <div style={{ padding: 16, borderRadius: 12, background: 'rgba(37,99,235,0.04)', border: '1px solid rgba(37,99,235,0.08)' }}>
                                                <p style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--primary)', marginBottom: 10 }}>ข้อมูลผู้จอง</p>
                                                <div style={{ marginBottom: 10 }}>
                                                    <input type="text" className="input-field" placeholder="ชื่อ-นามสกุล" value={guestName} onChange={e => setGuestName(e.target.value)} style={{ fontSize: '0.9rem', padding: '10px 14px' }} />
                                                </div>
                                                <input type="email" className="input-field" placeholder="Email" value={guestEmail} onChange={e => setGuestEmail(e.target.value)} style={{ fontSize: '0.9rem', padding: '10px 14px' }} />
                                            </div>
                                        )}
                                    </div>

                                    {/* Right Column: Summary */}
                                    <div>
                                        {/* Selected Seats */}
                                        <div style={{ marginBottom: 18 }}>
                                            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 8 }}>ที่นั่งที่เลือก</label>
                                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                                                {selectedSeats.map(id => (
                                                    <span key={id} style={{
                                                        padding: '6px 14px', borderRadius: 8, fontSize: '0.8rem', fontWeight: 600,
                                                        background: 'rgba(59,130,246,0.1)', color: '#3b82f6', border: '1px solid rgba(59,130,246,0.2)',
                                                    }}>{id}</span>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Zone Info */}
                                        <div style={{ marginBottom: 18, padding: 16, borderRadius: 12, background: '#f8fafc' }}>
                                            <p style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: 4 }}>{zone.name}</p>
                                            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{activeRide.name} | {zone.openTime} - {zone.closeTime}</p>
                                        </div>

                                        {/* Price Summary */}
                                        {(() => {
                                            const totalPrice = (adults * ticketPrices.adult.price) + (children * ticketPrices.child.price) + (zone.price > 0 ? zone.price * selectedSeats.length : 0);
                                            return (
                                                <div style={{ padding: '18px 20px', borderRadius: 14, background: 'linear-gradient(135deg, rgba(37,99,235,0.05), rgba(59,130,246,0.08))', marginBottom: 20 }}>
                                                    {zone.price > 0 && (
                                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                                                            <span>ค่าที่นั่ง ({selectedSeats.length} ที่ x {zone.price}฿)</span>
                                                            <span>{(zone.price * selectedSeats.length).toLocaleString()} ฿</span>
                                                        </div>
                                                    )}
                                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                                                        <span>ค่าตั๋วผู้ใหญ่ ({adults} x {ticketPrices.adult.price}฿)</span>
                                                        <span>{(adults * ticketPrices.adult.price).toLocaleString()} ฿</span>
                                                    </div>
                                                    {children > 0 && (
                                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                                                            <span>ค่าตั๋วเด็ก ({children} x {ticketPrices.child.price}฿)</span>
                                                            <span>{(children * ticketPrices.child.price).toLocaleString()} ฿</span>
                                                        </div>
                                                    )}
                                                    <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 12, marginTop: 8, borderTop: '1.5px solid rgba(0,0,0,0.08)', fontWeight: 700, fontSize: '1.1rem', color: 'var(--text-primary)' }}>
                                                        <span>รวมทั้งหมด</span>
                                                        <span style={{ color: 'var(--primary)' }}>{totalPrice.toLocaleString()} ฿</span>
                                                    </div>
                                                </div>
                                            );
                                        })()}

                                        {bookError && <p style={{ color: '#ef4444', fontSize: '0.85rem', marginBottom: 12, textAlign: 'center', padding: '8px', background: 'rgba(239,68,68,0.06)', borderRadius: 8 }}>{bookError}</p>}

                                        {/* Actions */}
                                        <div style={{ display: 'flex', gap: 12 }}>
                                            <button onClick={() => setShowBookingForm(false)} className="btn-secondary" style={{ flex: 1, fontSize: '0.9rem', padding: '12px 16px', borderRadius: 12 }}>ย้อนกลับ</button>
                                            <button onClick={() => {
                                                setBookError("");
                                                if (!bookDate) { setBookError("กรุณาเลือกวัน"); return; }
                                                if (!bookTime) { setBookError("กรุณาเลือกรอบเวลา"); return; }
                                                if (!isLoggedIn && (!guestName.trim() || !guestEmail.includes("@"))) { setBookError("กรุณากรอกชื่อและ Email"); return; }
                                                const totalPrice = (adults * ticketPrices.adult.price) + (children * ticketPrices.child.price) + (zone.price > 0 ? zone.price * selectedSeats.length : 0);
                                                const bookingData = {
                                                    zone: zone.id, zoneName: zone.name,
                                                    date: bookDate, time: bookTime,
                                                    adults, children, toddlers,
                                                    seats: selectedSeats,
                                                    total: totalPrice,
                                                    userName: isLoggedIn ? user.name : guestName,
                                                    userEmail: isLoggedIn ? user.email : guestEmail,
                                                    isGuest: !isLoggedIn,
                                                };
                                                localStorage.setItem("payappark_pending_booking", JSON.stringify(bookingData));
                                                router.push("/payment");
                                            }} className="btn-primary" style={{ flex: 2, fontSize: '0.9rem', padding: '12px 16px', borderRadius: 12 }}>ไปชำระเงิน</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                ) : (
                    /* Normal 3D Model (no seats) */
                    <div style={{ marginBottom: 24 }}>
                        <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
                            <button onClick={() => setViewMode("3d")} style={{
                                padding: "8px 20px", borderRadius: 10, border: "none", cursor: "pointer",
                                background: viewMode === "3d" ? "var(--primary)" : "#f1f5f9",
                                color: viewMode === "3d" ? "white" : "var(--text-secondary)",
                                fontWeight: 600, fontSize: "0.8rem",
                            }}>โมเดล 3D</button>
                            <button onClick={() => setViewMode("ar")} style={{
                                padding: "8px 20px", borderRadius: 10, border: "none", cursor: "pointer",
                                background: viewMode === "ar" ? "var(--primary)" : "#f1f5f9",
                                color: viewMode === "ar" ? "white" : "var(--text-secondary)",
                                fontWeight: 600, fontSize: "0.8rem",
                            }}>AR Viewer</button>
                        </div>
                        <div style={{ borderRadius: 18, overflow: "hidden", height: 400, boxShadow: "0 4px 24px rgba(0,0,0,0.08)" }}>
                            {viewMode === "3d" ? (
                                <ModelViewer src={zone.model} alt={zone.name} />
                            ) : (
                                <ARViewer src={zone.model} alt={zone.name} />
                            )}
                        </div>
                    </div>
                )}

                {/* Description */}
                <div style={{ padding: "20px 24px", borderRadius: 16, background: "white", border: "1.5px solid rgba(0,0,0,0.06)", boxShadow: "0 2px 8px rgba(0,0,0,0.03)", marginBottom: 24 }}>
                    <h3 style={{ fontSize: "0.95rem", fontWeight: 700, marginBottom: 8, color: "var(--text-primary)" }}>รายละเอียด</h3>
                    <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.8, margin: 0 }}>{zone.description}</p>
                </div>

                {/* Rides */}
                {zone.rides && zone.rides.length > 0 && (
                    <div style={{ padding: "20px 24px", borderRadius: 16, background: "white", border: "1.5px solid rgba(0,0,0,0.06)", boxShadow: "0 2px 8px rgba(0,0,0,0.03)", marginBottom: 24 }}>
                        <h3 style={{ fontSize: "0.95rem", fontWeight: 700, marginBottom: 16, color: "var(--text-primary)" }}>เครื่องเล่นในโซน</h3>
                        <div style={{ display: "grid", gap: 10 }}>
                            {zone.rides.map((ride) => (
                                <div key={ride.id} style={{
                                    display: "flex", alignItems: "center", justifyContent: "space-between",
                                    padding: "14px 18px", borderRadius: 12,
                                    background: "#fafafa", border: "1px solid #f1f5f9",
                                }}>
                                    <div>
                                        <p style={{ fontSize: "0.9rem", fontWeight: 600, color: "var(--text-primary)", margin: 0 }}>{ride.name}</p>
                                        <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)", margin: "2px 0 0" }}>
                                            ความจุ {ride.capacity} คน • {ride.duration}
                                            {ride.seats && ` • ${ride.seats.filter(s => s.status === "available").length} ที่นั่งว่าง`}
                                        </p>
                                    </div>
                                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                        <span style={{
                                            padding: "3px 10px", borderRadius: 20, fontSize: "0.7rem", fontWeight: 600,
                                            background: ride.status === "active" ? "rgba(34,197,94,0.1)" : "rgba(239,68,68,0.1)",
                                            color: ride.status === "active" ? "#16a34a" : "#ef4444",
                                        }}>
                                            {ride.status === "active" ? "เปิด" : "ปิด"}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            <style jsx>{`
                .seat-hotspot {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 2px;
                    background: none;
                    border: none;
                    padding: 0;
                    transition: transform 0.15s;
                }
                .seat-hotspot:hover {
                    transform: scale(1.3);
                }
                .seat-dot {
                    width: 20px;
                    height: 20px;
                    border-radius: 4px;
                    background: var(--seat-bg);
                    border: 2px solid var(--seat-border);
                    box-shadow: 0 1px 6px rgba(0,0,0,0.15);
                    transition: all 0.15s;
                }
                .seat-id {
                    font-size: 0.5rem;
                    font-weight: 700;
                    color: rgba(0,0,0,0.6);
                    background: rgba(255,255,255,0.85);
                    padding: 1px 4px;
                    border-radius: 3px;
                    line-height: 1;
                }

                @media (max-width: 768px) {
                    .seat-layout-grid {
                        grid-template-columns: 1fr !important;
                    }
                }
            `}</style>
        </div>
    );
}
