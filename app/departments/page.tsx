import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Monitor, Calculator, Briefcase, Building, GraduationCap, ArrowRight, ShieldAlert, Award, Star } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "แผนกวิชาที่เปิดสอน | วิทยาลัยพณิชยการธนบุรี",
  description: "ศึกษาข้อมูลแผนกวิชาต่าง ๆ ที่เปิดสอนในระดับ ปวช. และ ปวส. ของวิทยาลัยพณิชยการธนบุรี",
};

const departments = [
  {
    title: "เทคโนโลยีธุรกิจดิจิทัล",
    englishTitle: "Digital Business Technology",
    description: "มุ่งเน้นการพัฒนาทักษะด้านเทคโนโลยีสารสนเทศ การเขียนโปรแกรมคอมพิวเตอร์ การพัฒนาเว็บไซต์และแอปพลิเคชัน ตลอดจนธุรกิจดิจิทัลและปัญญาประดิษฐ์เพื่อตอบโจทย์อุตสาหกรรมยุคใหม่",
    icon: Monitor,
    color: "from-blue-600/20 to-cyan-500/20 text-cyan-400 border-cyan-500/30",
    glow: "shadow-[0_0_20px_rgba(6,182,212,0.15)]",
    careers: ["นักพัฒนาซอฟต์แวร์/เว็บไซต์", "ผู้จัดการคอนเทนต์ออนไลน์", "นักวิเคราะห์ข้อมูลธุรกิจ", "ผู้ประกอบการออนไลน์สตาร์ทอัพ"],
    subjects: ["การพัฒนาเว็บเชิงปฏิบัติการ", "ระบบจัดการฐานข้อมูลดิจิทัล", "ปัญญาประดิษฐ์เพื่องานธุรกิจ", "การสื่อสารข้อมูลดิจิทัล"],
  },
  {
    title: "การบัญชี",
    englishTitle: "Accounting",
    description: "เรียนรู้กระบวนการจัดทำบัญชีที่เป็นระบบ การเงิน การธนาคาร ตรวจสอบบัญชี และวางแผนภาษีอากรอย่างเป็นมืออาชีพ ผ่านการใช้งานโปรแกรมบัญชีสำเร็จรูปที่ทันสมัย",
    icon: Calculator,
    color: "from-emerald-600/20 to-teal-500/20 text-emerald-400 border-emerald-500/30",
    glow: "shadow-[0_0_20px_rgba(16,185,129,0.15)]",
    careers: ["เจ้าหน้าที่บัญชีและการเงิน", "นักตรวจสอบบัญชี", "ที่ปรึกษาด้านการวางแผนภาษี", "ผู้ช่วยผู้สอบบัญชีภาษีอากร"],
    subjects: ["หลักการบัญชีเบื้องต้น", "การบัญชีภาษีอากรและการวางแผน", "การตรวจสอบบัญชีอิเล็กทรอนิกส์", "โปรแกรมระบบบัญชีสำเร็จรูป"],
  },
  {
    title: "การตลาด",
    englishTitle: "Marketing",
    description: "พัฒนาทักษะการวางแผนการตลาดเชิงกลยุทธ์ การตลาดดิจิทัล (Digital Marketing) การสร้างแบรนด์ การโฆษณาและการประชาสัมพันธ์เพื่อตอบรับพฤติกรรมผู้บริโภคยุคดิจิทัล",
    icon: Briefcase,
    color: "from-orange-600/20 to-amber-500/20 text-amber-400 border-amber-500/30",
    glow: "shadow-[0_0_20px_rgba(245,158,11,0.15)]",
    careers: ["นักการตลาดดิจิทัล", "ผู้จัดการฝ่ายประชาสัมพันธ์แบรนด์", "ผู้วางแผนสื่อโฆษณาออนไลน์", "ที่ปรึกษาด้านกลยุทธ์การขาย"],
    subjects: ["พฤติกรรมผู้บริโภคยุคใหม่", "การสื่อสารการตลาดดิจิทัล", "การขายและการเจรจาต่อรอง", "การสร้างแบรนด์เชิงพาณิชย์"],
  },
  {
    title: "การจัดการสำนักงาน",
    englishTitle: "Office Management",
    description: "เตรียมความพร้อมด้านทักษะการบริหารจัดการสำนักงานสมัยใหม่ งานเลขานุการผู้บริหาร การจัดการเอกสารระบบคลาวด์ และพัฒนาบุคลิกภาพสู่การเป็นผู้นำองค์กร",
    icon: Building,
    color: "from-purple-600/20 to-pink-500/20 text-purple-400 border-purple-500/30",
    glow: "shadow-[0_0_20px_rgba(168,85,247,0.15)]",
    careers: ["เลขานุการผู้บริหารระดับสูง", "ผู้ดูแลระบบการจัดการสำนักงาน", "เจ้าหน้าที่งานบุคคลและประชาสัมพันธ์", "นักประสานงานโครงการธุรกิจ"],
    subjects: ["ทฤษฎีการจัดการสำนักงาน", "การเขียนรายงานภาษาอังกฤษ", "การจัดการข้อมูลบนระบบคลาวด์", "มนุษยสัมพันธ์และการสื่อสาร"],
  },
];

