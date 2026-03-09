"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function ForgotPasswordPage() {
    const [step, setStep] = useState(1); // 1: enter email, 2: reset link sent, 3: new password
    const [email, setEmail] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [linkCountdown, setLinkCountdown] = useState(0);

    // Link expiry countdown (15 minutes)
    useEffect(() => {
        if (linkCountdown <= 0) return;
        const timer = setInterval(() => setLinkCountdown(c => c - 1), 1000);
        return () => clearInterval(timer);
    }, [linkCountdown]);

    const formatTime = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

    const validatePassword = (pwd) => {
        if (pwd.length < 8) return "รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร";
        if (!/[A-Z]/.test(pwd)) return "รหัสผ่านต้องมีตัวพิมพ์ใหญ่อย่างน้อย 1 ตัว";
        if (!/[a-z]/.test(pwd)) return "รหัสผ่านต้องมีตัวพิมพ์เล็กอย่างน้อย 1 ตัว";
        if (!/[0-9]/.test(pwd)) return "รหัสผ่านต้องมีตัวเลขอย่างน้อย 1 ตัว";
        return null;
    };

    const handleSendLink = (e) => {
        e.preventDefault();
        if (!email) { setError("กรุณากรอก Email"); return; }
        setStep(2);
        setLinkCountdown(900); // 15 minutes
        setError("");
    };

    const handleOpenReset = () => {
        if (linkCountdown <= 0) { setError("ลิงก์หมดอายุ กรุณาส่งใหม่"); return; }
        setStep(3);
        setError("");
    };

    const handleResetPassword = (e) => {
        e.preventDefault();
        if (linkCountdown <= 0) { setError("ลิงก์หมดอายุ กรุณาส่งใหม่"); return; }
        const pwdError = validatePassword(newPassword);
        if (pwdError) { setError(pwdError); return; }
        if (newPassword !== confirmPassword) { setError("รหัสผ่านไม่ตรงกัน"); return; }
        setSuccess("เปลี่ยนรหัสผ่านสำเร็จ!");
        setError("");
        setTimeout(() => { setStep(1); setSuccess(""); }, 3000);
    };

    return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '64px 16px' }}>
            <div style={{ width: '100%', maxWidth: 420 }}>
                <div className="glass-strong animate-bounce-in" style={{ padding: '40px 32px', borderRadius: 16, background: 'white' }}>
                    <div style={{ textAlign: 'center', marginBottom: 32 }}>
                        <div style={{ width: 64, height: 64, borderRadius: '50%', margin: '0 auto 16px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--gradient-light)', color: 'var(--primary)' }}><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0110 0v4" /></svg></div>
                        <h1 className="gradient-text" style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: 8 }}>ลืมรหัสผ่าน</h1>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                            {step === 1 && "กรอก Email เพื่อรับลิงก์รีเซ็ตรหัสผ่าน"}
                            {step === 2 && "ส่งลิงก์รีเซ็ตไปยัง Email แล้ว"}
                            {step === 3 && "ตั้งรหัสผ่านใหม่"}
                        </p>
                    </div>

                    {success && (
                        <div style={{ marginBottom: 20, padding: '12px 16px', borderRadius: 12, background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.2)', textAlign: 'center' }}>
                            <p style={{ color: '#16a34a', fontSize: '0.9rem', fontWeight: 600, margin: 0 }}>{success}</p>
                        </div>
                    )}

                    {step === 1 && (
                        <form onSubmit={handleSendLink} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-secondary)', marginBottom: 8 }}>Email</label>
                                <input type="email" className="input-field" placeholder="your@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />
                            </div>
                            {error && <p style={{ color: '#ef4444', fontSize: '0.85rem', textAlign: 'center' }}>{error}</p>}
                            <button type="submit" className="btn-primary" style={{ width: '100%' }}>ส่งลิงก์รีเซ็ต</button>
                        </form>
                    )}

                    {step === 2 && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                            <div style={{ textAlign: 'center', padding: '20px', borderRadius: 16, background: 'rgba(37,99,235,0.05)', border: '1px solid rgba(37,99,235,0.1)' }}>
                                <div style={{ width: 48, height: 48, margin: '0 auto 8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#2196F3" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M22 7l-8.97 5.7a1.94 1.94 0 01-2.06 0L2 7" /></svg></div>
                                <p style={{ color: 'var(--text-primary)', fontSize: '0.9rem', fontWeight: 500 }}>ส่งลิงก์ไปที่</p>
                                <p style={{ color: 'var(--primary)', fontSize: '0.9rem', fontWeight: 600 }}>{email}</p>
                                <p style={{ color: linkCountdown <= 60 ? '#ef4444' : 'var(--text-secondary)', fontSize: '0.8rem', marginTop: 12 }}>
                                    ลิงก์หมดอายุใน {formatTime(linkCountdown)}
                                </p>
                            </div>
                            {error && <p style={{ color: '#ef4444', fontSize: '0.85rem', textAlign: 'center' }}>{error}</p>}
                            <button onClick={handleOpenReset} className="btn-primary" style={{ width: '100%' }} disabled={linkCountdown <= 0}>
                                เปิดลิงก์รีเซ็ต (จำลอง)
                            </button>
                            <button onClick={() => { setStep(1); setError(""); }} className="btn-secondary" style={{ width: '100%' }}>ส่งลิงก์ใหม่</button>
                        </div>
                    )}

                    {step === 3 && (
                        <form onSubmit={handleResetPassword} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                            <div style={{ textAlign: 'center', padding: '8px 16px', borderRadius: 12, background: linkCountdown <= 60 ? 'rgba(239,68,68,0.08)' : 'rgba(37,99,235,0.08)' }}>
                                <p style={{ fontSize: '0.75rem', color: linkCountdown <= 60 ? '#ef4444' : 'var(--text-secondary)', margin: 0 }}>
                                    ลิงก์หมดอายุใน {formatTime(linkCountdown)}
                                </p>
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-secondary)', marginBottom: 8 }}>รหัสผ่านใหม่</label>
                                <input type="password" className="input-field" placeholder="••••••••" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
                                <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: 6 }}>ต้องมีอย่างน้อย 8 ตัว (ตัวพิมพ์ใหญ่ + ตัวพิมพ์เล็ก + ตัวเลข)</p>
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-secondary)', marginBottom: 8 }}>ยืนยันรหัสผ่านใหม่</label>
                                <input type="password" className="input-field" placeholder="••••••••" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
                            </div>
                            {error && <p style={{ color: '#ef4444', fontSize: '0.85rem', textAlign: 'center' }}>{error}</p>}
                            <button type="submit" className="btn-primary" style={{ width: '100%' }} disabled={linkCountdown <= 0}>บันทึกรหัสผ่านใหม่</button>
                            <button type="button" onClick={() => { setStep(2); setError(""); }} className="btn-secondary" style={{ width: '100%' }}>ย้อนกลับ</button>
                        </form>
                    )}

                    <div style={{ marginTop: 32, textAlign: 'center' }}>
                        <Link href="/login" style={{ color: 'var(--primary)', textDecoration: 'none', fontSize: '0.85rem', fontWeight: 600 }}>
                            กลับไปหน้าเข้าสู่ระบบ
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
