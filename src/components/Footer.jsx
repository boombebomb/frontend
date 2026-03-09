export default function Footer() {
    return (
        <footer style={{
            position: 'relative', marginTop: 'auto',
            // borderTop: '2.5px solid rgba(33,150,243,0.1)',
            background: 'linear-gradient(180deg, rgba(240,247,255,0) 0%, rgba(33,150,243,0.04) 100%)',
        }}>
            <div style={{ maxWidth: 1200, margin: '0 auto', padding: '30px 16px' }}>
                {/* <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 40, marginBottom: 40 }}> */}
                    {/* Logo & Description */}
                    {/* <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                            <img src="/icon/logo.png" alt="Payap Park" style={{ height: 40 }} />
                            <span className="gradient-text" style={{ fontSize: '1.1rem', fontWeight: 700 }}>PAYAP PARK</span>
                        </div>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.7 }}>
                            สวนสนุกที่สนุกที่สุดในภาคเหนือ! มาสัมผัสประสบการณ์ความสนุกแบบไม่มีที่สิ้นสุด
                        </p>
                    </div> */}

                    {/* Quick Links */}
                    {/* <div>
                        <h3 style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary)', marginBottom: 16, textTransform: 'uppercase', letterSpacing: '0.1em' }}>ลิงก์ด่วน</h3>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
                            <li><a href="/" style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', textDecoration: 'none', transition: 'color 0.3s' }}>แผนที่สวนสนุก</a></li>
                            <li><a href="/booking" style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', textDecoration: 'none', transition: 'color 0.3s' }}>จองตั๋ว</a></li>
                            <li><a href="/login" style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', textDecoration: 'none', transition: 'color 0.3s' }}>เข้าสู่ระบบ</a></li>
                        </ul>
                    </div> */}

                    {/* Contact */}
                    {/* <div>
                        <h3 style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary)', marginBottom: 16, textTransform: 'uppercase', letterSpacing: '0.1em' }}>ติดต่อเรา</h3>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
                            <li style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>เชียงใหม่, ประเทศไทย</li>
                            <li style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>02-XXX-XXXX</li>
                            <li style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>info@payappark.com</li>
                            <li style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>เปิดทุกวัน 09:00 - 20:00</li>
                        </ul>
                    </div> */}
                {/* </div> */}

                {/* Divider & Copyright */}
                <div style={{ borderTop: '2px solid rgba(33,150,243,0.1)', paddingTop: 32, textAlign: 'center' }}>
                    <p style={{ color: '#94a3b8', fontSize: '0.85rem' }}>
                        © 2026 PAYAP PARK. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
