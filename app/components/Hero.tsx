"use client";

import Link from "next/link";
import { ArrowRight, GraduationCap, Newspaper, Users } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-blue-700">
      {/* Background Blur */}
      <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-yellow-400/20 blur-3xl" />
      <div className="absolute right-0 top-40 h-96 w-96 rounded-full bg-cyan-400/10 blur-3xl" />

      <div className="relative mx-auto flex min-h-[88vh] max-w-7xl items-center px-6 py-20">
        <div className="grid w-full items-center gap-16 lg:grid-cols-2">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white backdrop-blur">
              ยินดีต้อนรับสู่เว็บไซต์วิทยาลัย
            </span>

            <h1 className="mt-6 text-5xl font-extrabold leading-tight text-white lg:text-7xl">
              วิทยาลัย
              <br />
              <span className="text-yellow-400">พณิชยการ</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-blue-100">
              มุ่งมั่นพัฒนาผู้เรียนสู่ความเป็นเลิศด้านวิชาชีพ
              พร้อมเทคโนโลยีและนวัตกรรม
              เพื่อสร้างกำลังคนคุณภาพสู่ตลาดแรงงานยุคดิจิทัล
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/admission"
                className="rounded-xl bg-yellow-400 px-7 py-4 font-semibold text-slate-900 transition hover:scale-105 hover:bg-yellow-300"
              >
                สมัครเรียน
              </Link>

              <Link
                href="/news"
                className="flex items-center gap-2 rounded-xl border border-white/30 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
              >
                ข่าวประชาสัมพันธ์
                <ArrowRight size={18} />
              </Link>
            </div>
          </motion.div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="grid gap-6"
          >
            <div className="rounded-3xl border border-white/10 bg-white/10 p-8 backdrop-blur-xl">
              <h2 className="mb-8 text-2xl font-bold text-white">
                สถิติวิทยาลัย
              </h2>

              <div className="grid grid-cols-3 gap-5">
                <div className="rounded-2xl bg-white/10 p-5 text-center">
                  <GraduationCap
                    className="mx-auto mb-3 text-yellow-400"
                    size={34}
                  />
                  <h3 className="text-3xl font-bold text-white">2,500+</h3>
                  <p className="mt-2 text-sm text-blue-100">นักศึกษา</p>
                </div>

                <div className="rounded-2xl bg-white/10 p-5 text-center">
                  <Users
                    className="mx-auto mb-3 text-yellow-400"
                    size={34}
                  />
                  <h3 className="text-3xl font-bold text-white">180+</h3>
                  <p className="mt-2 text-sm text-blue-100">บุคลากร</p>
                </div>

                <div className="rounded-2xl bg-white/10 p-5 text-center">
                  <Newspaper
                    className="mx-auto mb-3 text-yellow-400"
                    size={34}
                  />
                  <h3 className="text-3xl font-bold text-white">40+</h3>
                  <p className="mt-2 text-sm text-blue-100">หลักสูตร</p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur-xl">
              <p className="text-blue-100">
                "สร้างคนดี มีความรู้ คู่คุณธรรม
                พร้อมก้าวสู่โลกอาชีพอย่างมั่นใจ"
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}