export default function DepartmentsPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-955 bg-gradient-to-b from-slate-950 via-slate-900 to-black text-gray-100 py-16 px-6">
        <div className="mx-auto max-w-7xl">
          
          {/* Header */}
          <div className="mb-16 flex flex-col items-center text-center">
            <div className="bg-cyan-500/15 border border-cyan-500/20 px-3.5 py-1.5 rounded-full text-xs font-mono text-cyan-400 mb-4 tracking-widest uppercase">
              [ CURRICULUM BLUEPRINTS ]
            </div>
            <h1 className="text-4xl md:text-5xl font-black tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 font-mono uppercase">
              แผนกวิชาที่เปิดสอน
            </h1>
            <p className="mt-4 text-slate-400 max-w-xl text-sm leading-relaxed">
              วิทยาลัยพณิชยการธนบุรีมุ่งมั่นจัดการศึกษาเพื่อผลิตผู้เรียนที่มีทักษะวิชาชีพชั้นสูง รองรับตลาดแรงงานสากลและการพัฒนาองค์กรยุคใหม่
            </p>
          </div>

          {/* Grid Layout ของแผนกวิชา */}
          <div className="grid gap-10 md:grid-cols-2">
            {departments.map((dept, index) => {
              const Icon = dept.icon;
              return (
                <div
                  key={index}
                  className={`group relative overflow-hidden rounded-3xl border ${dept.color} bg-slate-900/30 backdrop-blur-md p-8 md:p-10 flex flex-col justify-between hover:border-slate-600 transition-all duration-300 ${dept.glow}`}
                >
                  <div>
                    {/* ไอคอนและชื่อแผนก */}
                    <div className="flex items-center gap-4 mb-6">
                      <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-950/80 border text-slate-200`}>
                        <Icon size={28} className="group-hover:scale-110 transition-transform text-cyan-400" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-black text-slate-100 group-hover:text-cyan-400 transition-colors leading-tight">
                          {dept.title}
                        </h2>
                        <p className="text-xs text-purple-400 font-mono tracking-wider mt-0.5 uppercase">
                          {dept.englishTitle}
                        </p>
                      </div>
                    </div>

                    {/* คำอธิบาย */}
                    <p className="text-slate-400 text-sm leading-relaxed mb-8 font-normal">
                      {dept.description}
                    </p>

                    {/* รายละเอียดเนื้อหาและรายวิชา */}
                    <div className="grid gap-6 sm:grid-cols-2 border-t border-slate-800/80 pt-6 mb-8">
                      <div>
                        <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-3 font-mono flex items-center gap-1.5">
                          <Star size={12} className="text-cyan-400" /> วิชาชีพเด่น (Subjects)
                        </h3>
                        <ul className="space-y-2">
                          {dept.subjects.map((sub, i) => (
                            <li key={i} className="text-xs text-slate-400 flex items-center gap-1">
                              <span className="h-1 w-1 bg-cyan-500 rounded-full" />
                              {sub}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-3 font-mono flex items-center gap-1.5">
                          <Award size={12} className="text-purple-400" /> เส้นทางอาชีพ (Careers)
                        </h3>
                        <ul className="space-y-2">
                          {dept.careers.map((car, i) => (
                            <li key={i} className="text-xs text-slate-400 flex items-center gap-1">
                              <span className="h-1 w-1 bg-purple-500 rounded-full" />
                              {car}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* ปุ่มข้อมูลเพิ่มเติม */}
                  <div className="pt-4 flex items-center justify-between border-t border-slate-800/60">
                    <span className="text-xs text-slate-500 font-mono">[ CURRICULUM LEVEL: ปวช. & ปวส. ]</span>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 text-xs font-bold text-cyan-400 hover:text-cyan-300 transition-colors uppercase tracking-wider font-mono cursor-pointer"
                    >
                      ติดต่อขอข้อมูลศึกษาต่อ
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* สถิติหรือประกาศส่งท้ายหน้า */}
          <div className="mt-16 bg-slate-900/20 backdrop-blur-md p-8 rounded-3xl border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="bg-purple-500/10 text-purple-400 p-3 rounded-2xl border border-purple-500/30">
                <GraduationCap size={28} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-200">สนใจสมัครเรียนออนไลน์?</h3>
                <p className="text-xs text-slate-500 mt-1">วิทยาลัยเปิดรับสมัครนักศึกษาใหม่ทั้งระดับ ปวช. และ ปวส. ในทุกแผนกวิชาข้างต้น</p>
              </div>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold px-6 py-3 shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all text-xs tracking-wider uppercase font-mono cursor-pointer"
            >
              ติดต่อฝ่ายรับสมัครนักศึกษา
            </Link>
          </div>

        </div>
      </main>
      <Footer />
    </>
  );
}
