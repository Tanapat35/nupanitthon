"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarDays, Search, Inbox } from "lucide-react";

interface NewsItem {
  id: string;
  title: string;
  content: string;
  image_url: string | null;
  category: string;
  created_at: string;
}

interface NewsListProps {
  initialNews: NewsItem[];
}

const CATEGORIES = [
  { id: "all", name: "ทั้งหมด" },
  { id: "news", name: "ข่าวประชาสัมพันธ์" },
  { id: "announcement", name: "ประกาศสำคัญ" },
  { id: "procurement", name: "จัดซื้อจัดจ้าง" },
];

export default function NewsList({ initialNews }: NewsListProps) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Filter news
  const filteredNews = initialNews.filter((item) => {
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Helper to format date
  const formatDate = (date: string) => {
    const d = new Date(date);
    return d.toLocaleDateString("th-TH", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // Helper to get category label & style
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
    <div className="w-full">
      {/* Search and Filters Bar */}
      <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2.5 p-1 bg-slate-900/50 backdrop-blur rounded-2xl border border-slate-800/80 w-fit">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer ${
                selectedCategory === cat.id
                  ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-[0_0_15px_rgba(6,182,212,0.3)]"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative max-w-sm w-full md:w-80">
          <Search className="absolute left-4 top-3.5 h-5 w-5 text-slate-500" />
          <input
            type="text"
            placeholder="ค้นหาข่าวสาร..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900/40 border border-slate-800 rounded-2xl pl-12 pr-4 py-3.5 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 transition-all"
          />
        </div>
      </div>

      {/* Grid List */}
      {filteredNews.length > 0 ? (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredNews.map((item) => {
            const { label, classes } = getCategoryDetails(item.category);
            return (
              <article
                key={item.id}
                className="group relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/40 backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/40 hover:shadow-[0_10px_30px_rgba(6,182,212,0.1)] flex flex-col h-full"
              >
                {/* Image */}
                <div className="relative h-56 w-full overflow-hidden bg-slate-950">
                  {item.image_url ? (
                    <img
                      src={item.image_url}
                      alt={item.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-blue-950/80 to-slate-900 text-slate-600 font-mono text-xs">
                      [ NO IMAGE CAPTURED ]
                    </div>
                  )}
                  <span className={`absolute top-4 left-4 rounded-lg px-2.5 py-1 text-xs font-bold border backdrop-blur-md uppercase tracking-wider ${classes}`}>
                    {label}
                  </span>
                </div>

                {/* Content */}
                <div className="p-7 flex flex-col flex-grow">
                  <div className="mb-4 flex items-center gap-2 text-xs font-mono text-slate-500">
                    <CalendarDays size={14} className="text-cyan-500/60" />
                    {formatDate(item.created_at)}
                  </div>

                  <h3 className="text-xl font-bold text-slate-200 group-hover:text-cyan-400 transition-colors line-clamp-2 leading-snug">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-slate-400 text-sm leading-relaxed line-clamp-3 flex-grow font-normal">
                    {item.content}
                  </p>

                  <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                    <Link
                      href={`/news/${item.id}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
                    >
                      อ่านเนื้อหาเต็ม
                      <ArrowRight
                        size={16}
                        className="transition group-hover:translate-x-1"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center rounded-3xl border border-dashed border-slate-800 bg-slate-900/10">
          <div className="inline-flex p-4 bg-slate-900 rounded-full text-slate-600 mb-4 border border-slate-800">
            <Inbox size={32} />
          </div>
          <h3 className="text-lg font-bold text-slate-300">ไม่พบข่าวสารที่คุณต้องการ</h3>
          <p className="mt-2 text-slate-500 text-sm max-w-xs">
            ลองปรับเปลี่ยนคำค้นหา หรือเลือกหมวดหมู่อื่นเพื่อดูข้อมูลอีกครั้ง
          </p>
        </div>
      )}
    </div>
  );
}
