import Link from "next/link";
import {
  Monitor,
  Calculator,
  BriefcaseBusiness,
  Landmark,
  ArrowRight,
  GraduationCap,
} from "lucide-react";

const departments = [
  {
    title: "เทคโนโลยีธุรกิจดิจิทัล",
    description: "พัฒนาทักษะด้านโปรแกรม เว็บ และเทคโนโลยีสมัยใหม่",
    icon: Monitor,
    color: "bg-blue-100 text-blue-700",
    href: "/departments/digital-business",
  },
  {
    title: "การบัญชี",
    description: "เรียนรู้การจัดทำบัญชี การเงิน และภาษีอากร",
    icon: Calculator,
    color: "bg-green-100 text-green-700",
    href: "/departments/accounting",
  },
  {
    title: "การตลาด",
    description: "การตลาดดิจิทัล ธุรกิจออนไลน์ และการสร้างแบรนด์",
    icon: BriefcaseBusiness,
    color: "bg-orange-100 text-orange-700",
    href: "/departments/marketing",
  },
  {
    title: "การจัดการสำนักงาน",
    description: "งานธุรการ เลขานุการ และการบริหารสำนักงานยุคใหม่",
    icon: Landmark,
    color: "bg-purple-100 text-purple-700",
    href: "/departments/office-management",
  },
];
export default function Departments() {
  return (
    <section className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 text-center">
          <p className="font-semibold text-blue-700">
            หลักสูตรของเรา
          </p>

          <h2 className="mt-2 text-4xl font-bold text-slate-900">
            แผนกวิชาที่เปิดสอน
          </h2>

          <p className="mt-4 text-slate-500">
            หลักสูตรทันสมัย รองรับตลาดแรงงานและโลกดิจิทัล
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {departments.map((department) => {
            const Icon = department.icon;

            return (
              <Link
                key={department.title}
                href={department.href}
                className="group rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-600 hover:shadow-2xl"
              >
                <div
                  className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl ${department.color}`}
                >
                  <Icon size={32} />
                </div>

                <h3 className="text-2xl font-bold text-slate-800">
                  {department.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-500">
                  {department.description}
                </p>

                <div className="mt-8 flex items-center gap-2 font-semibold text-blue-700">
                  ดูรายละเอียด
                  <ArrowRight
                    size={18}
                    className="transition group-hover:translate-x-1"
                  />
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-16 flex justify-center">
          <Link
            href="/departments"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-900 px-7 py-4 font-semibold text-white transition hover:bg-blue-800"
          >
            <GraduationCap size={20} />
            ดูแผนกทั้งหมด
          </Link>
        </div>
      </div>
    </section>
  );
}