import React from "react";
import { Calendar, ArrowLeft, ShieldAlert, FileWarning } from "lucide-react";
import Link from "next/link";
import { getNewsById } from "../../actions/newsActions";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function NewsDetailPage({ params }: PageProps) {
  const resolvedParams = await params;
  const newsId = resolvedParams.id;
  const newsItem = await getNewsById(newsId);

  // Helper to format date
  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("th-TH", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }) + " น.";
  };

  // Helper to get category details
  const getCategoryDetails = (cat: string) => {
    switch (cat) {
      case "announcement":
        return { label: "ประกาศสำคัญ", classes: "bg-purple-500/10 text-purple-400 border-purple-500/30" };
      case "procurement":
        return { label: "จัดซื้อจัดจ้าง", classes: "bg-amber-500/10 text-amber-400 border-amber-500/30" };
      default:
        return { label: "ข่าวประชาสัมพันธ์", classes: "bg-blue-500/10 text-blue-400 border-blue-500/30" };
    }
  };

  if (!newsItem) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-slate-955 bg-gradient-to-b from-slate-950 via-slate-900 to-black text-gray-100 flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-slate-900/90 backdrop-blur-md p-8 rounded-3xl border-2 border-rose-500/20 shadow-[0_0_30px_rgba(244,63,94,0.1)] text-center">
            <div className="inline-flex p-4 bg-rose-600/20 rounded-2xl text-rose-400 mb-4 border border-rose-500/30">
              <FileWarning size={32} />
            </div>
            <h2 className="text-2xl font-black tracking-wider text-rose-400 font-mono uppercase mb-2">
              ไม่พบข้อมูลข่าวสาร
            </h2>
            <p className="text-xs text-gray-400 font-mono mb-6">[ ข่าวรหัสนี้อาจถูกลบออกหรือไม่มีอยู่ในระบบ ]</p>
            <Link
              href="/news"
              className="inline-flex items-center justify-center gap-2 w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold py-3 px-4 rounded-xl shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all text-xs tracking-wider"
            >
              <ArrowLeft size={16} /> กลับไปหน้าคลังข่าวสาร
            </Link>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  const { label, classes } = getCategoryDetails(newsItem.category);

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-slate-955 bg-gradient-to-b from-slate-950 via-slate-900 to-black text-gray-100 py-12 px-6">
        <div className="max-w-4xl mx-auto bg-slate-900/80 backdrop-blur-md p-8 md:p-12 rounded-3xl border border-blue-500/20 shadow-2xl">
          
          {/* ย้อนกลับ */}
          <Link href="/news" className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-cyan-400 mb-8 transition-colors">
            <ArrowLeft size={16} /> ย้อนกลับไปคลังข่าว
          </Link>

          {/* แถบหัวข้อข่าว */}
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span className={`rounded-lg px-2.5 py-1 text-xs font-bold border backdrop-blur-md uppercase tracking-wider ${classes}`}>
              {label}
            </span>
            <div className="flex items-center gap-1.5 text-xs text-cyan-400 font-mono">
              <ShieldAlert size={14} />
              <span>รหัสข่าว: {newsItem.id.substring(0, 8)}...</span>
            </div>
          </div>

          {/* หัวข้อข่าว */}
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-100 mb-6 leading-snug">
            {newsItem.title}
          </h1>

          <div className="flex items-center gap-2 text-xs text-slate-400 mb-8 font-mono border-b border-slate-800 pb-4">
            <Calendar size={14} className="text-cyan-400" />
            <span>เผยแพร่เมื่อ: {formatDate(newsItem.created_at)}</span>
          </div>

          {/* เนื้อหาข่าว */}
          <div className="space-y-6 text-slate-300 leading-relaxed font-normal text-base">
            {newsItem.image_url && (
              <div className="w-full overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 max-h-[450px]">
                <img
                  src={newsItem.image_url}
                  alt={newsItem.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            
            <div className="whitespace-pre-line mt-6">
              {newsItem.content}
            </div>
          </div>

        </div>
      </div>
      <Footer />
    </>
  );
}