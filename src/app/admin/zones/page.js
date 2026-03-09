"use client";
import { useState } from "react";
import { zones as initialZones } from "@/data/zones";

export default function AdminZonesPage() {
    const [zonesList, setZonesList] = useState(initialZones);
    const [showModal, setShowModal] = useState(false);
    const [editId, setEditId] = useState(null);
    const [form, setForm] = useState({ name: "", nameEn: "", icon: "", model: "", price: 0, openTime: "09:00", closeTime: "18:00" });

    const handleChange = (field) => (e) => setForm({ ...form, [field]: e.target.value });

    const handleAdd = () => {
        setEditId(null);
        setForm({ name: "", nameEn: "", icon: "", model: "", price: 0, openTime: "09:00", closeTime: "18:00" });
        setShowModal(true);
    };

    const handleEdit = (zone) => {
        setEditId(zone.id);
        setForm({ name: zone.name, nameEn: zone.nameEn || "", icon: zone.icon, model: zone.model, price: zone.price, openTime: zone.openTime, closeTime: zone.closeTime });
        setShowModal(true);
    };

    const handleSave = () => {
        if (!form.name) return;
        if (editId) {
            setZonesList(zonesList.map(z => z.id === editId ? { ...z, ...form, price: Number(form.price) } : z));
        } else {
            setZonesList([...zonesList, { id: `map-${Date.now()}`, ...form, price: Number(form.price), status: "active", free: Number(form.price) === 0, rides: [], crowd: "low", capacity: 20, position: { top: "50%", left: "50%" }, color: "#3b82f6" }]);
        }
        setShowModal(false);
    };

    const handleDelete = (id) => {
        if (confirm("ยืนยันลบโซนนี้?")) setZonesList(zonesList.filter(z => z.id !== id));
    };

    const handleToggleZoneSuspend = (id) => {
        setZonesList(zonesList.map(z => z.id === id ? { ...z, status: z.status === "suspended" ? "active" : "suspended" } : z));
    };

    const handleToggleRideSuspend = (zoneId, rideId) => {
        setZonesList(zonesList.map(z => {
            if (z.id === zoneId) {
                return { ...z, rides: z.rides.map(r => r.id === rideId ? { ...r, status: r.status === "suspended" ? "active" : "suspended" } : r) };
            }
            return z;
        }));
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                <div>
                    <h1 className="gradient-text" style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: 4 }}>จัดการโซน</h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>เพิ่ม แก้ไข ลบ และระงับโซน/เครื่องเล่น</p>
                </div>
                <button onClick={handleAdd} className="btn-primary" style={{ flexShrink: 0 }}>+ เพิ่มโซน</button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {zonesList.map(zone => (
                    <div key={zone.id} className="glass-strong" style={{ padding: '20px 24px', borderRadius: 14, background: 'white', opacity: zone.status === "suspended" ? 0.6 : 1 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                {zone.icon && <img src={zone.icon} alt="" style={{ width: 40, height: 40, objectFit: 'contain' }} />}
                                <div>
                                    <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)', margin: 0 }}>{zone.name}</h3>
                                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>{zone.nameEn}</p>
                                </div>
                                {zone.status === "suspended" && (
                                    <span style={{ padding: '4px 10px', borderRadius: 8, fontSize: '0.7rem', fontWeight: 600, background: 'rgba(239,68,68,0.1)', color: '#ef4444' }}>ระงับ</span>
                                )}
                            </div>
                            <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                                <button onClick={() => handleEdit(zone)} style={{ padding: '6px 12px', borderRadius: 8, fontSize: '0.75rem', background: 'rgba(37,99,235,0.08)', color: 'var(--primary)', border: 'none', cursor: 'pointer' }}>แก้ไข</button>
                                <button onClick={() => handleToggleZoneSuspend(zone.id)} style={{ padding: '6px 12px', borderRadius: 8, fontSize: '0.75rem', background: zone.status === "suspended" ? 'rgba(34,197,94,0.08)' : 'rgba(245,158,11,0.08)', color: zone.status === "suspended" ? '#16a34a' : '#f59e0b', border: 'none', cursor: 'pointer' }}>
                                    {zone.status === "suspended" ? "เปิดใช้โซน" : "ระงับโซน"}
                                </button>
                                <button onClick={() => handleDelete(zone.id)} style={{ padding: '6px 12px', borderRadius: 8, fontSize: '0.75rem', background: 'rgba(239,68,68,0.08)', color: '#ef4444', border: 'none', cursor: 'pointer' }}>ลบ</button>
                            </div>
                        </div>

                        {/* Zone info */}
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 12 }}>
                            {[
                                { label: "ราคา", value: zone.free ? "ฟรี" : `${zone.price?.toLocaleString()} ฿` },
                                { label: "ความจุ", value: `${zone.capacity} คน` },
                                { label: "เวลาเล่น", value: zone.duration },
                                { label: "เปิด", value: `${zone.openTime} - ${zone.closeTime}` },
                            ].map(({ label, value }) => (
                                <div key={label} style={{ padding: '8px 12px', borderRadius: 10, background: '#f8fafc' }}>
                                    <p style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', margin: 0 }}>{label}</p>
                                    <p style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-primary)', margin: 0 }}>{value}</p>
                                </div>
                            ))}
                        </div>

                        {/* Rides */}
                        {zone.rides && zone.rides.length > 0 && (
                            <div style={{ padding: '12px 16px', borderRadius: 12, background: '#fafafa', border: '1px solid #f1f5f9' }}>
                                <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 8 }}>เครื่องเล่น</p>
                                {zone.rides.map(ride => (
                                    <div key={ride.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0', borderBottom: '1px solid #f1f5f9', opacity: ride.status === "suspended" ? 0.5 : 1 }}>
                                        <div>
                                            <span style={{ fontSize: '0.85rem', fontWeight: 500 }}>{ride.name}</span>
                                            <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginLeft: 8 }}>(ความจุ {ride.capacity} / {ride.duration})</span>
                                            {ride.status === "suspended" && (
                                                <span style={{ marginLeft: 8, padding: '2px 6px', borderRadius: 4, fontSize: '0.6rem', background: 'rgba(239,68,68,0.1)', color: '#ef4444' }}>ระงับ</span>
                                            )}
                                        </div>
                                        <button onClick={() => handleToggleRideSuspend(zone.id, ride.id)} style={{ padding: '4px 10px', borderRadius: 6, fontSize: '0.7rem', background: ride.status === "suspended" ? 'rgba(34,197,94,0.08)' : 'rgba(245,158,11,0.08)', color: ride.status === "suspended" ? '#16a34a' : '#f59e0b', border: 'none', cursor: 'pointer' }}>
                                            {ride.status === "suspended" ? "เปิดใช้" : "ระงับ"}
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* Modal */}
            {showModal && (
                <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.3)', backdropFilter: 'blur(4px)' }}>
                    <div className="glass-strong animate-bounce-in" style={{ width: '90%', maxWidth: 480, padding: '32px 28px', borderRadius: 16, background: 'white' }}>
                        <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: 20, color: 'var(--text-primary)' }}>{editId ? "แก้ไขโซน" : "เพิ่มโซน"}</h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                            {[
                                { label: "ชื่อโซน (ไทย)", field: "name", type: "text" },
                                { label: "ชื่อโซน (อังกฤษ)", field: "nameEn", type: "text" },
                                { label: "Icon Path", field: "icon", type: "text" },
                                { label: "3D Model Path", field: "model", type: "text" },
                                { label: "ราคา (บาท)", field: "price", type: "number" },
                            ].map(item => (
                                <div key={item.field}>
                                    <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: 4 }}>{item.label}</label>
                                    <input type={item.type} className="input-field" value={form[item.field]} onChange={handleChange(item.field)} />
                                </div>
                            ))}
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: 4 }}>เวลาเปิด</label>
                                    <input type="time" className="input-field" value={form.openTime} onChange={handleChange("openTime")} />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: 4 }}>เวลาปิด</label>
                                    <input type="time" className="input-field" value={form.closeTime} onChange={handleChange("closeTime")} />
                                </div>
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
