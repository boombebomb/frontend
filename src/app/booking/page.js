"use client";
import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { zones, ticketPrices, timeSlots, mockDailyStats, DAILY_VISITOR_LIMIT } from "@/data/zones";

function BookingContent() {
    const { user, isLoggedIn, loading } = useAuth();
    const router = useRouter();
    const searchParams = useSearchParams();
    const [selectedZone, setSelectedZone] = useState("");
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const [adults, setAdults] = useState(1);
    const [children, setChildren] = useState(0);
    const [toddlers, setToddlers] = useState(0);
    const [showSummary, setShowSummary] = useState(false);
    const [error, setError] = useState("");
    const [selectedSeats, setSelectedSeats] = useState([]);
    // Guest fields
    const [guestName, setGuestName] = useState("");
    const [guestEmail, setGuestEmail] = useState("");

    const today = new Date().toISOString().split("T")[0];
    const visitorsToday = mockDailyStats.visitorsToday;
    const isDayFull = visitorsToday >= DAILY_VISITOR_LIMIT;
    const remainingVisitors = DAILY_VISITOR_LIMIT - visitorsToday;
    const zone = zones.find(z => z.id === selectedZone);
    const totalPrice = zone ? (zone.free ? 0 : (adults * ticketPrices.adult.price) + (children * ticketPrices.child.price) + (toddlers * ticketPrices.toddler.price) + (zone.price > 0 ? zone.price * (adults + children) : 0)) : 0;
    const totalPeople = adults + children + toddlers;

    // Get booked seats for a specific zone/date/time
    const getBookedSeatsData = (zoneId, dateVal, timeVal) => {
        try {
            const bookings = JSON.parse(localStorage.getItem("payappark_bookings") || "[]");
            const relevantBookings = bookings.filter(b => b.zone === zoneId && b.date === dateVal && b.time === timeVal && b.status !== "cancelled");
            const bookedSeatIds = [];
            relevantBookings.forEach(b => {
                if (b.seats) bookedSeatIds.push(...b.seats);
            });
            const totalBooked = relevantBookings.reduce((sum, b) => sum + (b.adults || 0) + (b.children || 0) + (b.toddlers || 0), 0);
            return { bookedSeatIds, totalBooked };
        } catch { return { bookedSeatIds: [], totalBooked: 0 }; }
    };

    const getBookedSeats = (zoneId, dateVal, timeVal) => {
        return getBookedSeatsData(zoneId, dateVal, timeVal).totalBooked;
    };

    // Reset seat selection when zone/date/time changes
    useEffect(() => { setSelectedSeats([]); }, [selectedZone, date, time]);

    // Auto-select zone from URL query parameter
    useEffect(() => {
        const zoneParam = searchParams.get("zone");
        if (zoneParam) setSelectedZone(zoneParam);
    }, [searchParams]);

    const capacity = zone?.capacity || 20;
    const { bookedSeatIds, totalBooked } = selectedZone && date && time
        ? getBookedSeatsData(selectedZone, date, time)
        : { bookedSeatIds: [], totalBooked: 0 };
    const remaining = capacity - totalBooked;

    const toggleSeat = (seatId) => {
        if (bookedSeatIds.includes(seatId)) return;
        if (selectedSeats.includes(seatId)) {
            setSelectedSeats(selectedSeats.filter(s => s !== seatId));
        } else {
            if (selectedSeats.length >= totalPeople) {
                setError(`คุณเลือกจำนวนผู้เข้าชม ${totalPeople} คน กรุณาลดที่นั่งก่อนเลือกเพิ่ม`);
                return;
            }
            setSelectedSeats([...selectedSeats, seatId]);
        }
        setError("");
    };

    const handleProceed = () => {
        setError("");
        if (!selectedZone) { setError("กรุณาเลือกโซน"); return; }
        if (!date) { setError("กรุณาเลือกวัน"); return; }
        if (!time) { setError("กรุณาเลือกรอบเวลา"); return; }
        if (totalPeople < 1) { setError("กรุณาเลือกจำนวนผู้เข้าชม"); return; }
        if (!isLoggedIn) {
            if (!guestName.trim()) { setError("กรุณากรอกชื่อ"); return; }
            if (!guestEmail.trim() || !guestEmail.includes("@")) { setError("กรุณากรอก Email ที่ถูกต้อง"); return; }
        }
        if (zone && zone.status === "suspended") { setError("โซนนี้ถูกระงับชั่วคราว"); return; }
        if (selectedSeats.length !== totalPeople) {
            setError(`กรุณาเลือกที่นั่ง ${totalPeople} ที่ (เลือกแล้ว ${selectedSeats.length} ที่)`);
            return;
        }
        setShowSummary(true);
    };

    const handleConfirm = () => {
        const bookingData = {
            zone: selectedZone,
            zoneName: zone?.name,
            date, time, adults, children, toddlers,
            seats: selectedSeats,
            total: totalPrice,
            userName: isLoggedIn ? user.name : guestName,
            userEmail: isLoggedIn ? user.email : guestEmail,
            isGuest: !isLoggedIn,
        };
        localStorage.setItem("payappark_pending_booking", JSON.stringify(bookingData));
        router.push("/payment");
    };

    const activeZones = zones.filter(z => z.status !== "suspended");

    // Build seat grid (rows x cols)
    const cols = 5;
    const rows = Math.ceil(capacity / cols);
    const seatGrid = [];
    for (let r = 0; r < rows; r++) {
        const row = [];
        for (let c = 0; c < cols; c++) {
            const seatNum = r * cols + c + 1;
            if (seatNum <= capacity) row.push(seatNum);
        }
        seatGrid.push(row);
    }

    if (loading) return <div style={{ minHeight: '100vh', paddingTop: 80, textAlign: 'center', color: 'var(--text-secondary)' }}>กำลังโหลด...</div>;

    return (
        <div style={{ minHeight: '100vh', paddingTop: 80 }}>
            <div style={{ maxWidth: 640, margin: '0 auto', padding: '32px 16px' }}>
                <h1 className="gradient-text" style={{ fontSize: '2rem', fontWeight: 700, textAlign: 'center', marginBottom: 8 }}>จองตั๋ว</h1>
                <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: 32, fontSize: '0.9rem' }}>เลือกโซนและรอบเวลาที่ต้องการ</p>

                {/* Daily Visitor Limit Alert */}
                {isDayFull && (
                    <div style={{
                        padding: '20px 24px', borderRadius: 16, marginBottom: 24,
                        background: 'linear-gradient(135deg, #fef2f2, #fee2e2)',
                        border: '2px solid #fca5a5',
                        textAlign: 'center',
                    }}>
                        <p style={{ fontSize: '1.2rem', marginBottom: 6 }}>🚫</p>
                        <p style={{ fontSize: '1rem', fontWeight: 700, color: '#dc2626', margin: '0 0 4px' }}>วันนี้ผู้เข้าชมเต็มแล้ว!</p>
                        <p style={{ fontSize: '0.8rem', color: '#7f1d1d', margin: 0 }}>จำกัดวันละ {DAILY_VISITOR_LIMIT.toLocaleString()} คน กรุณาเลือกวันอื่น</p>
                    </div>
                )}
                {!isDayFull && remainingVisitors <= 100 && (
                    <div style={{
                        padding: '14px 20px', borderRadius: 14, marginBottom: 20,
                        background: 'linear-gradient(135deg, #fffbeb, #fef3c7)',
                        border: '1.5px solid #fcd34d',
                        display: 'flex', alignItems: 'center', gap: 10,
                    }}>
                        <span style={{ fontSize: '1.1rem' }}>⚠️</span>
                        <div>
                            <p style={{ fontSize: '0.85rem', fontWeight: 600, color: '#92400e', margin: 0 }}>ใกล้เต็มแล้ว!</p>
                            <p style={{ fontSize: '0.75rem', color: '#a16207', margin: 0 }}>เหลืออีก {remainingVisitors} คน จากทั้งหมด {DAILY_VISITOR_LIMIT} คน/วัน</p>
                        </div>
                    </div>
                )}

                {!showSummary ? (
                    <div className="glass-strong animate-bounce-in" style={{ padding: '32px 28px', borderRadius: 16, background: 'white' }}>

                        {/* Guest info */}
                        {!isLoggedIn && (
                            <div style={{ marginBottom: 24, padding: 16, borderRadius: 14, background: 'rgba(37,99,235,0.05)', border: '1px solid rgba(37,99,235,0.1)' }}>
                                <p style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--primary)', marginBottom: 12 }}>จองแบบ Guest</p>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                                    <div>
                                        <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: 4 }}>ชื่อ</label>
                                        <input type="text" className="input-field" placeholder="ชื่อ-นามสกุล" value={guestName} onChange={(e) => setGuestName(e.target.value)} />
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: 4 }}>Email</label>
                                        <input type="email" className="input-field" placeholder="your@email.com" value={guestEmail} onChange={(e) => setGuestEmail(e.target.value)} />
                                    </div>
                                </div>
                                <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: 8 }}>
                                    <a href="/login" style={{ color: 'var(--primary)' }}>เข้าสู่ระบบ</a> เพื่อรับสิทธิ์พิเศษสำหรับสมาชิก
                                </p>
                            </div>
                        )}

                        {/* Zone Selection */}
                        <div style={{ marginBottom: 20 }}>
                            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-secondary)', marginBottom: 8 }}>เลือกโซน</label>
                            <select className="input-field" value={selectedZone} onChange={(e) => setSelectedZone(e.target.value)}>
                                <option value="">-- เลือกโซน --</option>
                                {activeZones.map(z => (
                                    <option key={z.id} value={z.id}>{z.name} {z.free ? "(ฟรี)" : `(${z.price.toLocaleString()} บาท/คน)`}</option>
                                ))}
                            </select>
                        </div>

                        {/* Date */}
                        <div style={{ marginBottom: 20 }}>
                            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-secondary)', marginBottom: 8 }}>วันที่</label>
                            <input type="date" className="input-field" min={today} value={date} onChange={(e) => setDate(e.target.value)} />
                        </div>

                        {/* Time */}
                        <div style={{ marginBottom: 20 }}>
                            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-secondary)', marginBottom: 10 }}>รอบเวลา</label>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                                {timeSlots.map(t => {
                                    const booked = selectedZone && date ? getBookedSeats(selectedZone, date, t) : 0;
                                    const cap = zone?.capacity || 20;
                                    const isFull = booked >= cap;
                                    const isSelected = time === t;
                                    return (
                                        <button
                                            key={t}
                                            type="button"
                                            disabled={isFull}
                                            onClick={() => setTime(t)}
                                            style={{
                                                padding: '10px 14px',
                                                borderRadius: 10,
                                                border: isSelected ? '2px solid var(--primary)' : '1.5px solid #e2e8f0',
                                                background: isFull ? '#f8fafc' : isSelected ? 'var(--primary)' : 'white',
                                                color: isFull ? '#94a3b8' : isSelected ? 'white' : 'var(--text-primary)',
                                                cursor: isFull ? 'not-allowed' : 'pointer',
                                                fontSize: '0.85rem',
                                                fontWeight: 600,
                                                opacity: isFull ? 0.5 : 1,
                                                transition: 'all 0.15s',
                                                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
                                                minWidth: 80,
                                            }}
                                        >
                                            <span>{t}</span>
                                            <span style={{
                                                fontSize: '0.65rem', fontWeight: 400,
                                                color: isFull ? '#94a3b8' : isSelected ? 'rgba(255,255,255,0.8)' : 'var(--text-secondary)',
                                            }}>
                                                {isFull ? 'เต็ม' : `ว่าง ${cap - booked}`}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* People count */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, marginBottom: 20 }}>
                            {[
                                { label: `ผู้ใหญ่ (${ticketPrices.adult.price}฿)`, value: adults, setter: setAdults },
                                { label: `เด็ก (${ticketPrices.child.price}฿)`, value: children, setter: setChildren },
                                { label: "เด็กเล็ก (ฟรี)", value: toddlers, setter: setToddlers },
                            ].map(({ label, value, setter }) => (
                                <div key={label}>
                                    <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: 4 }}>{label}</label>
                                    <input type="number" className="input-field" min={0} max={20} value={value} onChange={(e) => setter(Math.max(0, parseInt(e.target.value) || 0))} style={{ textAlign: 'center' }} />
                                </div>
                            ))}
                        </div>

                        {/* Seat Map */}
                        {selectedZone && date && time && totalPeople > 0 && (
                            <div style={{ marginBottom: 20, padding: 20, borderRadius: 16, background: '#f8fafc', border: '1px solid #e2e8f0' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                                    <p style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)', margin: 0 }}>เลือกที่นั่ง</p>
                                    <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', margin: 0 }}>
                                        เลือกแล้ว {selectedSeats.length}/{totalPeople} ที่
                                    </p>
                                </div>

                                {/* Legend */}
                                <div style={{ display: 'flex', gap: 16, marginBottom: 14, justifyContent: 'center' }}>
                                    {[
                                        { color: '#e2e8f0', border: '#cbd5e1', label: 'ว่าง' },
                                        { color: 'var(--primary)', border: 'var(--primary)', label: 'เลือกแล้ว' },
                                        { color: '#fca5a5', border: '#ef4444', label: 'ไม่ว่าง' },
                                    ].map(({ color, border, label }) => (
                                        <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                                            <div style={{ width: 16, height: 16, borderRadius: 4, background: color, border: `1px solid ${border}` }} />
                                            <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>{label}</span>
                                        </div>
                                    ))}
                                </div>

                                {/* Stage / Front indicator */}
                                <div style={{ textAlign: 'center', marginBottom: 12, padding: '6px 0', borderRadius: 8, background: '#e2e8f0', fontSize: '0.7rem', fontWeight: 600, color: '#64748b', letterSpacing: 2 }}>
                                    ทางเข้า
                                </div>

                                {/* Seat Grid */}
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'center' }}>
                                    {seatGrid.map((row, ri) => (
                                        <div key={ri} style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                                            <span style={{ width: 20, fontSize: '0.65rem', color: '#94a3b8', textAlign: 'right' }}>{String.fromCharCode(65 + ri)}</span>
                                            {row.map((seatNum) => {
                                                const seatId = `${String.fromCharCode(65 + ri)}${seatNum - ri * cols}`;
                                                const isBooked = bookedSeatIds.includes(seatId);
                                                const isSelected = selectedSeats.includes(seatId);
                                                return (
                                                    <button
                                                        key={seatNum}
                                                        onClick={() => toggleSeat(seatId)}
                                                        disabled={isBooked}
                                                        title={isBooked ? `ที่นั่ง ${seatId} - ไม่ว่าง` : isSelected ? `ที่นั่ง ${seatId} - เลือกแล้ว` : `ที่นั่ง ${seatId} - ว่าง`}
                                                        style={{
                                                            width: 36, height: 36,
                                                            borderRadius: 6,
                                                            border: isBooked ? '1px solid #ef4444' : isSelected ? '2px solid var(--primary)' : '1px solid #cbd5e1',
                                                            background: isBooked ? '#fca5a5' : isSelected ? 'var(--primary)' : '#e2e8f0',
                                                            color: isBooked ? '#991b1b' : isSelected ? 'white' : '#475569',
                                                            fontSize: '0.65rem',
                                                            fontWeight: 600,
                                                            cursor: isBooked ? 'not-allowed' : 'pointer',
                                                            transition: 'all 0.2s',
                                                            opacity: isBooked ? 0.6 : 1,
                                                        }}
                                                    >
                                                        {seatId}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    ))}
                                </div>

                                {/* Seat Status */}
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 14, padding: '10px 14px', borderRadius: 10, background: 'white', border: '1px solid #e2e8f0' }}>
                                    <div style={{ textAlign: 'center' }}>
                                        <p style={{ fontSize: '1rem', fontWeight: 700, color: '#16a34a', margin: 0 }}>{remaining}</p>
                                        <p style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', margin: 0 }}>ว่าง</p>
                                    </div>
                                    <div style={{ textAlign: 'center' }}>
                                        <p style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--primary)', margin: 0 }}>{selectedSeats.length}</p>
                                        <p style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', margin: 0 }}>เลือกแล้ว</p>
                                    </div>
                                    <div style={{ textAlign: 'center' }}>
                                        <p style={{ fontSize: '1rem', fontWeight: 700, color: '#ef4444', margin: 0 }}>{totalBooked}</p>
                                        <p style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', margin: 0 }}>ไม่ว่าง</p>
                                    </div>
                                    <div style={{ textAlign: 'center' }}>
                                        <p style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>{capacity}</p>
                                        <p style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', margin: 0 }}>ทั้งหมด</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Price */}
                        <div style={{ padding: '16px 20px', borderRadius: 14, background: 'var(--gradient-light)', marginBottom: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ fontWeight: 500, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>ราคารวม</span>
                            <span className="gradient-text" style={{ fontWeight: 700, fontSize: '1.5rem' }}>{totalPrice.toLocaleString()} ฿</span>
                        </div>

                        {error && <p style={{ color: '#ef4444', fontSize: '0.85rem', textAlign: 'center', marginBottom: 16 }}>{error}</p>}

                        <button onClick={handleProceed} className="btn-primary" style={{ width: '100%' }} disabled={isDayFull}>{isDayFull ? 'วันนี้ผู้เข้าชมเต็มแล้ว' : 'ดูสรุปการจอง'}</button>
                    </div>
                ) : (
                    <div className="glass-strong animate-bounce-in" style={{ padding: '32px 28px', borderRadius: 16, background: 'white' }}>
                        <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: 24, textAlign: 'center', color: 'var(--text-primary)' }}>สรุปการจอง</h2>
                        {[
                            { label: "ผู้จอง", value: isLoggedIn ? user.name : `${guestName} (Guest)` },
                            { label: "Email", value: isLoggedIn ? user.email : guestEmail },
                            { label: "โซน", value: zone?.name },
                            { label: "วันที่", value: date },
                            { label: "รอบเวลา", value: time },
                            { label: "ที่นั่ง", value: selectedSeats.join(", ") },
                            { label: "ผู้ใหญ่", value: `${adults} คน (${(adults * ticketPrices.adult.price).toLocaleString()} ฿)` },
                            { label: "เด็ก", value: `${children} คน (${(children * ticketPrices.child.price).toLocaleString()} ฿)` },
                            { label: "เด็กเล็ก", value: `${toddlers} คน (ฟรี)` },
                        ].map(({ label, value }) => (
                            <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #f1f5f9', fontSize: '0.9rem' }}>
                                <span style={{ color: 'var(--text-secondary)' }}>{label}</span>
                                <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{value}</span>
                            </div>
                        ))}
                        <div style={{ padding: '16px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
                            <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>ราคารวม</span>
                            <span className="gradient-text" style={{ fontWeight: 700, fontSize: '1.5rem' }}>{totalPrice.toLocaleString()} ฿</span>
                        </div>
                        <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
                            <button onClick={() => setShowSummary(false)} className="btn-secondary" style={{ flex: 1 }}>แก้ไข</button>
                            <button onClick={handleConfirm} className="btn-primary" style={{ flex: 1 }}>ไปชำระเงิน</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default function BookingPage() {
    return (
        <Suspense fallback={<div style={{ minHeight: '100vh', paddingTop: 80, textAlign: 'center', color: 'var(--text-secondary)' }}>กำลังโหลด...</div>}>
            <BookingContent />
        </Suspense>
    );
}
