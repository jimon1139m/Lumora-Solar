import React from 'react';

const footerLinks = {
  Products: ['Starter 3–5 kW', 'Power Home 6–10 kW', 'Commercial 15 kW+', 'Battery Storage'],
  Company: ['About Us', 'Careers', 'Blog', 'Press'],
  Support: ['Installation Guide', 'Warranty Policy', 'Maintenance', 'FAQs'],
};

export default function Footer() {
  return (
    <footer className="border-t" style={{ borderColor: '#e2e8f0', background: '#fff' }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-14">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="5" fill="#F5C842" />
                <path d="M12 2V4M12 20V22M4 12H2M22 12H20M5.5 5.5L7 7M17 17L18.5 18.5M5.5 18.5L7 17M17 7L18.5 5.5" stroke="#F5C842" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <span className="text-sm font-semibold tracking-tight" style={{ color: '#1a2b4a' }}>LUMORA</span>
            </div>
            <p className="text-xs leading-relaxed max-w-[200px]" style={{ color: '#6b7a8d' }}>
              Premium solar energy solutions engineered for the Indian climate. Making clean energy accessible.
            </p>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-[9px] font-semibold tracking-[0.15em] uppercase mb-4" style={{ color: '#6b7a8d', fontFamily: "'JetBrains Mono', monospace" }}>{title}</h4>
              <ul className="flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-xs hover:opacity-80 transition-opacity" style={{ color: '#3d5a80' }}>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t py-6 flex flex-col md:flex-row items-center justify-between gap-3" style={{ borderColor: '#f1f5f9' }}>
          <p className="text-[11px]" style={{ color: '#94a3b8' }}>© 2026 Lumora Solar Pvt. Ltd. All rights reserved.</p>
          <div className="flex items-center gap-5 text-xs" style={{ color: '#6b7a8d' }}>
            <a href="#" className="hover:opacity-70 transition-opacity">Privacy</a>
            <a href="#" className="hover:opacity-70 transition-opacity">Terms</a>
            <a href="#" className="hover:opacity-70 transition-opacity">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
