"use client";

import React, { useState, useEffect } from "react";
import { getAllNews, createNews, updateNews, deleteNews } from "../actions/newsActions";
import { ShieldAlert, PlusCircle, FileText, Image, Lock, KeyRound, Edit, Trash2, XCircle, ArrowLeft, Loader2, Calendar } from "lucide-react";
import Link from "next/link";

interface NewsItem {
  id: string;
  title: string;
  content: string;
  image_url: string | null;
  category: string;
  created_at: string;
}

export default function AdminPage() {
  const [newsList, setNewsList] = useState<NewsItem[]>([]);
  const [loadingList, setLoadingList] = useState(false);
  const [status, setStatus] = useState<{ success?: string; error?: string }>({});
  const [loading, setLoading] = useState(false);

  // 🔐 [ระบบล็อกอินรังลับ] เช็กสถานะการใส่รหัสผ่าน
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [loginError, setLoginError] = useState("");

  // 📝 สถานะฟอร์มสำหรับการเขียน/แก้ไข
  const [editingNews, setEditingNews] = useState<NewsItem | null>(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [category, setCategory] = useState("news");

  // 🧠 สลักรหัสผ่านของคุณตรงนี้! (ในที่นี้ตั้งไว้ว่า megamind123)
  const MASTER_PASSWORD = "Megamind_123";

  // โหลดรายการข่าวสารเมื่อผ่านการยืนยันตัวตน
  useEffect(() => {
    if (isAuthenticated) {
      loadNews();
    }
  }, [isAuthenticated]);

  async function loadNews() {
    setLoadingList(true);
    try {
      const data = await getAllNews();
      // แปลงประเภทข้อมูลให้ถูกต้อง
      setNewsList(data as NewsItem[]);
    } catch (err) {
      console.error("โหลดข้อมูลล้มเหลว:", err);
    } finally {
      setLoadingList(false);
    }
  }

  // ฟังก์ชันตรวจรหัสลับ
  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (passwordInput === MASTER_PASSWORD) {
      setIsAuthenticated(true);
      setLoginError("");
    } else {
      setLoginError("❌ รหัสผ่านไม่ถูกต้อง! ระบบป้องกันความปลอดภัยทำงานใน 3... 2...");
    }
  }

  // ฟังก์ชันเมื่อกดเลือกข่าวที่จะแก้ไข
  function handleSelectEdit(item: NewsItem) {
    setEditingNews(item);
    setTitle(item.title);
    setContent(item.content);
    setImageUrl(item.image_url || "");
    setCategory(item.category);
    setStatus({});
  }

  // ฟังก์ชันยกเลิกการแก้ไข
  function handleCancelEdit() {
    setEditingNews(null);
    clearForm();
    setStatus({});
  }

  // ล้างค่าในฟอร์ม
  function clearForm() {
    setTitle("");
    setContent("");
    setImageUrl("");
    setCategory("news");
  }

  // ส่งข้อมูลฟอร์ม (รองรับทั้งเพิ่มและแก้ไข)
  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setStatus({});

    const formData = new FormData();
    formData.append("title", title);
    formData.append("content", content);
    formData.append("imageUrl", imageUrl);
    formData.append("category", category);

    try {
      if (editingNews) {
        // แก้ไขข่าวสาร
        const result = await updateNews(editingNews.id, formData);
        if (result.success) {
          setStatus({ success: "✔ อัปเดตข้อมูลข่าวสารสำเร็จ!" });
          setEditingNews(null);
          clearForm();
          await loadNews();
        } else {
          setStatus({ error: result.error });
        }
      } else {
        // เพิ่มข่าวสารใหม่
        const result = await createNews(formData);
        if (result.success) {
          setStatus({ success: "✔ เพิ่มและเผยแพร่ข่าวสารสำเร็จ!" });
          clearForm();
          await loadNews();
        } else {
          setStatus({ error: result.error });
        }
      }
    } catch (err) {
      setStatus({ error: "เกิดข้อผิดพลาดในการเชื่อมต่อเซิร์ฟเวอร์" });
    } finally {
      setLoading(false);
    }
  }

  // ลบข่าวสาร
  async function handleDelete(id: string, title: string) {
    if (window.confirm(`⚠️ คุณแน่ใจหรือไม่ว่าต้องการลบข่าวสารหัวข้อ:\n"${title}" ?`)) {
      setLoadingList(true);
      try {
        const result = await deleteNews(id);
        if (result.success) {
          setStatus({ success: "✔ ลบข้อมูลข่าวสารออกจากระบบเรียบร้อย!" });
          if (editingNews?.id === id) {
            handleCancelEdit();
          }
          await loadNews();
        } else {
          setStatus({ error: result.error });
        }
      } catch (err) {
        setStatus({ error: "เกิดข้อผิดพลาดในการลบข้อมูล" });
      } finally {
        setLoadingList(false);
      }
    }
  }

  // 🚪 1. ถ้ายังไม่ได้ใส่รหัสผ่าน หรือรหัสไม่ตรง ให้แสดง "หน้าต่างกักกัน" (Login Screen)
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-955 bg-gradient-to-b from-slate-950 via-slate-900 to-black text-gray-100 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-slate-900/90 backdrop-blur-md p-8 rounded-3xl border-2 border-purple-500/30 shadow-[0_0_30px_rgba(168,85,247,0.15)] text-center animate-fadeIn">
          <div className="inline-flex p-4 bg-purple-600/20 rounded-2xl text-purple-400 mb-4 border border-purple-500/30 animate-bounce">
            <Lock size={32} />
          </div>
          <h2 className="text-2xl font-black tracking-wider text-purple-400 font-mono uppercase mb-2">
            พื้นที่ควบคุมความปลอดภัย
          </h2>
          <p className="text-xs text-gray-400 font-mono mb-6">[ เจ้าหน้าที่ระดับสูงโปรดระบุรหัสผ่านรังลับ ]</p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative">
              <KeyRound size={18} className="absolute left-4 top-3.5 text-gray-500" />
              <input
                type="password"
                placeholder="กรอกรหัสผ่านหลังบ้านที่นี่..."
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="w-full bg-slate-950/80 border border-slate-800 rounded-xl pl-12 pr-4 py-3 text-gray-100 focus:outline-none focus:border-purple-500 transition-colors text-center font-mono"
                required
              />
            </div>
            
            {loginError && <p className="text-xs text-rose-400 font-medium">{loginError}</p>}

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold py-3 px-4 rounded-xl shadow-[0_0_15px_rgba(168,85,247,0.3)] transition-all uppercase text-xs tracking-wider cursor-pointer"
            >
              ปลดล็อกระบบควบคุม
            </button>
          </form>
          
          <div className="mt-6 pt-4 border-t border-slate-800/80">
            <Link href="/" className="inline-flex items-center gap-2 text-xs text-slate-500 hover:text-slate-300 transition-colors">
              <ArrowLeft size={12} /> ย้อนกลับไปหน้าหลักของวิทยาลัย
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // 🔮 2. ถ้าใส่รหัสผ่านถูก (isAuthenticated === true) จะยอมเปิดหน้าแผงควบคุมระบบให้
  return (
    <div className="min-h-screen bg-slate-955 bg-gradient-to-b from-slate-950 via-slate-900 to-black text-gray-100 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header แผงควบคุม */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10 pb-6 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="bg-cyan-500/20 text-cyan-400 p-2.5 rounded-xl border border-cyan-500/40">
              <ShieldAlert size={24} className="animate-pulse" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-black tracking-wider text-cyan-400 font-mono uppercase">
                ศูนย์ควบคุมระบบข้อมูลหลังบ้าน
              </h1>
              <p className="text-xs text-purple-400 font-mono tracking-widest">[ ยืนยันตัวตนเจ้าหน้าที่เรียบร้อย - CRUD ACTIVE ]</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Link href="/" className="inline-flex items-center gap-2 text-xs bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 px-4 py-2.5 rounded-xl transition-all cursor-pointer">
              <ArrowLeft size={14} /> หน้าหลักวิทยาลัย
            </Link>
            <button 
              onClick={() => { setIsAuthenticated(false); setPasswordInput(""); handleCancelEdit(); }}
              className="text-xs bg-slate-950 hover:bg-rose-955/30 border border-slate-800 hover:border-rose-500/40 text-gray-400 hover:text-rose-400 px-4 py-2.5 rounded-xl transition-all cursor-pointer"
            >
              ปิดระบบ (Logout)
            </button>
          </div>
        </div>

        {/* แจ้งเตือนสถานะ */}
        {status.success && (
          <div className="mb-8 p-4 bg-emerald-950/50 border border-emerald-500/40 text-emerald-400 rounded-xl text-sm font-medium animate-fadeIn">
            {status.success}
          </div>
        )}
        {status.error && (
          <div className="mb-8 p-4 bg-rose-955/50 border border-rose-500/40 text-rose-400 rounded-xl text-sm font-medium animate-fadeIn">
            ❌ ระบบขัดข้อง: {status.error}
          </div>
        )}

        {/* Layout สองฝั่ง */}
        <div className="grid gap-8 lg:grid-cols-12 items-start">
          
          {/* ฝั่งซ้าย: ตารางรายการข่าวสารที่มีอยู่ในระบบ (8 คอลัมน์) */}
          <div className="lg:col-span-7 bg-slate-900/60 backdrop-blur-md p-6 rounded-3xl border border-slate-800 flex flex-col min-h-[500px]">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-200 font-mono uppercase flex items-center gap-2">
                <FileText size={18} className="text-cyan-400" /> รายการข่าวสารบนเว็บไซต์ ({newsList.length})
              </h2>
              {loadingList && <Loader2 size={18} className="animate-spin text-cyan-400" />}
            </div>

            {loadingList && newsList.length === 0 ? (
              <div className="flex-grow flex flex-col items-center justify-center py-20">
                <Loader2 className="h-8 w-8 animate-spin text-cyan-400 mb-4" />
                <p className="text-slate-500 text-sm font-mono">[ กำลังเชื่อมโยงฐานข้อมูล... ]</p>
              </div>
            ) : newsList.length > 0 ? (
              <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                {newsList.map((item) => (
                  <div 
                    key={item.id}
                    className={`flex items-center gap-4 p-4 rounded-2xl border transition-all duration-200 ${
                      editingNews?.id === item.id 
                        ? "bg-cyan-500/10 border-cyan-500/60 shadow-[0_0_15px_rgba(6,182,212,0.15)]"
                        : "bg-slate-950/40 border-slate-800 hover:border-slate-700"
                    }`}
                  >
                    {/* รูปพรีวิวเล็กๆ */}
                    <div className="h-16 w-16 rounded-xl overflow-hidden bg-slate-900 border border-slate-800 flex-shrink-0">
                      {item.image_url ? (
                        <img src={item.image_url} alt="" className="h-full w-full object-cover" />
                      ) : (
                        <div className="h-full w-full flex items-center justify-center text-[10px] text-slate-600 font-mono">[ NO IMG ]</div>
                      )}
                    </div>

                    {/* รายละเอียดข่าวสาร */}
                    <div className="flex-grow min-w-0">
                      <h3 className="text-sm font-bold text-slate-200 truncate leading-snug">{item.title}</h3>
                      <div className="flex items-center gap-3 mt-2">
                        <span className={`text-[10px] px-2 py-0.5 rounded-md font-bold uppercase tracking-wider ${
                          item.category === "announcement" ? "bg-purple-500/20 text-purple-400" :
                          item.category === "procurement" ? "bg-amber-500/20 text-amber-400" :
                          "bg-blue-500/20 text-blue-400"
                        }`}>
                          {item.category === "announcement" ? "ประกาศ" :
                           item.category === "procurement" ? "จัดซื้อ" : "ข่าวสาร"}
                        </span>
                        <span className="text-[10px] text-slate-500 font-mono flex items-center gap-1">
                          <Calendar size={10} />
                          {new Date(item.created_at).toLocaleDateString("th-TH", { day: "2-digit", month: "short", year: "2-digit" })}
                        </span>
                      </div>
                    </div>

                    {/* ปุ่มจัดการข่าว */}
                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <button
                        onClick={() => handleSelectEdit(item)}
                        title="แก้ไขข้อมูล"
                        className="p-2 bg-slate-900 hover:bg-cyan-500/20 text-slate-400 hover:text-cyan-400 rounded-xl border border-slate-800 hover:border-cyan-500/30 transition-all cursor-pointer"
                      >
                        <Edit size={14} />
                      </button>
                      <button
                        onClick={() => handleDelete(item.id, item.title)}
                        title="ลบข้อมูล"
                        className="p-2 bg-slate-900 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 rounded-xl border border-slate-800 hover:border-rose-500/30 transition-all cursor-pointer"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex-grow flex flex-col items-center justify-center py-20 text-center">
                <FileText className="h-10 w-10 text-slate-700 mb-4" />
                <p className="text-slate-400 font-bold">ไม่พบรายการข่าวสารในระบบ</p>
                <p className="text-slate-600 text-xs mt-1">เริ่มต้นสร้างข้อมูลข่าวชิ้นแรกโดยใช้ฟอร์มฝั่งขวา</p>
              </div>
            )}
          </div>

          {/* ฝั่งขวา: ฟอร์มเพิ่มหรือแก้ไขข้อมูลข่าวสาร (5 คอลัมน์) */}
          <div className="lg:col-span-5 bg-slate-900/60 backdrop-blur-md p-6 rounded-3xl border border-slate-800">
            <div className="mb-6 pb-2 border-b border-slate-800 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-200 font-mono uppercase flex items-center gap-2">
                <PlusCircle size={18} className={editingNews ? "text-cyan-400 animate-spin" : "text-cyan-400"} />
                {editingNews ? "แก้ไขข่าวสารเก่า" : "เพิ่มและเผยแพร่ข่าวใหม่"}
              </h2>
              {editingNews && (
                <button
                  onClick={handleCancelEdit}
                  className="flex items-center gap-1 text-xs text-rose-400 hover:text-rose-300 font-mono transition-colors cursor-pointer"
                >
                  <XCircle size={14} /> ยกเลิก
                </button>
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-2 flex items-center gap-2 uppercase tracking-wide">
                  <FileText size={14} className="text-cyan-400" /> หัวข้อข่าวสาร / ประกาศ
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="เช่น เปิดรับสมัครทุนการศึกษาอัจฉริยะ..."
                  className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500 transition-colors text-sm font-medium"
                  required
                />
              </div>

              <div className="grid grid-cols-1 gap-5">
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-2 uppercase tracking-wide">หมวดหมู่เนื้อหา</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-cyan-500 transition-colors text-sm font-medium cursor-pointer"
                  >
                    <option value="news">ข่าวประชาสัมพันธ์ทั่วไป</option>
                    <option value="announcement">ประกาศสำคัญวิทยาลัย</option>
                    <option value="procurement">ข่าวจัดซื้อจัดจ้าง</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-2 flex items-center gap-2 uppercase tracking-wide">
                    <Image size={14} className="text-cyan-400" /> URL รูปภาพหน้าปกข่าว
                  </label>
                  <input
                    type="url"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="https://images.unsplash.com/... หรือปล่อยว่าง"
                    className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500 transition-colors font-mono text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 mb-2 uppercase tracking-wide">รายละเอียดเนื้อหาข่าวสารแบบเจาะลึก</label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows={8}
                  placeholder="พิมพ์คำอธิบายหรือเนื้อหาข่าวเต็มๆ ที่นี่..."
                  className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500 transition-colors resize-none text-sm font-normal leading-relaxed"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold py-3.5 px-4 rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all flex items-center justify-center gap-2 border border-cyan-400/20 disabled:opacity-50 cursor-pointer"
              >
                <PlusCircle size={18} />
                {loading 
                  ? "กำลังบันทึกข้อมูลลงระบบ..." 
                  : editingNews 
                    ? "บันทึกการแก้ไขข้อมูล" 
                    : "อนุมัติและเผยแพร่ข้อมูลลงเว็บ"
                }
              </button>
            </form>
          </div>

        </div>

      </div>
    </div>
  );
}