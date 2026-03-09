"use client";
import { createContext, useContext, useState, useEffect, useCallback } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const stored = localStorage.getItem("payappark_user");
        if (stored) {
            try {
                const userData = JSON.parse(stored);
                // Check session timeout (30 minutes)
                const lastActivity = localStorage.getItem("payappark_last_activity");
                if (lastActivity) {
                    const elapsed = Date.now() - parseInt(lastActivity);
                    if (elapsed > 30 * 60 * 1000) {
                        // Session expired
                        localStorage.removeItem("payappark_user");
                        localStorage.removeItem("payappark_last_activity");
                        setLoading(false);
                        return;
                    }
                }
                setUser(userData);
                localStorage.setItem("payappark_last_activity", Date.now().toString());
            } catch (e) {
                localStorage.removeItem("payappark_user");
            }
        }
        setLoading(false);
    }, []);

    // Session timeout checker - every 60 seconds
    useEffect(() => {
        if (!user) return;
        const interval = setInterval(() => {
            const lastActivity = localStorage.getItem("payappark_last_activity");
            if (lastActivity) {
                const elapsed = Date.now() - parseInt(lastActivity);
                if (elapsed > 30 * 60 * 1000) {
                    logout();
                    alert("เซสชันหมดอายุ กรุณาเข้าสู่ระบบใหม่");
                }
            }
        }, 60000);
        return () => clearInterval(interval);
    }, [user]);

    // Update activity on user actions
    const updateActivity = useCallback(() => {
        if (user) {
            localStorage.setItem("payappark_last_activity", Date.now().toString());
        }
    }, [user]);

    // Track user activity
    useEffect(() => {
        if (!user) return;
        const events = ["click", "keydown", "scroll", "mousemove"];
        const throttledUpdate = (() => {
            let lastUpdate = 0;
            return () => {
                const now = Date.now();
                if (now - lastUpdate > 10000) { // throttle to once per 10 seconds
                    lastUpdate = now;
                    updateActivity();
                }
            };
        })();
        events.forEach(e => window.addEventListener(e, throttledUpdate));
        return () => events.forEach(e => window.removeEventListener(e, throttledUpdate));
    }, [user, updateActivity]);

    const login = (userData) => {
        setUser(userData);
        localStorage.setItem("payappark_user", JSON.stringify(userData));
        localStorage.setItem("payappark_last_activity", Date.now().toString());
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("payappark_user");
        localStorage.removeItem("payappark_last_activity");
    };

    const updateProfile = (updates) => {
        const updated = { ...user, ...updates };
        setUser(updated);
        localStorage.setItem("payappark_user", JSON.stringify(updated));
    };

    const isLoggedIn = !!user;
    const isAdmin = user?.role === "admin";
    const isStaff = user?.role === "staff" || user?.role === "admin";
    const isMember = !!user;

    return (
        <AuthContext.Provider value={{ user, login, logout, updateProfile, loading, isLoggedIn, isAdmin, isStaff, isMember }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth must be used within AuthProvider");
    return ctx;
}
