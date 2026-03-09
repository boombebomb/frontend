"use client";
import { useState } from "react";

export default function ScannerPage() {
    const [code, setCode] = useState("");
    const [result, setResult] = useState(null);

    const handleScan = () => {
        if (!code.trim()) return;
        const stored = localStorage.getItem(`payappark_ticket_${code.trim()}`);
        if (!stored) {
            setResult({ valid: false, message: "ไม่พบตั๋วนี้ในระบบ", status: "not-found" });
            return;
        }
        const ticket = JSON.parse(stored);

        if (ticket.usedAt) {
            setResult({
                valid: false,
                message: "ตั๋วนี้ถูกใช้งานแล้ว",
                status: "used",
                detail: `ใช้งานเมื่อ: ${new Date(ticket.usedAt).toLocaleString("th-TH")}`,
                ticket,
            });
            return;
        }

        const today = new Date().toISOString().split("T")[0];
        if (ticket.date && ticket.date !== today) {
            const ticketDate = new Date(ticket.date);
            const now = new Date();
            if (ticketDate < now) {
                setResult({
                    valid: false,
                    message: "ตั๋วนี้หมดอายุแล้ว",
                    status: "expired",
                    detail: `ตั๋วสำหรับวันที่: ${ticket.date}`,
                    ticket,
                });
                return;
            } else {
                setResult({
                    valid: false,
                    message: "ตั๋วนี้ยังไม่ถึงวันใช้งาน",
                    status: "future",
                    detail: `ตั๋วสำหรับวันที่: ${ticket.date}`,
                    ticket,
                });
                return;
            }
        }

        ticket.usedAt = new Date().toISOString();
        localStorage.setItem(`payappark_ticket_${code.trim()}`, JSON.stringify(ticket));

        setResult({
            valid: true,
            message: "ตั๋วถูกต้อง",
            status: "valid",
            ticket,
        });
    };

    const handleReset = () => {
        setCode("");
        setResult(null);
    };

    const statusIcon = (status) => {
        const icons = {
            valid: <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round"><path d="M20 6L9 17l-5-5" /></svg>,
            used: <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0110 0v4" /></svg>,
            expired: <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>,
            future: <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>,
            "not-found": <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>,
        };
        return icons[status] || icons["not-found"];
    };

    return (
        <div>
            <h1 className="gradient-text" style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: 8 }}>สแกนตั๋ว</h1>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 32, fontSize: '0.9rem' }}>ตรวจสอบ QR Code / รหัสตั๋ว</p>

            <div className="glass-strong" style={{ padding: '28px 24px', borderRadius: 14, marginBottom: 24, background: 'white' }}>
                <div style={{ display: 'flex', gap: 12 }}>
                    <input
                        type="text"
                        className="input-field"
                        placeholder="กรอกรหัสตั๋ว เช่น PP-1234567890"
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleScan()}
                        style={{ flex: 1 }}
                    />
                    <button onClick={handleScan} className="btn-primary" style={{ flexShrink: 0 }}>ตรวจสอบ</button>
                </div>

                <div style={{ marginTop: 16, padding: 24, borderRadius: 16, background: '#f8fafc', border: '2px dashed #e2e8f0', textAlign: 'center' }}>
                    <div style={{ width: 48, height: 48, margin: '0 auto 8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="1.5"><path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" /><circle cx="12" cy="13" r="4" /></svg>
                    </div>
                    <p style={{ fontSize: '0.85rem', color: '#94a3b8' }}>สแกน QR Code ผ่านกล้อง</p>
                    <p style={{ fontSize: '0.75rem', color: '#cbd5e1' }}>(ต้องใช้ backend API)</p>
                </div>
            </div>

            {result && (
                <div className="glass-strong animate-bounce-in" style={{ padding: '28px 24px', borderRadius: 14, background: 'white' }}>
                    <div style={{ textAlign: 'center', marginBottom: 20 }}>
                        <div style={{
                            width: 80, height: 80, borderRadius: '50%', margin: '0 auto 12px',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            background: result.valid ? 'rgba(34,197,94,0.1)' : 'rgba(239,68,68,0.1)',
                        }}>
                            {statusIcon(result.status)}
                        </div>
                        <h2 style={{
                            fontSize: '1.2rem', fontWeight: 700,
                            color: result.valid ? '#16a34a' : '#ef4444',
                        }}>
                            {result.message}
                        </h2>
                        {result.detail && (
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: 4 }}>{result.detail}</p>
                        )}
                    </div>

                    {result.ticket && (
                        <div style={{ padding: 16, borderRadius: 14, background: '#f8fafc', border: '1px solid #e2e8f0' }}>
                            <h3 style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: 12, color: 'var(--text-primary)' }}>ข้อมูลตั๋ว</h3>
                            {[
                                { label: "รหัสตั๋ว", value: result.ticket.ticketCode },
                                { label: "ผู้จอง", value: result.ticket.userName + (result.ticket.isGuest ? " (Guest)" : "") },
                                { label: "Email", value: result.ticket.userEmail },
                                { label: "โซน", value: result.ticket.zoneName },
                                { label: "วันที่", value: result.ticket.date },
                                { label: "เวลา", value: result.ticket.time },
                                { label: "ที่นั่ง", value: result.ticket.seats?.join(", ") || "-" },
                                { label: "จำนวน", value: `${(result.ticket.adults || 0) + (result.ticket.children || 0) + (result.ticket.toddlers || 0)} คน` },
                                { label: "ราคารวม", value: `${result.ticket.total?.toLocaleString()} ฿` },
                            ].map(({ label, value }) => (
                                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid #f1f5f9', fontSize: '0.85rem' }}>
                                    <span style={{ color: 'var(--text-secondary)' }}>{label}</span>
                                    <span style={{ fontWeight: 500 }}>{value}</span>
                                </div>
                            ))}
                            {result.valid && (
                                <div style={{ marginTop: 12, padding: '8px 12px', borderRadius: 8, background: 'rgba(34,197,94,0.08)', textAlign: 'center' }}>
                                    <p style={{ fontSize: '0.75rem', color: '#16a34a', margin: 0 }}>ใช้งานเมื่อ: {new Date(result.ticket.usedAt).toLocaleString("th-TH")}</p>
                                </div>
                            )}
                        </div>
                    )}

                    <button onClick={handleReset} className="btn-secondary" style={{ width: '100%', marginTop: 16 }}>สแกนตั๋วอื่น</button>
                </div>
            )}
        </div>
    );
}
