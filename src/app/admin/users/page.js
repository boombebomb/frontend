"use client";
import { useState } from "react";
import { mockUsers } from "@/data/zones";

export default function AdminUsersPage() {
    const [users, setUsers] = useState(mockUsers);
    const [showModal, setShowModal] = useState(false);
    const [editId, setEditId] = useState(null);
    const [form, setForm] = useState({ name: "", email: "", phone: "", role: "member" });

    const handleChange = (field) => (e) => setForm({ ...form, [field]: e.target.value });

    const handleAdd = () => {
        setEditId(null);
        setForm({ name: "", email: "", phone: "", role: "member" });
        setShowModal(true);
    };

    const handleEdit = (user) => {
        setEditId(user.id);
        setForm({ name: user.name, email: user.email, phone: user.phone || "", role: user.role });
        setShowModal(true);
    };

    const handleSave = () => {
        if (!form.name || !form.email) return;
        if (editId) {
            setUsers(users.map(u => u.id === editId ? { ...u, ...form } : u));
        } else {
            setUsers([...users, { id: Date.now(), ...form, status: "active" }]);
        }
        setShowModal(false);
    };

    const handleDelete = (id) => {
        if (confirm("ยืนยันลบผู้ใช้นี้?")) setUsers(users.filter(u => u.id !== id));
    };

    const handleToggleSuspend = (id) => {
        setUsers(users.map(u => {
            if (u.id === id) {
                const newStatus = u.status === "suspended" ? "active" : "suspended";
                return { ...u, status: newStatus };
            }
            return u;
        }));
    };

    const roleBadge = (role) => {
        const colors = { admin: '#ef4444', staff: '#f59e0b', member: '#3b82f6' };
        return (
            <span style={{ padding: '4px 10px', borderRadius: 8, fontSize: '0.7rem', fontWeight: 600, background: `${colors[role]}15`, color: colors[role] }}>
                {role.toUpperCase()}
            </span>
        );
    };

    const statusBadge = (status) => {
        const isActive = status !== "suspended";
        return (
            <span style={{ padding: '4px 10px', borderRadius: 8, fontSize: '0.7rem', fontWeight: 600, background: isActive ? 'rgba(34,197,94,0.1)' : 'rgba(239,68,68,0.1)', color: isActive ? '#16a34a' : '#ef4444' }}>
                {isActive ? "ใช้งาน" : "ระงับ"}
            </span>
        );
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                <div>
                    <h1 className="gradient-text" style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: 4 }}>จัดการผู้ใช้</h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>เพิ่ม แก้ไข ลบ และระงับสมาชิก</p>
                </div>
                <button onClick={handleAdd} className="btn-primary" style={{ flexShrink: 0 }}>+ เพิ่มผู้ใช้</button>
            </div>

            {/* Users Table */}
            <div className="glass-strong" style={{ borderRadius: 14, overflow: 'hidden', background: 'white' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid #f1f5f9' }}>
                            {["ชื่อ", "Email", "เบอร์โทร", "บทบาท", "สถานะ", "จัดการ"].map(h => (
                                <th key={h} style={{ padding: '14px 16px', textAlign: 'left', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(u => (
                            <tr key={u.id} style={{ borderBottom: '1px solid #f8fafc', opacity: u.status === "suspended" ? 0.6 : 1 }}>
                                <td style={{ padding: '12px 16px', fontSize: '0.85rem', fontWeight: 500 }}>{u.name}</td>
                                <td style={{ padding: '12px 16px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{u.email}</td>
                                <td style={{ padding: '12px 16px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{u.phone || "-"}</td>
                                <td style={{ padding: '12px 16px' }}>{roleBadge(u.role)}</td>
                                <td style={{ padding: '12px 16px' }}>{statusBadge(u.status)}</td>
                                <td style={{ padding: '12px 16px' }}>
                                    <div style={{ display: 'flex', gap: 6 }}>
                                        <button onClick={() => handleEdit(u)} style={{ padding: '6px 10px', borderRadius: 8, fontSize: '0.75rem', background: 'rgba(37,99,235,0.08)', color: 'var(--primary)', border: 'none', cursor: 'pointer' }}>แก้ไข</button>
                                        <button onClick={() => handleToggleSuspend(u.id)} style={{ padding: '6px 10px', borderRadius: 8, fontSize: '0.75rem', background: u.status === "suspended" ? 'rgba(34,197,94,0.08)' : 'rgba(245,158,11,0.08)', color: u.status === "suspended" ? '#16a34a' : '#f59e0b', border: 'none', cursor: 'pointer' }}>
                                            {u.status === "suspended" ? "เปิดใช้" : "ระงับ"}
                                        </button>
                                        <button onClick={() => handleDelete(u.id)} style={{ padding: '6px 10px', borderRadius: 8, fontSize: '0.75rem', background: 'rgba(239,68,68,0.08)', color: '#ef4444', border: 'none', cursor: 'pointer' }}>ลบ</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Modal */}
            {showModal && (
                <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.3)', backdropFilter: 'blur(4px)' }}>
                    <div className="glass-strong animate-bounce-in" style={{ width: '90%', maxWidth: 420, padding: '32px 28px', borderRadius: 16, background: 'white' }}>
                        <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: 20, color: 'var(--text-primary)' }}>{editId ? "แก้ไขผู้ใช้" : "เพิ่มผู้ใช้"}</h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                            {[
                                { label: "ชื่อ", field: "name", type: "text" },
                                { label: "Email", field: "email", type: "email" },
                                { label: "เบอร์โทร", field: "phone", type: "tel" },
                            ].map(item => (
                                <div key={item.field}>
                                    <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: 4 }}>{item.label}</label>
                                    <input type={item.type} className="input-field" value={form[item.field]} onChange={handleChange(item.field)} />
                                </div>
                            ))}
                            <div>
                                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: 4 }}>บทบาท</label>
                                <select className="input-field" value={form.role} onChange={handleChange("role")}>
                                    <option value="member">Member</option>
                                    <option value="staff">Staff</option>
                                    <option value="admin">Admin</option>
                                </select>
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
                            <button onClick={() => setShowModal(false)} className="btn-secondary" style={{ flex: 1 }}>ยกเลิก</button>
                            <button onClick={handleSave} className="btn-primary" style={{ flex: 1 }}>บันทึก</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
