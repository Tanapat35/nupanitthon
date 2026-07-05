"use client";

import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, ShieldAlert } from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // จำลองการยิง API ส่งข้อมูล
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    }, 1500);
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-955 bg-gradient-to-b from-slate-950 via-slate-900 to-black text-gray-100 py-16 px-6">
        <div className="mx-auto max-w-7xl">
          
          {/* Header */}
          <div className="mb-16 text-center">
            <p className="font-semibold text-cyan-400 font-mono tracking-widest uppercase text-sm">
              [ DIRECT TRANSMISSION PROTOCOL ]
            </p>
            <h1 className="mt-2 text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 font-mono uppercase">
              ติดต่อเรา
            </h1>
            <p className="mt-4 text-slate-400 max-w-xl mx-auto text-sm leading-relaxed">
              หากท่านมีคำถาม ข้อเสนอแนะ หรือต้องการความช่วยเหลือ โปรดติดต่อเราผ่านทางช่องทางบริการด้านล่าง
            </p>
          </div>

          <div className="grid gap-12 lg:grid-cols-12 items-stretch">
            
            {/* ฝั่งซ้าย: ข้อมูลการติดต่อ (5 คอลัมน์) */}
            <div className="lg:col-span-5 bg-slate-900/40 backdrop-blur-md p-8 rounded-3xl border border-slate-800 flex flex-col justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-200 mb-8 font-mono uppercase flex items-center gap-2 border-b border-slate-800 pb-4">
                  <ShieldAlert size={20} className="text-cyan-400" /> ข้อมูลติดต่อสื่อสาร
                </h2>

                <div className="space-y-8">
                  {/* ที่อยู่ */}
                  <div className="flex gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex-shrink-0 shadow-[0_0_15px_rgba(6,182,212,0.1)]">
                      <MapPin size={22} />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider font-mono">ที่อยู่สถาบัน</h3>
                      <p className="mt-1 text-sm text-slate-200 leading-relaxed font-normal">
                        วิทยาลัยพณิชยการธนบุรี
                        <br />
                        106 ซอยพาณิชยการธนบุรี แขวงวัดท่าพระ
                        <br />
                        เขตบางกอกใหญ่ กรุงเทพมหานคร 10600
                      </p>
                    </div>
                  </div>

                  {/* โทรศัพท์ */}
                  <div className="flex gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex-shrink-0 shadow-[0_0_15px_rgba(6,182,212,0.1)]">
                      <Phone size={22} />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider font-mono">เบอร์โทรศัพท์</h3>
                      <p className="mt-1 text-sm text-slate-200 leading-relaxed font-normal">
                        02-412-3456 / 02-412-7890
                      </p>
                    </div>
                  </div>

                  {/* อีเมล */}
                  <div className="flex gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex-shrink-0 shadow-[0_0_15px_rgba(6,182,212,0.1)]">
                      <Mail size={22} />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider font-mono">ช่องทางอีเมล</h3>
                      <p className="mt-1 text-sm text-slate-200 leading-relaxed font-normal">
                        admin@panitthon.ac.th
                      </p>
                    </div>
                  </div>

                  {/* เวลาทำการ */}
                  <div className="flex gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex-shrink-0 shadow-[0_0_15px_rgba(6,182,212,0.1)]">
                      <Clock size={22} />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider font-mono">วันและเวลาทำการ</h3>
                      <p className="mt-1 text-sm text-slate-200 leading-relaxed font-normal">
                        วันจันทร์ - วันศุกร์: 08:30 น. - 16:30 น.
                        <br />
                        (ปิดทำการในวันเสาร์-อาทิตย์ และวันหยุดนักขัตฤกษ์)
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* ข้อความท้ายส่วน */}
              <div className="mt-12 p-4 bg-slate-950/50 rounded-2xl border border-slate-800 text-[11px] text-slate-500 font-mono text-center leading-relaxed">
                [ SECURE COMMUNICATIONS LINK ENCRYPTED BY MEGAMIND CORE ]
              </div>
            </div>

            {/* ฝั่งขวา: ฟอร์มติดต่อสื่อสาร (7 คอลัมน์) */}
            <div className="lg:col-span-7 bg-slate-900/40 backdrop-blur-md p-8 rounded-3xl border border-slate-800 flex flex-col justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-200 mb-8 font-mono uppercase flex items-center gap-2 border-b border-slate-800 pb-4">
                  <Send size={20} className="text-cyan-400" /> ส่งข้อความถึงวิทยาลัย
                </h2>

                {submitted ? (
                  <div className="py-12 flex flex-col items-center justify-center text-center animate-fadeIn">
                    <div className="inline-flex p-4 bg-emerald-500/10 rounded-2xl text-emerald-400 mb-6 border border-emerald-500/30 animate-pulse shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                      <CheckCircle2 size={48} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-100">ส่งข้อความสำเร็จแล้ว!</h3>
                    <p className="mt-3 text-slate-400 text-sm max-w-sm leading-relaxed">
                      ข้อความของคุณถูกส่งตรงไปยังฐานข้อมูลหลักเรียบร้อย เจ้าหน้าที่จะพิจารณาและตอบกลับทางอีเมลของคุณโดยเร็วที่สุด
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="mt-8 px-6 py-2.5 bg-slate-950 hover:bg-slate-800 border border-slate-800 text-xs font-mono tracking-wider uppercase rounded-xl transition-all cursor-pointer"
                    >
                      ส่งข้อความใหม่
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-bold text-slate-400 mb-2 uppercase tracking-wide">ชื่อ-นามสกุลของคุณ</label>
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="เช่น นายอัจฉริยะ วายร้าย"
                          className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-3.5 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500 transition-colors text-sm font-medium"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-400 mb-2 uppercase tracking-wide">อีเมลตอบกลับ</label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="your-email@example.com"
                          className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-3.5 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500 transition-colors text-sm font-medium font-mono"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-2 uppercase tracking-wide">หัวข้อเรื่องที่ติดต่อ</label>
                      <input
                        type="text"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="เช่น แนะนำหลักสูตร, เสนอข้อคิดเห็นในการปรับปรุงเว็บไซต์..."
                        className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-3.5 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500 transition-colors text-sm font-medium"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-2 uppercase tracking-wide">รายละเอียดของข้อความ</label>
                      <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        rows={5}
                        placeholder="พิมพ์ข้อความที่ต้องการส่งติดต่อที่นี่..."
                        className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-3.5 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500 transition-colors resize-none text-sm font-normal leading-relaxed"
                        required
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold py-4 rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all flex items-center justify-center gap-2 border border-cyan-400/20 disabled:opacity-50 cursor-pointer"
                    >
                      <Send size={16} />
                      {loading ? "กำลังเข้ารหัสเพื่อนำส่งข้อมูล..." : "ส่งสัญญาณส่งข้อความ (Send Message)"}
                    </button>
                  </form>
                )}
              </div>
            </div>

          </div>

          {/* แผนที่สถาบันจำลอง (กึ่งจริง) */}
          <div className="mt-16 bg-slate-900/40 backdrop-blur-md p-8 rounded-3xl border border-slate-800">
            <h2 className="text-xl font-bold text-slate-200 mb-6 font-mono uppercase flex items-center gap-2">
              <MapPin size={20} className="text-cyan-400" /> แผนที่พิกัดที่ตั้งสถาบัน
            </h2>
            <div className="w-full h-96 overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 relative shadow-inner">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3875.8778848773955!2d100.4704043!3d13.725902!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30e29864273dfc9d%3A0xe543e33e4b0e5095!2z4Lin4Li04LiX4Lii4Liy4Lil4Lix4Lii4Lie4LiT4Li04LiK4Lii4LiB4Liy4Lij4LiY4LiZ4Liy4LiC4Liy4Lij4LiY4LiZ4Li44Lij4Li1!5e0!3m2!1sth!2sth!4v1700000000000"
                width="100%" 
                height="100%" 
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) opacity(0.85)" }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full"
              ></iframe>
            </div>
          </div>

        </div>
      </main>
      <Footer />
    </>
  );
}
