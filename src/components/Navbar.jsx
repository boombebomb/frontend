"use client";
import Link from "next/link";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
    const { user, isLoggedIn, isAdmin, isStaff, logout } = useAuth();
    const [menuOpen, setMenuOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);

    return (
        <nav className="glass-strong" style={{
            position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
            borderRadius: 0, borderBottom: '2.5px solid rgba(33,150,243,0.12)'
        }}>
            <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64, position: 'relative' }}>
                    {/* Logo */}
                    <Link href="/" style={{ marginTop: 0, display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', flexShrink: 0, position: 'absolute', left: '50%', transform: 'translateX(-50%)' }}>
                        <img src="/icon/logo.png" alt="Payap Park" className="logo-float" style={{ height: 75 }} />
                    </Link>

                    {/* Desktop Menu */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 32 }} className="desktop-menu">
                        <Link href="/" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: 500, textDecoration: 'none', transition: 'color 0.3s' }} onMouseEnter={e => e.target.style.color = 'var(--primary)'} onMouseLeave={e => e.target.style.color = 'var(--text-secondary)'}>
                            แผนที่
                        </Link>

                        {(isAdmin || isStaff) && (
                            <Link href="/admin/dashboard" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: 500, textDecoration: 'none', transition: 'color 0.3s' }} onMouseEnter={e => e.target.style.color = 'var(--primary)'} onMouseLeave={e => e.target.style.color = 'var(--text-secondary)'}>
                                แดชบอร์ด
                            </Link>
                        )}
                    </div>

                    {/* Right Side */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0, marginLeft: 'auto' }}>
                        {isLoggedIn ? (
                            <div style={{ position: 'relative' }}>
                                <button
                                    onClick={() => setProfileOpen(!profileOpen)}
                                    style={{
                                        display: 'flex', alignItems: 'center', gap: 8,
                                        padding: '6px 12px', borderRadius: 12,
                                        background: 'rgba(33,150,243,0.08)', border: 'none',
                                        cursor: 'pointer', transition: 'all 0.3s',
                                    }}
                                >
                                    <div style={{
                                        width: 28, height: 28, borderRadius: '50%',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        fontSize: '0.8rem', fontWeight: 700, color: 'white',
                                        background: 'var(--gradient-main)',
                                    }}>
                                        {user.name?.charAt(0) || "U"}
                                    </div>
                                    <span style={{ fontSize: '0.85rem', color: 'var(--text-primary)' }}>{user.name}</span>
                                    <span className={`badge badge-${user.role === 'admin' ? 'admin' : user.role === 'staff' ? 'staff' : 'member'}`} style={{ fontSize: '0.65rem' }}>
                                        {user.role === 'admin' ? 'Admin' : user.role === 'staff' ? 'Staff' : 'Member'}
                                    </span>
                                </button>

                                {profileOpen && (
                                    <div className="glass-strong animate-slide-up" style={{
                                        position: 'absolute', right: 0, marginTop: 8,
                                        width: 208, padding: 8, borderRadius: 12,
                                        border: '1px solid rgba(0,0,0,0.05)',
                                        boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
                                    }}>
                                        <Link href="/profile" onClick={() => setProfileOpen(false)} style={{
                                            display: 'block', padding: '10px 16px', fontSize: '0.85rem',
                                            color: 'var(--text-primary)', textDecoration: 'none',
                                            borderRadius: 8, transition: 'all 0.3s',
                                        }}>
                                            โปรไฟล์
                                        </Link>
                                        {(isAdmin || isStaff) && (
                                            <Link href="/admin/dashboard" onClick={() => setProfileOpen(false)} style={{
                                                display: 'block', padding: '10px 16px', fontSize: '0.85rem',
                                                color: 'var(--text-primary)', textDecoration: 'none',
                                                borderRadius: 8, transition: 'all 0.3s',
                                            }}>
                                                แดชบอร์ด
                                            </Link>
                                        )}
                                        <div style={{ borderTop: '1px solid rgba(0,0,0,0.05)', margin: '4px 0' }}></div>
                                        <button onClick={() => { logout(); setProfileOpen(false); }} style={{
                                            width: '100%', textAlign: 'left', padding: '10px 16px',
                                            fontSize: '0.85rem', color: '#ef4444', background: 'transparent',
                                            border: 'none', borderRadius: 8, cursor: 'pointer',
                                            transition: 'all 0.3s',
                                        }}>
                                            ออกจากระบบ
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <Link href="/login" style={{ textDecoration: 'none' }}>
                                <button className="btn-primary" style={{ padding: '8px 24px', fontSize: '0.85rem' }}>เข้าสู่ระบบ</button>
                            </Link>
                        )}

                        {/* Mobile menu button */}
                        <button onClick={() => setMenuOpen(!menuOpen)} className="mobile-menu-btn" style={{
                            display: 'none', padding: 8, borderRadius: 12,
                            background: 'rgba(33,150,243,0.1)', border: 'none',
                            color: 'var(--primary)', fontSize: '1.2rem', cursor: 'pointer',
                        }}>
                            {menuOpen ? "X" : "\u2261"}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
                <div className="glass-strong animate-slide-up" style={{ borderRadius: 0 }}>
                    <div style={{ padding: '12px 16px' }}>
                        <Link href="/" onClick={() => setMenuOpen(false)} style={{
                            display: 'block', padding: '12px 16px', color: 'var(--text-primary)',
                            textDecoration: 'none', borderRadius: 8, transition: 'all 0.3s',
                        }}>
                            แผนที่
                        </Link>

                        {(isAdmin || isStaff) && (
                            <Link href="/admin/dashboard" onClick={() => setMenuOpen(false)} style={{
                                display: 'block', padding: '12px 16px', color: 'var(--text-primary)',
                                textDecoration: 'none', borderRadius: 8, transition: 'all 0.3s',
                            }}>
                                แอดมิน
                            </Link>
                        )}
                    </div>
                </div>
            )}

            {/* Responsive styles */}
            <style jsx>{`
                @media (max-width: 768px) {
                    .desktop-menu { display: none !important; }
                    .mobile-menu-btn { display: block !important; }
                }

                @keyframes float {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-5px); }
                }

                .logo-float {
                    animation: float 3s ease-in-out infinite;
                }
            `}</style>
        </nav>
    );
}
