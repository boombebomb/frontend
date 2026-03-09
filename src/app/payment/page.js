"use client";
import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

export default function PaymentPage() {
    const { user, isLoggedIn, loading } = useAuth();
    const router = useRouter();
    const [booking, setBooking] = useState(null);
    const [countdown, setCountdown] = useState(900);
    const [paid, setPaid] = useState(false);

    useEffect(() => {
        const stored = localStorage.getItem("payappark_pending_booking");
        if (stored) setBooking(JSON.parse(stored));
    }, []);

    useEffect(() => {
        if (paid || !booking) return;
        if (countdown <= 0) return;
        const timer = setInterval(() => setCountdown(c => c - 1), 1000);
        return () => clearInterval(timer);
    }, [paid, booking, countdown]);

    const formatTime = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

    const handleConfirmPayment = () => {
        if (countdown <= 0) return;
        const ticketCode = `PP-${Date.now()}`;
        const ticketData = { ...booking, ticketCode, status: "confirmed", paidAt: new Date().toISOString() };
        localStorage.setItem(`payappark_ticket_${ticketCode}`, JSON.stringify(ticketData));
        const bookings = JSON.parse(localStorage.getItem("payappark_bookings") || "[]");
        bookings.push(ticketData);
        localStorage.setItem("payappark_bookings", JSON.stringify(bookings));
        localStorage.removeItem("payappark_pending_booking");
        setPaid(true);
        setTimeout(() => router.push(`/ticket?code=${ticketCode}`), 2000);
    };

    if (loading) return <div style={{ minHeight: '100vh', paddingTop: 80, textAlign: 'center', color: 'var(--text-secondary)' }}>กำลังโหลด...</div>;
    if (!booking) return <div style={{ minHeight: '100vh', paddingTop: 80, textAlign: 'center', color: 'var(--text-secondary)' }}>ไม่พบข้อมูลการจอง</div>;

    return (
        <div style={{ minHeight: '100vh', paddingTop: 80 }}>
            <div style={{ maxWidth: 600, margin: '0 auto', padding: '32px 16px' }}>
                <div className="glass-strong animate-bounce-in" style={{ padding: '32px 28px', borderRadius: 16, background: 'white', textAlign: 'center' }}>
                    {paid ? (
                        <>
                            <div className="animate-bounce-in" style={{ width: 80, height: 80, borderRadius: '50%', background: 'rgba(34,197,94,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg>
                            </div>
                            <h2 style={{ color: '#16a34a', fontWeight: 700, fontSize: '1.3rem', marginBottom: 8 }}>ชำระเงินสำเร็จ!</h2>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>กำลังพาไปหน้าตั๋ว...</p>
                        </>
                    ) : (
                        <>
                            <h1 className="gradient-text" style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: 8 }}>ชำระเงิน</h1>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: 24 }}>สแกน QR Code เพื่อชำระเงินผ่าน PromptPay</p>

                            {/* Countdown */}
                            <div style={{ padding: '12px 20px', borderRadius: 14, marginBottom: 20, background: countdown <= 120 ? 'rgba(239,68,68,0.08)' : 'rgba(37,99,235,0.08)', border: `1px solid ${countdown <= 120 ? 'rgba(239,68,68,0.2)' : 'rgba(37,99,235,0.1)'}` }}>
                                {countdown > 0 ? (
                                    <p style={{ color: countdown <= 120 ? '#ef4444' : 'var(--primary)', fontWeight: 600, margin: 0, fontSize: '1.1rem' }}>
                                        เหลือเวลา {formatTime(countdown)}
                                    </p>
                                ) : (
                                    <p style={{ color: '#ef4444', fontWeight: 600, margin: 0, fontSize: '0.9rem' }}>
                                        หมดเวลาชำระเงิน กรุณาจองใหม่
                                    </p>
                                )}
                            </div>

                            {/* QR Code */}
                            <div style={{ padding: 24, background: 'white', borderRadius: 16, border: '2px solid #e2e8f0', display: 'inline-block', marginBottom: 20 }}>
                                <div style={{ width: 200, height: 200, background: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 8 }}>
                                    <div style={{ fontSize: '0.8rem', color: '#94a3b8', textAlign: 'center' }}>
                                        <div style={{ width: 80, height: 80, margin: '0 auto 8px', background: '#e2e8f0', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="1.5"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="3" height="3" /><rect x="18" y="18" width="3" height="3" /></svg>
                                        </div>
                                        <p>PromptPay QR</p>
                                        <p style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--primary)' }}>{booking.total?.toLocaleString()} ฿</p>
                                    </div>
                                </div>
                            </div>

                            {/* Booking Details */}
                            <div style={{ textAlign: 'left', marginBottom: 20, padding: 16, borderRadius: 14, background: '#f8fafc', border: '1px solid #e2e8f0' }}>
                                {[
                                    { label: "ผู้จอง", value: booking.userName + (booking.isGuest ? " (Guest)" : "") },
                                    { label: "โซน", value: booking.zoneName },
                                    { label: "วันที่", value: booking.date },
                                    { label: "เวลา", value: booking.time },
                                    { label: "จำนวน", value: `${booking.adults + booking.children + booking.toddlers} คน` },
                                    { label: "ที่นั่ง", value: booking.seats?.join(", ") || "-" },
                                ].map(({ label, value }) => (
                                    <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: '0.85rem' }}>
                                        <span style={{ color: 'var(--text-secondary)' }}>{label}</span>
                                        <span style={{ fontWeight: 500 }}>{value}</span>
                                    </div>
                                ))}
                            </div>

                            <button onClick={handleConfirmPayment} className="btn-primary" style={{ width: '100%' }} disabled={countdown <= 0}>
                                {countdown > 0 ? "ยืนยันการชำระเงิน" : "หมดเวลา"}
                            </button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
