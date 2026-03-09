"use client";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
    const { login } = useAuth();
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = (e) => {
        e.preventDefault();
        if (!email || !password) { setError("กรุณากรอก Email และ Password"); return; }
        setLoading(true);
        setError("");

        setTimeout(() => {
            let role = "member";
            let name = email.split("@")[0];

            if (email === "admin@payappark.com" && password === "admin") {
                role = "admin"; name = "Admin User";
            } else if (email === "staff@payappark.com" && password === "staff") {
                role = "staff"; name = "Staff Member";
            } else if (password === "1234") {
                role = "member";
            } else {
                setError("Email หรือ Password ไม่ถูกต้อง");
                setLoading(false);
                return;
            }

            login({ id: Date.now(), name, email, role, phone: "0800000000" });
            router.push("/");
        }, 500);
    };

    return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '64px 16px' }}>
            <div style={{ width: '100%', maxWidth: 420 }}>
                <div className="glass-strong animate-bounce-in" style={{ padding: '40px 32px', borderRadius: 16, background: 'white' }}>
                    <div style={{ textAlign: 'center', marginBottom: 32 }}>
                        <h1 className="gradient-text" style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: 8 }}>เข้าสู่ระบบ</h1>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>ยินดีต้อนรับสู่ PAYAP PARK!</p>
                    </div>

                    <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-secondary)', marginBottom: 8 }}>Email</label>
                            <input type="email" className="input-field" placeholder="your@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />
                        </div>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-secondary)', marginBottom: 8 }}>Password</label>
                            <input type="password" className="input-field" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} />
                        </div>
                        {error && <p style={{ color: '#ef4444', fontSize: '0.85rem', textAlign: 'center' }}>{error}</p>}
                        <button type="submit" className="btn-primary" style={{ width: '100%' }} disabled={loading}>
                            {loading ? "กำลังเข้าสู่ระบบ..." : "เข้าสู่ระบบ"}
                        </button>
                        <div style={{ textAlign: 'center' }}>
                            <Link href="/forgot-password" style={{ color: 'var(--primary)', textDecoration: 'none', fontSize: '0.85rem', fontWeight: 500 }}>
                                ลืมรหัสผ่าน?
                            </Link>
                        </div>
                    </form>

                    <div style={{ marginTop: 32, textAlign: 'center' }}>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                            ยังไม่มีบัญชี?{" "}
                            <Link href="/register" style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: 600 }}>สมัครสมาชิก</Link>
                        </p>
                    </div>

                    <div style={{ marginTop: 24, padding: 16, borderRadius: 14, background: '#f8fafc', border: '1px solid #e2e8f0' }}>
                        <p style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: 600, marginBottom: 8 }}>ทดสอบเข้าสู่ระบบ:</p>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: '0.7rem', color: '#94a3b8' }}>
                            <p>Admin: admin@payappark.com / admin</p>
                            <p>Staff: staff@payappark.com / staff</p>
                            <p>Member: any@email.com / 1234</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
