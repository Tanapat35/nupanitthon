"use client";

import Link from "next/link";
import { Menu, X, Search, Brain } from "lucide-react";
import { useState } from "react";

const menus = [
  { name: "หน้าแรก", href: "/" },
  { name: "เกี่ยวกับสถาบัน", href: "/about" }, 
  { name: "ข่าวประชาสัมพันธ์", href: "/news" },
  { name: "เหล่าสมุน (บุคลากร)", href: "/staff" }, 
  { name: "แผนกวิชา", href: "/departments" },
  { name: "ติดต่อเรา", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  // 🧠 URL โลโก้สุดเท่ของคุณถูกเปิดใช้งานเรียบร้อย!
  const logoUrl = "https://pbs.twimg.com/media/GIybgdobIAAnauG.jpg";

  return (
    <header className="sticky top-0 z-50 w-full border-b-2 border-blue-500/30 bg-slate-955/90 backdrop-blur-md bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 text-gray-100 shadow-[0_4px_30px_rgba(30,144,255,0.15)]">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        
        {/* Logo ที่เปลี่ยนรูปผ่าน URL ได้ */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600/20 border border-blue-400/40 overflow-hidden shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-transform group-hover:scale-110">
            {logoUrl ? (
              <img 
                src={logoUrl} 
                alt="College Logo" 
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="relative font-mono font-black text-xl text-cyan-400 animate-pulse flex items-center justify-center">
                ว
                <Brain size={12} className="absolute -top-1 -right-2 text-purple-400" />
              </div>
            )}
          </div>

          <div>
            <h1 className="text-lg font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 uppercase font-mono">
              วิทยาลัยพณิชยการเมกะมายด์
            </h1>
            <p className="text-[10px] text-purple-400 font-bold tracking-widest -mt-0.5 uppercase">
              MEGAMIND COMMERCE COLLEGE
            </p>
          </div>
        </Link>

        {/* Desktop Menu - เมนูหน้าจอคอมพิวเตอร์ */}
        <nav className="hidden items-center gap-8 lg:flex">
          {menus.map((menu) => (
            <Link
              key={menu.href}
              href={menu.href}
              className="font-medium text-gray-300 transition hover:text-cyan-400 border-b-2 border-transparent hover:border-cyan-400/50 pb-1"
            >
              {menu.name}
            </Link>
          ))}
        </nav>

        {/* Right - ฝั่งปุ่มค้นหาและควบคุมระบบ */}
        <div className="hidden items-center gap-4 lg:flex">
          <button className="rounded-full p-2 text-gray-400 transition hover:bg-blue-950/50 hover:text-cyan-400 border border-transparent hover:border-blue-500/20">
            <Search size={20} />
          </button>

          {/* ⚡ [แก้ไขจุดที่ 1] เปลี่ยนปุ่มเดสก์ท็อปให้ลิงก์ไปหน้า /admin */}
          <Link href="/admin">
            <button className="rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-2 font-bold text-white shadow-[0_0_15px_rgba(6,182,212,0.4)] transition hover:from-blue-500 hover:to-cyan-400 hover:shadow-[0_0_20px_rgba(6,182,212,0.6)] font-mono text-sm uppercase">
              แผงควบคุม (Backend)
            </button>
          </Link>
        </div>

        {/* Mobile Button */}
        <button
          className="lg:hidden text-gray-400 hover:text-cyan-400 transition p-1"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu - เมนูหน้าจอมือถือ */}
      {open && (
        <div className="border-t border-blue-500/20 bg-slate-950/95 lg:hidden animate-fadeIn">
          <div className="flex flex-col p-5 space-y-1">
            {menus.map((menu) => (
              <Link
                key={menu.href}
                href={menu.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-4 py-3 text-gray-300 transition hover:bg-blue-950/40 hover:text-cyan-400"
              >
                {menu.name}
              </Link>
            ))}

            {/* ⚡ [แก้ไขจุดที่ 2] เปลี่ยนปุ่มบนมือถือให้ลิงก์ไปหน้า /admin และปิดเมนูเมื่อกด */}
            <Link href="/admin" onClick={() => setOpen(false)} className="w-full mt-4">
              <button className="w-full rounded-xl bg-blue-600 py-3 font-bold text-white shadow-[0_0_15px_rgba(59,130,246,0.3)]">
                แผงควบคุม (Backend)
              </button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}