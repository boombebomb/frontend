"use client";
import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
    const { user, isLoggedIn, updateProfile, logout, loading } = useAuth();
    const router = useRouter();
    const [editing, setEditing] = useState(false);
    const [form, setForm] = useState({ name: "", email: "", phone: "" });

    useEffect(() => {
        if (!loading && !isLoggedIn) router.push("/login");
        if (user) setForm({ name: user.name || "", email: user.email || "", phone: user.phone || "" });
    }, [user, isLoggedIn, loading]);

    if (loading || !user) return <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}>กำลังโหลด...</div>;

    const handleSave = () => { updateProfile(form); setEditing(false); };
    const roleLabel = { admin: "ผู้ดูแลระบบ", staff: "พนักงาน", member: "สมาชิก" };
    const roleBadge = { admin: "badge-admin", staff: "badge-staff", member: "badge-member" };

    return (
        <div style={{ minHeight: '100vh', padding: '64px 16px' }}>
            <div style={{ maxWidth: 560, margin: '0 auto' }}>
                <div className="glass-strong animate-bounce-in" style={{ padding: '40px 32px', borderRadius: 16, background: 'white' }}>
                    {/* Avatar & Role */}
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 32 }}>
                        <div style={{
                            width: 96, height: 96, borderRadius: '50%',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: '2.5rem', fontWeight: 700, color: 'white', marginBottom: 16,
                            background: 'var(--gradient-main)',
                            boxShadow: 'var(--shadow-blue)'
                        }}>
                            {user.name?.charAt(0) || "U"}
                        </div>
                        <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 8 }}>{user.name}</h1>
                        <span className={`badge ${roleBadge[user.role] || 'badge-member'}`}>
                            {roleLabel[user.role] || "สมาชิก"}
                        </span>
                    </div>

                    {/* Profile Info */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                        {[
                            { label: 'ชื่อ', field: 'name', type: 'text' },
                            { label: 'Email', field: 'email', type: 'email' },
                            { label: 'เบอร์โทร', field: 'phone', type: 'tel' },
                        ].map((item) => (
                            <div key={item.field}>
                                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-secondary)', marginBottom: 8 }}>{item.label}</label>
                                {editing ? (
                                    <input type={item.type} className="input-field" value={form[item.field]} onChange={(e) => setForm({ ...form, [item.field]: e.target.value })} />
                                ) : (
                                    <p style={{ background: '#f8fafc', color: 'var(--text-primary)', padding: '12px 16px', borderRadius: 12, margin: 0, border: '1px solid #e2e8f0' }}>{user[item.field] || "-"}</p>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Action Buttons */}
                    <div style={{ display: 'flex', gap: 16, marginTop: 32 }}>
                        {editing ? (
                            <>
                                <button onClick={handleSave} className="btn-primary" style={{ flex: 1 }}>บันทึก</button>
                                <button onClick={() => { setEditing(false); setForm({ name: user.name, email: user.email, phone: user.phone }); }} className="btn-secondary" style={{ flex: 1 }}>ยกเลิก</button>
                            </>
                        ) : (
                            <>
                                <button onClick={() => setEditing(true)} className="btn-primary" style={{ flex: 1 }}>แก้ไขโปรไฟล์</button>
                                <button onClick={() => { logout(); router.push("/"); }} className="btn-danger" style={{ flex: 1 }}>ออกจากระบบ</button>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
