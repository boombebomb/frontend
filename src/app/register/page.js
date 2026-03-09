"use client";
import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
    const { login } = useAuth();
    const router = useRouter();
    const [step, setStep] = useState(1); // 1: form, 2: OTP
    const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", confirmPassword: "" });
    const [otp, setOtp] = useState("");
    const [error, setError] = useState("");
    const [otpCountdown, setOtpCountdown] = useState(0);

    // OTP expiry countdown
    useEffect(() => {
        if (otpCountdown <= 0) return;
        const timer = setInterval(() => setOtpCountdown(c => c - 1), 1000);
        return () => clearInterval(timer);
    }, [otpCountdown]);

    const handleChange = (field) => (e) => setForm({ ...form, [field]: e.target.value });

    const validatePassword = (pwd) => {
        if (pwd.length < 8) return "รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร";
        if (!/[A-Z]/.test(pwd)) return "รหัสผ่านต้องมีตัวพิมพ์ใหญ่อย่างน้อย 1 ตัว";
        if (!/[a-z]/.test(pwd)) return "รหัสผ่านต้องมีตัวพิมพ์เล็กอย่างน้อย 1 ตัว";
        if (!/[0-9]/.test(pwd)) return "รหัสผ่านต้องมีตัวเลขอย่างน้อย 1 ตัว";
        return null;
    };

    const formatTime = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

    const handleSubmitForm = (e) => {
        e.preventDefault();
        if (!form.name || !form.email || !form.phone || !form.password) { setError("กรุณากรอกข้อมูลให้ครบ"); return; }
        if (form.password !== form.confirmPassword) { setError("Password ไม่ตรงกัน"); return; }
        const pwdError = validatePassword(form.password);
        if (pwdError) { setError(pwdError); return; }
        // Move to OTP step
        setStep(2);
        setOtpCountdown(300); // 5 minutes
        setError("");
    };

    const handleVerifyOTP = (e) => {
        e.preventDefault();
        if (otpCountdown <= 0) { setError("OTP หมดอายุ กรุณาส่งใหม่"); return; }
        if (otp === "0000") {
            login({ id: Date.now(), name: form.name, email: form.email, phone: form.phone, role: "member" });
            router.push("/");
        } else {
            setError("OTP ไม่ถูกต้อง (ทดสอบ: 0000)");
        }
    };

    const handleResendOTP = () => {
        setOtpCountdown(300);
        setOtp("");
        setError("");
    };

    return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '64px 16px' }}>
            <div style={{ width: '100%', maxWidth: 420 }}>
                <div className="glass-strong animate-bounce-in" style={{ padding: '40px 32px', borderRadius: 16, background: 'white' }}>
                    <div style={{ textAlign: 'center', marginBottom: 32 }}>
                        <h1 className="gradient-text" style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: 8 }}>สมัครสมาชิก</h1>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                            {step === 1 ? "เริ่มต้นความสนุกกับ PAYAP PARK" : "ยืนยันตัวตนด้วย OTP"}
                        </p>
                        {/* Step indicator */}
                        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 16 }}>
                            <div style={{ width: 32, height: 4, borderRadius: 2, background: 'var(--primary)' }}></div>
                            <div style={{ width: 32, height: 4, borderRadius: 2, background: step >= 2 ? 'var(--primary)' : '#e2e8f0' }}></div>
                        </div>
                    </div>

                    {step === 1 ? (
                        <form onSubmit={handleSubmitForm} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                            {[
                                { label: 'ชื่อ-นามสกุล', type: 'text', field: 'name', placeholder: 'สมชาย ใจดี' },
                                { label: 'Email', type: 'email', field: 'email', placeholder: 'your@email.com' },
                                { label: 'เบอร์โทร', type: 'tel', field: 'phone', placeholder: '08X-XXX-XXXX' },
                                { label: 'Password', type: 'password', field: 'password', placeholder: '••••••••' },
                                { label: 'ยืนยัน Password', type: 'password', field: 'confirmPassword', placeholder: '••••••••' },
                            ].map((item) => (
                                <div key={item.field}>
                                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-secondary)', marginBottom: 8 }}>{item.label}</label>
                                    <input type={item.type} className="input-field" placeholder={item.placeholder} value={form[item.field]} onChange={handleChange(item.field)} />
                                </div>
                            ))}
                            <div style={{ padding: '8px 12px', borderRadius: 10, background: '#f8fafc', border: '1px solid #e2e8f0' }}>
                                <p style={{ fontSize: '0.7rem', color: '#64748b', margin: 0 }}>
                                    รหัสผ่านต้องมีอย่างน้อย 8 ตัว ประกอบด้วยตัวพิมพ์ใหญ่ ตัวพิมพ์เล็ก และตัวเลข
                                </p>
                            </div>
                            {error && <p style={{ color: '#ef4444', fontSize: '0.85rem', textAlign: 'center' }}>{error}</p>}
                            <button type="submit" className="btn-primary" style={{ width: '100%' }}>ถัดไป — ยืนยัน OTP</button>
                        </form>
                    ) : (
                        <form onSubmit={handleVerifyOTP} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                            <div style={{ textAlign: 'center', marginBottom: 8 }}>
                                <div style={{ width: 64, height: 64, borderRadius: '50%', margin: '0 auto 12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.8rem', background: 'var(--gradient-light)', color: 'var(--primary)' }}>#</div>
                                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>ส่ง OTP ไปที่ <span style={{ color: 'var(--primary)', fontWeight: 500 }}>{form.email}</span></p>
                            </div>

                            {/* OTP Timer */}
                            <div style={{ textAlign: 'center', padding: '8px 16px', borderRadius: 12, background: otpCountdown <= 60 ? 'rgba(239,68,68,0.08)' : 'rgba(37,99,235,0.08)' }}>
                                <p style={{ fontSize: '0.75rem', color: otpCountdown <= 60 ? '#ef4444' : 'var(--text-secondary)', margin: 0 }}>
                                    {otpCountdown > 0 ? `OTP หมดอายุใน ${formatTime(otpCountdown)}` : 'OTP หมดอายุแล้ว'}
                                </p>
                            </div>

                            <div>
                                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-secondary)', marginBottom: 8 }}>รหัส OTP</label>
                                <input type="text" className="input-field" style={{ textAlign: 'center', fontSize: '1.5rem', letterSpacing: '0.3em' }} placeholder="0 0 0 0" maxLength={4} value={otp} onChange={(e) => setOtp(e.target.value)} />
                            </div>
                            {error && <p style={{ color: '#ef4444', fontSize: '0.85rem', textAlign: 'center' }}>{error}</p>}
                            <button type="submit" className="btn-primary" style={{ width: '100%' }} disabled={otpCountdown <= 0}>ยืนยันและสมัครสมาชิก</button>

                            <div style={{ display: 'flex', gap: 12 }}>
                                <button type="button" onClick={handleResendOTP} className="btn-secondary" style={{ flex: 1 }}>ส่ง OTP ใหม่</button>
                                <button type="button" onClick={() => { setStep(1); setError(""); }} className="btn-secondary" style={{ flex: 1 }}>แก้ไขข้อมูล</button>
                            </div>

                            <div style={{ padding: 12, borderRadius: 12, background: '#f8fafc', border: '1px solid #e2e8f0', textAlign: 'center' }}>
                                <p style={{ fontSize: '0.7rem', color: '#94a3b8', margin: 0 }}>ทดสอบ OTP: 0000</p>
                            </div>
                        </form>
                    )}

                    <div style={{ marginTop: 32, textAlign: 'center' }}>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                            มีบัญชีแล้ว?{" "}
                            <Link href="/login" style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: 600 }}>เข้าสู่ระบบ</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
