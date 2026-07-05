import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Globe,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* วิทยาลัย */}
          <div>
            <h2 className="text-2xl font-bold text-white">
              วิทยาลัยพณิชยการ
            </h2>

            <p className="mt-4 leading-7 text-slate-400">
              มุ่งผลิตกำลังคนคุณภาพ
              พัฒนาทักษะวิชาชีพ
              พร้อมก้าวสู่โลกธุรกิจและเทคโนโลยี
            </p>
          </div>

          {/* เมนู */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">
              เมนูหลัก
            </h3>

            <div className="flex flex-col gap-3">
              <Link href="/" className="hover:text-yellow-400">
                หน้าแรก
              </Link>

              <Link href="/about" className="hover:text-yellow-400">
                เกี่ยวกับวิทยาลัย
              </Link>

              <Link href="/news" className="hover:text-yellow-400">
                ข่าวประชาสัมพันธ์
              </Link>

              <Link href="/staff" className="hover:text-yellow-400">
                บุคลากร
              </Link>

              <Link href="/departments" className="hover:text-yellow-400">
                แผนกวิชา
              </Link>

              <Link href="/contact" className="hover:text-yellow-400">
                ติดต่อเรา
              </Link>
            </div>
          </div>

          {/* ติดต่อ */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">
              ติดต่อเรา
            </h3>

            <div className="space-y-4">
              <div className="flex gap-3">
                <MapPin className="mt-1 text-yellow-400" size={20} />
                <p>
                  วิทยาลัยพณิชยการ
                  <br />
                  กรุงเทพมหานคร
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="text-yellow-400" size={20} />
                <span>02-xxx-xxxx</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="text-yellow-400" size={20} />
                <span>info@college.ac.th</span>
              </div>

              <div className="flex items-center gap-3">
                <Globe className="text-yellow-400" size={20} />
                <span>www.college.ac.th</span>
              </div>
            </div>
          </div>

          {/* Social */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">
              ติดตามเรา
            </h3>

            <p className="mb-6 text-slate-400">
              ติดตามข่าวสารและกิจกรรมผ่านช่องทางออนไลน์
            </p>

            <div className="flex gap-4">
              <a
                href="#"
                className="rounded-full bg-blue-600 p-3 transition hover:scale-110"
              >
            
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-700 pt-6 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} วิทยาลัยพณิชยการ | พัฒนาโดย งานศูนย์ดิจิทัลและสื่อสารองค์กร
        </div>
      </div>
    </footer>
  );
}