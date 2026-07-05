import Link from "next/link";
import {
  GraduationCap,
  BookOpen,
  Building2,
  Newspaper,
  Download,
  Library,
  Wallet,
  ArrowRight,
} from "lucide-react";

const links = [
  {
    title: "สมัครเรียนออนไลน์",
    description: "ระบบรับสมัครนักศึกษาใหม่",
    href: "/admission",
    icon: GraduationCap,
  },
  {
    title: "ระบบงานทะเบียน",
    description: "ตรวจสอบผลการเรียน",
    href: "/register",
    icon: BookOpen,
  },
  {
    title: "ชำระค่าธรรมเนียม",
    description: "ระบบชำระเงินออนไลน์",
    href: "/payment",
    icon: Wallet,
  },
  {
    title: "ห้องสมุด",
    description: "ค้นหาหนังสือและสื่อการเรียน",
    href: "/library",
    icon: Library,
  },
  {
    title: "ดาวน์โหลดเอกสาร",
    description: "แบบฟอร์มและเอกสารต่าง ๆ",
    href: "/downloads",
    icon: Download,
  },
  {
    title: "ข่าวประชาสัมพันธ์",
    description: "ติดตามข่าวสารล่าสุด",
    href: "/news",
    icon: Newspaper,
  },
  {
    title: "หน่วยงาน",
    description: "เว็บไซต์หน่วยงานภายใน",
    href: "/departments",
    icon: Building2,
  },
];

export default function QuickLinks() {
  return (
    <section className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mb-14 text-center">
          <p className="font-semibold text-blue-700">
            ระบบสารสนเทศ
          </p>

          <h2 className="mt-2 text-4xl font-bold text-slate-800">
            บริการออนไลน์
          </h2>

          <p className="mt-4 text-slate-500">
            เข้าถึงระบบต่าง ๆ ของวิทยาลัยได้อย่างรวดเร็ว
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {links.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.title}
                href={item.href}
                className="group rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-700 hover:shadow-xl"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-900 text-white transition group-hover:bg-yellow-400 group-hover:text-slate-900">
                  <Icon size={30} />
                </div>

                <h3 className="text-xl font-bold text-slate-800">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {item.description}
                </p>

                <div className="mt-6 flex items-center gap-2 font-semibold text-blue-700">
                  เข้าใช้งาน
                  <ArrowRight
                    size={18}
                    className="transition group-hover:translate-x-1"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}