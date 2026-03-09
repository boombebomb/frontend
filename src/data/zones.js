export const zones = [
    {
        id: "map-01",
        name: "โซนผจญภัย",
        nameEn: "Adventure Zone",
        icon: "/icon/icon-adventure.png",
        model: "/glb/space_adventure.glb",
        description: "แบ่งเป็น 2 ส่วนย่อย โดยมีไฮไลท์คือเครื่องเล่นนั่งร่องเรือ ซึ่งเหมาะสำหรับผู้เล่นทุกวัย การจองมีเงื่อนไขดังนี้ เริ่มเปิดให้จองตั้งแต่เวลา 9.00 น. แต่ละรอบใช้เวลาเล่น 1 ชั่วโมง 30 นาที สามารถเข้าเล่นได้ฟรี ไม่มีค่าใช้จ่ายเพิ่มเติม",
        free: true,
        price: 0,
        status: "active",
        position: { top: "70%", left: "60%" },
        hotspot: { position: "0.8m 0.8m 0m", normal: "0m 0m 0m" },

        color: "#f97316",
        crowd: "low",
        capacity: 50,
        duration: "1 ชม. 30 นาที",
        openTime: "09:00",
        closeTime: "18:00",
        rides: [
            { id: 1, name: "เรือผจญภัย", capacity: 20, duration: "15 นาที", status: "active" },
            { id: 2, name: "สะพานแขวน", capacity: 30, duration: "20 นาที", status: "active" },
        ]
    },
    {
        id: "map-02",
        name: "โซน 4 มิติและ 3 มิติ",
        nameEn: "4D Adventure",
        icon: "/icon/icon-4Dadventure_noback.png",
        model: "/glb/game_pirate_adventure_map.glb",
        description: "สัมผัสประสบการณ์ความสมจริงแบบ 4 มิติและ 3 มิติ แต่ละรอบใช้เวลา 30 นาที สามารถจองหรือซื้อตั๋วล่วงหน้าเพื่อเลือกรอบที่ต้องการได้ แนะนำให้มาถึงก่อนเวลาเริ่มรอบอย่างน้อย 15 นาที",
        free: false,
        price: 1200,
        status: "active",
        position: { top: "75%", left: "33%" },
        hotspot: { position: "0.8m 0.8m 0m", normal: "0m 0m 0m" },
        color: "#7c3aed",
        crowd: "high",
        capacity: 40,
        duration: "30 นาที",
        openTime: "09:00",
        closeTime: "20:00",
        rides: [
            { id: 3, name: "4D Cinema", capacity: 40, duration: "30 นาที", status: "active" },
            { id: 4, name: "VR Coaster", capacity: 20, duration: "15 นาที", status: "active" },
        ]
    },
    {
        id: "map-03",
        name: "โซนคาเฟ่ & สวน",
        nameEn: "Farm Garden & Café",
        icon: "/icon/icon-farmgarden_and_cafe_noback.png",
        model: "/glb/free_isometric_cafe.glb",
        description: "พื้นที่พักผ่อนและเพลิดเพลินกับบรรยากาศสุดน่ารัก มีการจำลองสถานที่ตามการ์ตูนที่คุ้นเคย เข้าชมได้ฟรี ไม่มีค่าใช้จ่าย ไม่จำเป็นต้องจองล่วงหน้า",
        free: true,
        price: 0,
        status: "active",
        position: { top: "30%", left: "68%" },
        hotspot: { position: "0m 1.2m 1.8m", normal: "0m 0m 0m" },

        color: "#22c55e",
        crowd: "medium",
        capacity: 100,
        duration: "ไม่จำกัด",
        openTime: "08:00",
        closeTime: "20:00",
        rides: [
            { id: 5, name: "สวนดอกไม้", capacity: 100, duration: "ไม่จำกัด", status: "active" },
            { id: 6, name: "คาเฟ่การ์ตูน", capacity: 50, duration: "ไม่จำกัด", status: "active" },
        ]
    },
    {
        id: "map-04",
        name: "โซนเด็กเล็ก",
        nameEn: "Kids Zone",
        icon: "/icon/icon-kidszone_noback.png",
        model: "/glb/lowpoly building2.glb",
        description: "โซนเด็กเล็กทั้งกลางแจ้งและในร่ม มีสนามเด็กเล่นที่หลากหลายและปลอดภัยสำหรับเด็กเล็กทุกวัย เข้าเล่นฟรีไม่มีค่าใช้จ่าย",
        free: true,
        price: 0,
        status: "active",
        position: { top: "23%", left: "50%" },
        hotspot: { position: "-65m 23m 8m", normal: "0m 0m 0m" },
        color: "#ec4899",
        crowd: "low",
        capacity: 60,
        duration: "ไม่จำกัด",
        openTime: "09:00",
        closeTime: "18:00",
        rides: [
            { id: 7, name: "สนามเด็กเล่นกลางแจ้ง", capacity: 30, duration: "ไม่จำกัด", status: "active" },
            { id: 8, name: "สนามเด็กเล่นในร่ม", capacity: 30, duration: "ไม่จำกัด", status: "active" },
        ]
    },
    {
        id: "map-05",
        name: "โซนรถไฟเหาะ",
        nameEn: "Roller Coaster",
        icon: "/icon/icon-rollerzone.png",
        model: "/glb/animated_kiddie-coaster02.glb",
        description: "จำเป็นต้องซื้อตั๋วผ่านช่องทางออนไลน์เท่านั้น สามารถซื้อตั๋วได้ตลอดเวลา แต่มีจำนวนจำกัดเพียง 20 ตั๋วต่อรอบ แต่ละรอบใช้เวลาเล่น 10 นาที",
        free: false,
        price: 300,
        status: "active",
        position: { top: "30%", left: "34%" },
        hotspot: { position: "0.4m 0.3m 0.0m", normal: "0m 0m 0m" },
        color: "#06b6d4",
        crowd: "high",
        capacity: 20,
        duration: "10 นาที",
        openTime: "10:00",
        closeTime: "19:00",
        rides: [
            {
                id: 9, name: "Mega Coaster", capacity: 16, duration: "10 นาที", status: "active",
                seatLayout: { rows: 8, cols: 2 },
                seats: [
                    { id: "A1", row: "A", num: 1, status: "occupied", position: "-0.05m 0.35m 0.35m" },
                    { id: "A2", row: "A", num: 2, status: "available", position: "0.05m 0.35m 0.35m" },

                    { id: "B1", row: "B", num: 1, status: "available", position: "-0.05m 0.35m 0.25m" },
                    { id: "B2", row: "B", num: 2, status: "occupied", position: "0.05m 0.35m 0.25m" },

                    { id: "C1", row: "C", num: 1, status: "available", position: "-0.05m 0.35m 0.15m" },
                    { id: "C2", row: "C", num: 2, status: "available", position: "0.05m 0.35m 0.15m" },

                    { id: "D1", row: "D", num: 1, status: "occupied", position: "-0.05m 0.35m 0.05m" },
                    { id: "D2", row: "D", num: 2, status: "available", position: "0.05m 0.35m 0.05m" },

                    { id: "E1", row: "E", num: 1, status: "occupied", position: "-0.05m 0.35m -0.05m" },
                    { id: "E2", row: "E", num: 2, status: "available", position: "0.05m 0.35m -0.05m" },

                    { id: "F1", row: "F", num: 1, status: "available", position: "-0.05m 0.35m -0.15m" },
                    { id: "F2", row: "F", num: 2, status: "available", position: "0.05m 0.35m -0.15m" },

                    { id: "G1", row: "G", num: 1, status: "occupied", position: "-0.05m 0.35m -0.25m" },
                    { id: "G2", row: "G", num: 2, status: "occupied", position: "0.05m 0.35m -0.25m" },

                    { id: "H1", row: "H", num: 1, status: "available", position: "-0.05m 0.35m -0.35m" },
                    { id: "H2", row: "H", num: 2, status: "available", position: "0.05m 0.35m -0.35m" }
                ],
            },
        ]
    },
];

