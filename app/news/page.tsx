import React from "react";
import { getAllNews } from "../actions/newsActions";
import NewsList from "./NewsList";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Newspaper } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ข่าวประชาสัมพันธ์ | วิทยาลัยพณิชยการธนบุรี",
  description: "ติดตามข่าวสาร ประกาศสำคัญ และจัดซื้อจัดจ้างของวิทยาลัยพณิชยการธนบุรี",
};

export default async function NewsPage() {
  const allNews = await getAllNews();

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-955 bg-gradient-to-b from-slate-950 via-slate-900 to-black text-gray-100 py-16 px-6">
        <div className="mx-auto max-w-7xl">
          {/* Header */}
          <div className="mb-14 flex items-center gap-4 border-b border-slate-800 pb-6">
            <div className="bg-blue-600/20 text-cyan-400 p-3 rounded-2xl border border-blue-500/30 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
              <Newspaper size={32} />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-black tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 uppercase font-mono">
                คลังข่าวสารและประกาศ
              </h1>
              <p className="text-xs text-purple-400 font-mono tracking-widest mt-1">
                [ PANITTHON PUBLIC DATA STREAM ]
              </p>
            </div>
          </div>

          {/* News List Filter and Grid */}
          <NewsList initialNews={allNews} />
        </div>
      </main>
      <Footer />
    </>
  );
}
