"use client";
import { useState } from "react";

export default function AdminSettingsPage() {
    const [settings, setSettings] = useState({
        openTime: "09:00", closeTime: "20:00",
        adultPrice: 800, childPrice: 400, toddlerPrice: 0,
        seatsPerRound: 20,
    });
    const [saved, setSaved] = useState(false);
    const [errors, setErrors] = useState({});

    const handleChange = (field) => (e) => {
        setSettings({ ...settings, [field]: e.target.value });
        setErrors({ ...errors, [field]: null });
    };

    const validate = () => {
        const errs = {};
        const adultPrice = Number(settings.adultPrice);
        const childPrice = Number(settings.childPrice);
        const seats = Number(settings.seatsPerRound);
        if (isNaN(adultPrice) || adultPrice <= 0) errs.adultPrice = "ราคาต้องมากกว่า 0";
        if (isNaN(childPrice) || childPrice < 0) errs.childPrice = "ราคาต้องไม่ติดลบ";
        if (isNaN(seats) || seats < 1 || seats > 100) errs.seatsPerRound = "ที่นั่งต้องอยู่ระหว่าง 1-100";
        if (settings.openTime && settings.closeTime) {
            if (settings.openTime >= settings.closeTime) errs.closeTime = "เวลาปิดต้องมากกว่าเวลาเปิด";
        }
        setErrors(errs);
        return Object.keys(errs).length === 0;
    };

    const handleSave = () => {
        if (!validate()) return;
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    const fieldStyle = (field) => ({
        border: errors[field] ? '2px solid #ef4444' : undefined,
    });

    return (
        <div>
            <h1 className="gradient-text" style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: 8 }}>ตั้งค่าระบบ</h1>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 32, fontSize: '0.85rem' }}>กำหนดเวลา ราคา และที่นั่งต่อรอบ</p>

            <div style={{ display: 'grid', gap: 24, maxWidth: 640 }}>
                <div className="glass-strong" style={{ padding: '24px', borderRadius: 14, background: 'white' }}>
                    <h2 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: 16, color: 'var(--text-primary)' }}>เวลาเปิด-ปิดสวนสนุก</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: 4 }}>เวลาเปิด</label>
                            <input type="time" className="input-field" style={fieldStyle('openTime')} value={settings.openTime} onChange={handleChange("openTime")} />
                        </div>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: 4 }}>เวลาปิด</label>
                            <input type="time" className="input-field" style={fieldStyle('closeTime')} value={settings.closeTime} onChange={handleChange("closeTime")} />
                            {errors.closeTime && <p style={{ fontSize: '0.75rem', color: '#ef4444', marginTop: 4 }}>{errors.closeTime}</p>}
                        </div>
                    </div>
                </div>

                <div className="glass-strong" style={{ padding: '24px', borderRadius: 14, background: 'white' }}>
                    <h2 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: 16, color: 'var(--text-primary)' }}>ราคาตั๋ว</h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: 4 }}>ผู้ใหญ่ (บาท)</label>
                            <input type="number" className="input-field" style={fieldStyle('adultPrice')} value={settings.adultPrice} onChange={handleChange("adultPrice")} />
                            {errors.adultPrice && <p style={{ fontSize: '0.75rem', color: '#ef4444', marginTop: 4 }}>{errors.adultPrice}</p>}
                        </div>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: 4 }}>เด็ก/ผู้สูงอายุ (บาท)</label>
                            <input type="number" className="input-field" style={fieldStyle('childPrice')} value={settings.childPrice} onChange={handleChange("childPrice")} />
                            {errors.childPrice && <p style={{ fontSize: '0.75rem', color: '#ef4444', marginTop: 4 }}>{errors.childPrice}</p>}
                        </div>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: 4 }}>เด็กเล็ก (ต่ำกว่า 3 ปี)</label>
                            <input type="number" className="input-field" value={settings.toddlerPrice} disabled style={{ opacity: 0.6 }} />
                            <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: 4 }}>เข้าฟรีเสมอ (ไม่สามารถเปลี่ยนได้)</p>
                        </div>
                    </div>
                </div>

                <div className="glass-strong" style={{ padding: '24px', borderRadius: 14, background: 'white' }}>
                    <h2 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: 16, color: 'var(--text-primary)' }}>ที่นั่งต่อรอบ</h2>
                    <div>
                        <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: 4 }}>จำนวนที่นั่งต่อรอบ (1-100)</label>
                        <input type="number" className="input-field" style={fieldStyle('seatsPerRound')} min={1} max={100} value={settings.seatsPerRound} onChange={handleChange("seatsPerRound")} />
                        {errors.seatsPerRound && <p style={{ fontSize: '0.75rem', color: '#ef4444', marginTop: 4 }}>{errors.seatsPerRound}</p>}
                    </div>
                </div>

                <div className="glass-strong" style={{ padding: '24px', borderRadius: 14, background: 'white' }}>
                    <h2 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: 16, color: 'var(--text-primary)' }}>ตัวอย่าง</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
                        {[
                            { label: "เปิด-ปิด", value: `${settings.openTime} - ${settings.closeTime}` },
                            { label: "ผู้ใหญ่", value: `${Number(settings.adultPrice).toLocaleString()} ฿` },
                            { label: "เด็ก", value: `${Number(settings.childPrice).toLocaleString()} ฿` },
                            { label: "ที่นั่ง/รอบ", value: `${settings.seatsPerRound} ที่นั่ง` },
                        ].map(({ label, value }) => (
                            <div key={label} style={{ padding: '10px 14px', borderRadius: 12, background: '#f8fafc' }}>
                                <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', margin: 0 }}>{label}</p>
                                <p style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)', margin: 0 }}>{value}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <button onClick={handleSave} className="btn-primary" style={{ width: '100%' }}>
                    {saved ? "บันทึกสำเร็จ!" : "บันทึกการตั้งค่า"}
                </button>

                <div style={{ padding: '12px 16px', borderRadius: 12, background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.15)' }}>
                    <p style={{ fontSize: '0.75rem', color: '#d97706', margin: 0 }}>การเปลี่ยนแปลงราคาจะมีผลเฉพาะการจองใหม่เท่านั้น</p>
                </div>
            </div>
        </div>
    );
}
