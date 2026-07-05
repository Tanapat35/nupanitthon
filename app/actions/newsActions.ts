"use server";

import { supabase } from "../lib/supabase";
import { revalidatePath } from "next/cache";

// ============================================================
// 1. READ ALL: ดึงข่าวสารทั้งหมดเรียงตามวันที่ใหม่สุดก่อน
// ============================================================
export async function getAllNews() {
  try {
    const { data, error } = await supabase
      .from("news")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;
    return data ?? [];
  } catch (error) {
    console.error("ดึงข้อมูลข่าวล้มเหลว:", error);
    return [];
  }
}

// ============================================================
// 2. READ SINGLE: ดึงข่าวสารรายชิ้น
// ============================================================
export async function getNewsById(id: string) {
  try {
    const { data, error } = await supabase
      .from("news")
      .select("*")
      .eq("id", id)
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error(`ดึงข้อมูลข่าวรหัส ${id} ล้มเหลว:`, error);
    return null;
  }
}

// ============================================================
// 3. CREATE: เพิ่มข่าวสารใหม่ (รองรับ upload รูปภาพไปยัง Supabase Storage)
// ============================================================
export async function createNews(formData: FormData) {
  const title = formData.get("title") as string;
  const content = formData.get("content") as string;
  const imageUrlInput = formData.get("imageUrl") as string;
  const category = formData.get("category") as string;
  const imageFile = formData.get("imageFile") as File | null;

  if (!title || !content) return { error: "กรุณากรอกหัวข้อและเนื้อหาข่าวด้วยครับ" };

  let image_url: string | null = imageUrlInput || null;

  // อัปโหลดรูปภาพไปยัง Supabase Storage (ถ้ามีไฟล์)
  if (imageFile && imageFile.size > 0) {
    const fileExt = imageFile.name.split(".").pop();
    const fileName = `news-${Date.now()}.${fileExt}`;
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from("uploads")
      .upload(fileName, imageFile, { upsert: false });

    if (uploadError) {
      console.error("อัปโหลดรูปภาพล้มเหลว:", uploadError);
      return { error: "อัปโหลดรูปภาพไม่สำเร็จ: " + uploadError.message };
    }

    const { data: publicUrlData } = supabase.storage
      .from("uploads")
      .getPublicUrl(uploadData.path);
    image_url = publicUrlData.publicUrl;
  }

  try {
    const { error } = await supabase
      .from("news")
      .insert({ title, content, image_url, category });

    if (error) throw error;

    revalidatePath("/");
    revalidatePath("/news");
    return { success: true };
  } catch (error) {
    console.error("เพิ่มข่าวล้มเหลว:", error);
    return { error: "เกิดข้อผิดพลาดในระบบฐานข้อมูล" };
  }
}

// ============================================================
// 4. UPDATE: แก้ไขข้อมูลข่าวสารที่มีอยู่
// ============================================================
export async function updateNews(id: string, formData: FormData) {
  const title = formData.get("title") as string;
  const content = formData.get("content") as string;
  const imageUrlInput = formData.get("imageUrl") as string;
  const category = formData.get("category") as string;
  const imageFile = formData.get("imageFile") as File | null;

  if (!title || !content) return { error: "กรุณากรอกหัวข้อและเนื้อหาข่าวด้วยครับ" };

  let image_url: string | null = imageUrlInput || null;

  // อัปโหลดรูปภาพใหม่ถ้ามีการเลือกไฟล์
  if (imageFile && imageFile.size > 0) {
    const fileExt = imageFile.name.split(".").pop();
    const fileName = `news-${Date.now()}.${fileExt}`;
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from("uploads")
      .upload(fileName, imageFile, { upsert: false });

    if (uploadError) {
      return { error: "อัปโหลดรูปภาพไม่สำเร็จ: " + uploadError.message };
    }

    const { data: publicUrlData } = supabase.storage
      .from("uploads")
      .getPublicUrl(uploadData.path);
    image_url = publicUrlData.publicUrl;
  }

  try {
    const { error } = await supabase
      .from("news")
      .update({ title, content, image_url, category })
      .eq("id", id);

    if (error) throw error;

    revalidatePath("/");
    revalidatePath("/news");
    revalidatePath(`/news/${id}`);
    return { success: true };
  } catch (error) {
    console.error("แก้ไขข่าวล้มเหลว:", error);
    return { error: "เกิดข้อผิดพลาดในการบันทึกข้อมูล" };
  }
}

// ============================================================
// 5. DELETE: ลบข่าวสารออกจากฐานข้อมูล
// ============================================================
export async function deleteNews(id: string) {
  try {
    const { error } = await supabase
      .from("news")
      .delete()
      .eq("id", id);

    if (error) throw error;

    revalidatePath("/");
    revalidatePath("/news");
    return { success: true };
  } catch (error) {
    console.error("ลบข่าวล้มเหลว:", error);
    return { error: "เกิดข้อผิดพลาดในการลบข้อมูล" };
  }
}
