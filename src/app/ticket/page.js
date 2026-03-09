"use client";
import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function TicketContent() {
    const searchParams = useSearchParams();
    const code = searchParams.get("code");
    const [ticket, setTicket] = useState(null);
    const [showEmailModal, setShowEmailModal] = useState(false);
    const [emailSent, setEmailSent] = useState(false);

    useEffect(() => {
        if (code) {
            const stored = localStorage.getItem(`payappark_ticket_${code}`);
            if (stored) setTicket(JSON.parse(stored));
        }
    }, [code]);

    const handleSendEmail = () => {
        setEmailSent(false);
        setTimeout(() => { setEmailSent(true); }, 1500);
    };

    if (!ticket) return <div style={{ minHeight: '100vh', paddingTop: 80, textAlign: 'center', color: 'var(--text-secondary)' }}>ไม่พบตั๋ว</div>;

    return (
        <div style={{ minHeight: '100vh', paddingTop: 80 }}>
            <div style={{ maxWidth: 600, margin: '0 auto', padding: '32px 16px' }}>
                <div className="animate-bounce-in" style={{ borderRadius: 16, overflow: 'hidden', boxShadow: '0 4px 24px rgba(33,150,243,0.10), 0 1.5px 6px rgba(0,0,0,0.04)' }}>
                    {/* Top Header */}
                    <div style={{ background: 'linear-gradient(135deg, #2196F3 0%, #42A5F5 100%)', padding: '28px 24px 20px', textAlign: 'center' }}>
                        <div style={{ width: 56, height: 56, borderRadius: 14, background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px', backdropFilter: 'blur(8px)' }}>
                            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2" /><line x1="2" y1="10" x2="22" y2="10" /></svg>
                        </div>
                        <span style={{ display: 'inline-block', padding: '4px 14px', borderRadius: 20, fontSize: '0.75rem', fontWeight: 700, background: 'rgba(255,255,255,0.2)', color: 'white', letterSpacing: '0.03em' }}>ชำระเงินแล้ว</span>
                        <h1 style={{ fontSize: '1.4rem', fontWeight: 700, color: 'white', marginTop: 8, marginBottom: 0 }}>ตั๋วของคุณ</h1>
                    </div>

                    {/* QR Code Section */}
                    <div style={{ background: 'white', padding: '24px 28px 20px', textAlign: 'center' }}>
                        <div style={{ display: 'inline-block', padding: 16, background: '#f8fafc', borderRadius: 14, border: '1.5px solid #e8eef4' }}>
                            <div style={{ width: 140, height: 140, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <div style={{ textAlign: 'center' }}>
                                    <div style={{ width: 72, height: 72, margin: '0 auto 8px', background: '#e8eef4', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="1.5"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="3" height="3" /><rect x="18" y="18" width="3" height="3" /></svg>
                                    </div>
                                    <p style={{ fontSize: '0.7rem', color: '#94a3b8', fontFamily: 'monospace', fontWeight: 600, margin: 0 }}>{ticket.ticketCode}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Dashed Tear Line */}
                    <div style={{ position: 'relative', height: 20, background: 'white' }}>
                        <div style={{ position: 'absolute', left: -10, top: '50%', transform: 'translateY(-50%)', width: 20, height: 20, borderRadius: '50%', background: '#ffffff', boxShadow: 'inset -2px 0 4px rgba(0,0,0,0.05)' }}></div>
                        <div style={{ position: 'absolute', right: -10, top: '50%', transform: 'translateY(-50%)', width: 20, height: 20, borderRadius: '50%', background: '#ffffff', boxShadow: 'inset 2px 0 4px rgba(0,0,0,0.05)' }}></div>
                        <div style={{ borderTop: '2px dashed #e2e8f0', position: 'absolute', left: 16, right: 16, top: '50%' }}></div>
                    </div>

                    {/* Ticket Details */}
                    <div style={{ background: 'white', padding: '16px 28px 28px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                            {[
                                { label: "รหัสตั๋ว", value: ticket.ticketCode, mono: true },
                                { label: "ผู้จอง", value: ticket.userName + (ticket.isGuest ? " (Guest)" : "") },
                                { label: "Email", value: ticket.userEmail },
                                { label: "โซน", value: ticket.zoneName, highlight: true },
                                { label: "วันที่", value: ticket.date },
                                { label: "เวลา", value: ticket.time },
                                { label: "ที่นั่ง", value: ticket.seats?.join(", ") || "-" },
                                { label: "จำนวน", value: `${(ticket.adults || 0) + (ticket.children || 0) + (ticket.toddlers || 0)} คน` },
                                { label: "ราคารวม", value: `${ticket.total?.toLocaleString()} ฿`, highlight: true },
                            ].map(({ label, value, mono, highlight }, idx) => (
                                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: idx < 8 ? '1px solid #f1f5f9' : 'none', fontSize: '0.85rem' }}>
                                    <span style={{ color: '#94a3b8', fontWeight: 500 }}>{label}</span>
                                    <span style={{ fontWeight: highlight ? 700 : 500, color: highlight ? '#1E88E5' : 'var(--text-primary)', fontFamily: mono ? 'monospace' : 'inherit', fontSize: mono ? '0.8rem' : '0.85rem' }}>{value}</span>
                                </div>
                            ))}
                        </div>

                        <button onClick={() => setShowEmailModal(true)} className="btn-primary" style={{ width: '100%', marginTop: 20 }}>
                            ส่ง QR + ใบเสร็จทาง Email
                        </button>

                        <div style={{ marginTop: 14, padding: '10px 14px', borderRadius: 10, background: '#FFF8E1', border: '1px solid #FFF0C2' }}>
                            <p style={{ fontSize: '0.73rem', color: '#E65100', margin: 0, lineHeight: 1.6 }}>กรุณาแสดง QR Code นี้ที่จุดเข้าชม ตั๋วใช้ได้ครั้งเดียวเฉพาะวันที่ระบุ</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Email Modal */}
            {showEmailModal && (
                <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.3)', backdropFilter: 'blur(4px)' }}>
                    <div className="glass-strong animate-bounce-in" style={{ width: '90%', maxWidth: 380, padding: '32px 28px', borderRadius: 16, background: 'white', textAlign: 'center' }}>
                        {emailSent ? (
                            <>
                                <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(34,197,94,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg>
                                </div>
                                <h3 style={{ color: '#16a34a', fontWeight: 700, fontSize: '1.1rem' }}>ส่ง Email สำเร็จ!</h3>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: 8 }}>QR Code + ใบเสร็จถูกส่งไปที่</p>
                                <p style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '0.9rem' }}>{ticket.userEmail}</p>
                                <button onClick={() => { setShowEmailModal(false); setEmailSent(false); }} className="btn-primary" style={{ width: '100%', marginTop: 20 }}>ปิด</button>
                            </>
                        ) : (
                            <>
                                <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(37,99,235,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#2196F3" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M22 7l-8.97 5.7a1.94 1.94 0 01-2.06 0L2 7" /></svg>
                                </div>
                                <h3 style={{ color: 'var(--text-primary)', fontWeight: 700, fontSize: '1.1rem' }}>ส่ง Email</h3>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: 8 }}>ส่ง QR Code และใบเสร็จไปที่</p>
                                <p style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '0.9rem', marginBottom: 4 }}>{ticket.userEmail}</p>

                                <div style={{ marginTop: 16, padding: '12px 16px', borderRadius: 12, background: '#f8fafc', textAlign: 'left', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                                    <p style={{ margin: '4px 0' }}>- QR Code ตั๋ว</p>
                                    <p style={{ margin: '4px 0' }}>- ใบเสร็จการจอง</p>
                                    <p style={{ margin: '4px 0' }}>- รายละเอียดการจอง</p>
                                </div>

                                <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
                                    <button onClick={() => { setShowEmailModal(false); setEmailSent(false); }} className="btn-secondary" style={{ flex: 1 }}>ยกเลิก</button>
                                    <button onClick={handleSendEmail} className="btn-primary" style={{ flex: 1 }}>ส่ง Email</button>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}

export default function TicketPage() {
    return (
        <Suspense fallback={<div style={{ minHeight: '100vh', paddingTop: 80, textAlign: 'center', color: 'var(--text-secondary)' }}>กำลังโหลด...</div>}>
            <TicketContent />
        </Suspense>
    );
}
