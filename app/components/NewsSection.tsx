import Link from "next/link";
import { ArrowRight, CalendarDays, Inbox } from "lucide-react";
import { getAllNews } from "../actions/newsActions";

export default async function NewsSection() {
  const allNews = await getAllNews();
  const newsItems = allNews.slice(0, 3);

  // Helper to format date
  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("th-TH", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // Helper to get category details
  const getCategoryDetails = (cat: string) => {
    switch (cat) {
      case "announcement":
        return { label: "ประกาศสำคัญ", classes: "bg-purple-500/10 text-purple-400 border-purple-500/30" };
      case "procurement":
        return { label: "จัดซื้อจัดจ้าง", classes: "bg-amber-500/10 text-amber-400 border-amber-500/30" };
      default:
        return { label: "ข่าวทั่วไป", classes: "bg-blue-500/10 text-blue-400 border-blue-500/30" };
    }
  };

  return (
    <section className="bg-slate-950/20 py-24 border-t border-slate-800">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mb-14 flex items-end justify-between">
          <div>
            <p className="font-semibold text-cyan-400 font-mono tracking-widest uppercase text-sm">
              [ REALTIME DATASTREAM ]
            </p>

            <h2 className="mt-2 text-4xl font-extrabold text-slate-100">
              ข่าวประชาสัมพันธ์ล่าสุด
            </h2>

            <p className="mt-4 text-slate-400">
              ติดตามข่าวสาร กิจกรรม และประกาศอย่างเป็นทางการของวิทยาลัย
            </p>
          </div>

          <Link
            href="/news"
            className="hidden items-center gap-2 rounded-2xl border border-cyan-500/30 bg-slate-900/60 backdrop-blur px-5 py-3 font-semibold text-cyan-400 hover:text-white transition hover:bg-gradient-to-r hover:from-blue-600 hover:to-cyan-500 hover:border-transparent md:flex cursor-pointer"
          >
            ดูข่าวทั้งหมด
            <ArrowRight size={18} />
          </Link>
        </div>

        {/* Cards Grid */}
        {newsItems.length > 0 ? (
          <div className="grid gap-8 lg:grid-cols-3">
            {newsItems.map((item) => {
              const { label, classes } = getCategoryDetails(item.category);
              return (
                <article
                  key={item.id}
                  className="group relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/30 backdrop-blur-sm shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-cyan-500/40 hover:shadow-[0_10px_30px_rgba(6,182,212,0.15)] flex flex-col h-full"
                >
                  <div className="overflow-hidden relative h-56 w-full bg-slate-950">
                    {item.image_url ? (
                      <img
                        src={item.image_url}
                        alt={item.title}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-blue-950/40 to-slate-900 text-slate-600 font-mono text-xs">
                        [ NO IMAGE CAPTURED ]
                      </div>
                    )}
                    <span className={`absolute top-4 left-4 rounded-lg px-2.5 py-1 text-xs font-bold border backdrop-blur-md uppercase tracking-wider ${classes}`}>
                      {label}
                    </span>
                  </div>

                  <div className="p-7 flex flex-col flex-grow">
                    <div className="mb-4 flex items-center gap-2 text-xs font-mono text-slate-500">
                      <CalendarDays size={14} className="text-cyan-400/60" />
                      {formatDate(item.created_at)}
                    </div>

                    <h3 className="text-xl font-bold text-slate-200 group-hover:text-cyan-400 transition-colors line-clamp-2 leading-snug">
                      {item.title}
                    </h3>

                    <p className="mt-4 text-slate-400 text-sm leading-relaxed line-clamp-3 flex-grow font-normal">
                      {item.content}
                    </p>

                    <Link
                      href={`/news/${item.id}`}
                      className="mt-6 inline-flex items-center gap-2 font-semibold text-cyan-400 hover:text-cyan-300 transition-colors pt-4 border-t border-slate-800/80"
                    >
                      อ่านเพิ่มเติม
                      <ArrowRight
                        size={18}
                        className="transition group-hover:translate-x-1"
                      />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-center rounded-3xl border border-dashed border-slate-800 bg-slate-900/10">
            <div className="inline-flex p-4 bg-slate-900 rounded-full text-slate-600 mb-4 border border-slate-800">
              <Inbox size={32} />
            </div>
            <h3 className="text-lg font-bold text-slate-300">ยังไม่มีข้อมูลข่าวสารในระบบ</h3>
            <p className="mt-2 text-slate-500 text-sm max-w-sm">
              สามารถเข้าไปเพิ่มข่าวสารใหม่ได้ที่ระบบหลังบ้านเพื่อนำมาแสดงในส่วนนี้
            </p>
            <Link
              href="/admin"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-2.5 font-bold text-white text-xs uppercase tracking-wider font-mono shadow-[0_0_15px_rgba(6,182,212,0.3)] transition hover:from-blue-500 hover:to-cyan-400"
            >
              ระบบควบคุมหลังบ้าน (CRUD)
            </Link>
          </div>
        )}

        {/* Mobile Button */}
        {newsItems.length > 0 && (
          <div className="mt-10 flex justify-center md:hidden">
            <Link
              href="/news"
              className="rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 font-semibold text-white text-sm shadow-[0_0_15px_rgba(6,182,212,0.3)]"
            >
              ดูข่าวทั้งหมด
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}