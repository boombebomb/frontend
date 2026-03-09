"use client";
import { useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import AdminSidebar from "@/components/AdminSidebar";

export default function AdminLayout({ children }) {
    const { isLoggedIn, isStaff, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading && (!isLoggedIn || !isStaff)) {
            router.push("/login");
        }
    }, [isLoggedIn, isStaff, loading]);

    if (loading) return <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}>กำลังโหลด...</div>;
    if (!isLoggedIn || !isStaff) return null;

    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-dark)' }}>
            <AdminSidebar />
            <div style={{ flex: 1, marginLeft: 256, minHeight: '100vh' }}>
                <div style={{ padding: '32px 32px', maxWidth: 1200 }}>
                    {children}
                </div>
            </div>
        </div>
    );
}
