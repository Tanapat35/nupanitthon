"use server";

import { db } from "../lib/db";
// เปลี่ยนจาก "next-cache" เป็น "next/cache"
import { revalidatePath } from "next/cache";

// 1. READ: ดึงข้อมูลข่าวทั้งหมดมาแสดงผล
export async function getAllNews() {
  try {
    const news = await db.news.findMany({
      orderBy: { createdAt: "desc" },
    });
    return news;
  } catch (error) {
    console.error("ดึงข้อมูลข่าวล้มเหลว:", error);
    return [];
  }
}

// 2. CREATE: เพิ่มข้อมูลข่าวสารใหม่
export async function createNews(formData: FormData) {
  const title = formData.get("title") as string;
  const content = formData.get("content") as string;
  const imageUrl = formData.get("imageUrl") as string;
  const category = formData.get("category") as string;

  if (!title || !content) return { error: "กรุณากรอกหัวข้อและเนื้อหาข่าวด้วยครับ" };

  try {
    await db.news.create({
      data: { title, content, imageUrl, category },
    });
    
    revalidatePath("/");
    revalidatePath("/news");
    return { success: true };
  } catch (error) {
    console.error("เพิ่มข่าวล้มเหลว:", error);
    return { error: "เกิดข้อผิดพลาดในระบบฐานข้อมูล" };
  }
}

// 3. READ SINGLE: ดึงข่าวสารรายชิ้น
export async function getNewsById(id: string) {
  try {
    const newsItem = await db.news.findUnique({
      where: { id },
    });
    return newsItem;
  } catch (error) {
    console.error(`ดึงข้อมูลข่าวรหัส ${id} ล้มเหลว:`, error);
    return null;
  }
}

// 4. UPDATE: แก้ไขข้อมูลข่าวสารที่มีอยู่
export async function updateNews(id: string, formData: FormData) {
  const title = formData.get("title") as string;
  const content = formData.get("content") as string;
  const imageUrl = formData.get("imageUrl") as string;
  const category = formData.get("category") as string;

  if (!title || !content) return { error: "กรุณากรอกหัวข้อและเนื้อหาข่าวด้วยครับ" };

  try {
    await db.news.update({
      where: { id },
      data: { title, content, imageUrl, category },
    });
    
    revalidatePath("/");
    revalidatePath("/news");
    revalidatePath(`/news/${id}`);
    return { success: true };
  } catch (error) {
    console.error("แก้ไขข่าวล้มเหลว:", error);
    return { error: "เกิดข้อผิดพลาดในการบันทึกข้อมูล" };
  }
}

// 5. DELETE: ลบข่าวสารออกจากฐานข้อมูล
export async function deleteNews(id: string) {
  try {
    await db.news.delete({
      where: { id },
    });
    
    revalidatePath("/");
    revalidatePath("/news");
    return { success: true };
  } catch (error) {
    console.error("ลบข่าวล้มเหลว:", error);
    return { error: "เกิดข้อผิดพลาดในการลบข้อมูล" };
  }
}