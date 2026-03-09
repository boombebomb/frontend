"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

const menuItems = [
    { href: "/admin/dashboard", label: "แดชบอร์ด" },
    { href: "/admin/zones", label: "จัดการโซน" },
    { href: "/admin/users", label: "จัดการผู้ใช้" },
    { href: "/admin/reports", label: "รายงาน" },
    { href: "/admin/settings", label: "ตั้งค่า" },
    { href: "/admin/scanner", label: "สแกนตั๋ว" },
];

export default function AdminSidebar() {
    const pathname = usePathname();
    const { user } = useAuth();

    return (
        <aside className="glass-strong" style={{
            position: 'fixed', top: 0, left: 0, bottom: 0,
            width: 256, padding: '24px 16px', zIndex: 40,
            display: 'flex', flexDirection: 'column',
            borderRadius: 0,
            borderRight: '1px solid rgba(37,99,235,0.1)',
            background: 'white',
        }}>
            {/* Logo */}
            <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none', marginBottom: 32, padding: '0 8px' }}>
                <img src="/icon/logo.png" alt="Payap Park" style={{ height: 36 }} />
                <span className="gradient-text" style={{ fontSize: '1rem', fontWeight: 700 }}>PAYAP PARK</span>
            </Link>

            {/* Navigation */}
            <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 4 }}>
                {menuItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link key={item.href} href={item.href} style={{
                            display: 'flex', alignItems: 'center', gap: 12,
                            padding: '12px 16px', borderRadius: 12,
                            textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500,
                            color: isActive ? 'var(--primary)' : 'var(--text-secondary)',
                            background: isActive ? 'rgba(37,99,235,0.08)' : 'transparent',
                            borderLeft: isActive ? '3px solid var(--primary)' : '3px solid transparent',
                            transition: 'all 0.3s',
                        }}>
                            {item.label}
                        </Link>
                    );
                })}
            </nav>

            {/* User Info */}
            <div style={{ padding: 16, borderRadius: 14, marginTop: 16, background: '#f8fafc', border: '1px solid #e2e8f0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{
                        width: 36, height: 36, borderRadius: '50%',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '0.85rem', fontWeight: 700, color: 'white',
                        background: 'var(--gradient-main)',
                    }}>
                        {user?.name?.charAt(0) || "A"}
                    </div>
                    <div>
                        <p style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)', margin: 0 }}>{user?.name || "Admin"}</p>
                        <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', margin: 0 }}>{user?.role?.toUpperCase()}</p>
                    </div>
                </div>
            </div>

            {/* Back to site */}
            <Link href="/" style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                marginTop: 12, padding: '10px 16px', borderRadius: 12,
                textDecoration: 'none', fontSize: '0.85rem',
                color: 'var(--text-secondary)', border: '1px solid #e2e8f0',
                transition: 'all 0.3s',
            }}>
                กลับหน้าเว็บ
            </Link>
        </aside>
    );
}
