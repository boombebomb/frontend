"use client";
import { AuthProvider } from "@/context/AuthContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Particles from "@/components/Particles";
import { usePathname } from "next/navigation";

export default function ClientLayout({ children }) {
    const pathname = usePathname();
    const isAdminPage = pathname?.startsWith("/admin");

    return (
        <AuthProvider>
            {!isAdminPage && <Particles />}
            {!isAdminPage && <Navbar />}
            <main style={{
                position: 'relative',
                zIndex: 10,
                minHeight: '100vh',
                paddingTop: isAdminPage ? 0 : 64,
            }}>
                {children}
            </main>
            {!isAdminPage && <Footer />}
        </AuthProvider>
    );
}