// Default limit - can be overridden by admin via localStorage
export const DEFAULT_VISITOR_LIMIT = 500;
export const DAILY_VISITOR_LIMIT = typeof window !== 'undefined'
    ? parseInt(localStorage.getItem('dailyVisitorLimit') || DEFAULT_VISITOR_LIMIT)
    : DEFAULT_VISITOR_LIMIT;

export function getDailyVisitorLimit() {
    if (typeof window === 'undefined') return DEFAULT_VISITOR_LIMIT;
    return parseInt(localStorage.getItem('dailyVisitorLimit') || DEFAULT_VISITOR_LIMIT);
}

export function setDailyVisitorLimit(value) {
    if (typeof window !== 'undefined') {
        localStorage.setItem('dailyVisitorLimit', String(value));
    }
}

export const ticketPrices = {
    adult: { label: "ผู้ใหญ่", labelEn: "Adult", price: 800 },
    child: { label: "เด็ก/ผู้สูงอายุ", labelEn: "Child/Senior", price: 400 },
    toddler: { label: "เด็กเล็ก (ต่ำกว่า 3 ปี)", labelEn: "Toddler (<3y)", price: 0 },
};

export const timeSlots = [
    "09:00 - 10:30",
    "10:30 - 12:00",
    "13:00 - 14:30",
    "14:30 - 16:00",
    "16:00 - 17:30",
];

export const mockUsers = [
    { id: 1, name: "Admin User", email: "admin@payappark.com", role: "admin", phone: "0812345678", status: "active" },
    { id: 2, name: "Staff Member", email: "staff@payappark.com", role: "staff", phone: "0823456789", status: "active" },
    { id: 3, name: "สมชาย ใจดี", email: "somchai@email.com", role: "member", phone: "0834567890", status: "active" },
    { id: 4, name: "สมหญิง รักสนุก", email: "somying@email.com", role: "member", phone: "0845678901", status: "active" },
];

export const mockBookings = [
    { id: "BK001", userId: 3, zone: "map-02", date: "2026-02-15", time: "09:00 - 10:30", adults: 2, children: 1, toddlers: 0, total: 2800, status: "confirmed", ticketCode: "PP-2026-001" },
    { id: "BK002", userId: 4, zone: "map-05", date: "2026-02-15", time: "13:00 - 14:30", adults: 1, children: 0, toddlers: 0, total: 1100, status: "confirmed", ticketCode: "PP-2026-002" },
    { id: "BK003", userId: 3, zone: "map-02", date: "2026-02-16", time: "14:30 - 16:00", adults: 3, children: 2, toddlers: 1, total: 4000, status: "pending", ticketCode: "PP-2026-003" },
];

export const mockDailyStats = {
    todaySales: 45200,
    totalBookings: 128,
    visitorsToday: 342,
    monthlyRevenue: 1250000,
    popularZones: [
        { name: "โซนรถไฟเหาะ", count: 45 },
        { name: "โซน 4 มิติ", count: 38 },
        { name: "โซนผจญภัย", count: 25 },
        { name: "โซนเด็กเล็ก", count: 20 },
        { name: "โซนคาเฟ่", count: 5 },
    ],
    monthlySales: [
        { month: "ม.ค.", revenue: 980000 },
        { month: "ก.พ.", revenue: 1250000 },
        { month: "มี.ค.", revenue: 1100000 },
        { month: "เม.ย.", revenue: 1450000 },
        { month: "พ.ค.", revenue: 1320000 },
        { month: "มิ.ย.", revenue: 1180000 },
    ],
};
