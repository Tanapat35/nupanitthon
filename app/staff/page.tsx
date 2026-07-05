import React from 'react'
import { Users } from 'lucide-react' // ไอคอนสำหรับตกแต่ง

// --- ตัวอย่างข้อมูลสมมติ (Mock Data) ---
// เพิ่มฟิลด์ imageUrl รองรับการใส่ลิงก์รูปภาพตรงๆ แบบที่ต้องการแล้วครับ
const staffList = [
  {
    id: 1,
    name: 'ดร. ธนภัทร แซ่ลิ่ว',
    position: 'ผู้สำเร็จราชการ',
    department: 'ฝ่ายบริหาร',
    // ใส่ URL รูปภาพตัวอย่างจากอินเทอร์เน็ต (เปลี่ยนเป็นลิงก์ของคุณได้เลย)
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTOT0Z4aNaeRPSEbhdfMw-Jb7KC3M8QX1Nl3VnJ4YInoLg0H6QtJLjKSM&s=10',
  },
  {
    id: 2,
    name: 'ดร. 75 บาท',
    position: 'รองผู้อำนวยการฝ่ายบริหารทรัพยากร', // แก้ไขคำผิด "วฝ่าย" -> "ฝ่าย"
    department: 'คณะเทคโนโลยีอุตสาหกรรม',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScnXP1iB3XVeFMS61jYSMMAZDASI9-y53EAeNh8eK2Hg7ryqByfIJ7Szir&s=10',
  },
  {
    id: 3,
    name: 'อาจารย์ หมูปิ้ง',
    position: 'รองผู้อำนวยการฝ่ายกิจการนักเรียน', // แก้ไขคำผิด "หมนวนการ" -> "หมนวยการ"
    department: 'คณะวิศวกรรมศาสตร์',
    imageUrl: 'https://png.pngtree.com/png-clipart/20250609/original/pngtree-thai-grilled-pork-skewers-moo-ping-with-sticky-rice-png-image_21149705.png', // ทดสอบแบบไม่มีรูปภาพ (ระบบจะแสดงตัวอักษรย่อ "อา" ให้แทน)
  },
  {
    id: 4,
    name: 'นางสาว อดิเทพ สุนทรเอกจิต',
    position: 'เจ้าหน้าที่งานทะเบียนนักศึกษา',
    department: 'ฝ่ายวิชาการ',
    imageUrl: 'https://static.thairath.co.th/media/dFQROr7oWzulq5FZUIVRbKeGVJicOCx2W6bqJrPppR4rPjRjQXUL7JBRyYZVts1L8Oh.jpg',
  },
  {
    id: 5,
    name: 'Megamind',
    position: 'ข้าเป็นวายร้ายกฎของผู้ร้าย คือต้องแพ้วันยังค่ำ',
    department: 'กฎของผู้ร้าย คือต้องแพ้วันยังค่ำชะตาชีวิตของเราไม่ได้ถูกกำหนดมาตั้งแต่ต้น... เราเป็นคนเลือกมันเอง',
    imageUrl: 'https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/38623bb6-38f5-455d-96ab-8a5be5956ba9/dgiv4ja-81359bbd-bdeb-42eb-8852-173f7125712a.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi8zODYyM2JiNi0zOGY1LTQ1NWQtOTZhYi04YTViZTU5NTZiYTkvZGdpdjRqYS04MTM1OWJiZC1iZGViLTQyZWItODg1Mi0xNzNmNzEyNTcxMmEucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.yBmAOOzYrCml0tsDRfXQEy9LGAYtQ-DycrWTY5DD0o0', // ทดสอบแบบไม่มีรูปภาพเช่นกัน
  },
];

// --- ส่วนแสดงผลหน้าเว็บ (UI) ---
export default function StaffPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* หัวข้อหน้า */}
        <div className="flex items-center gap-4 mb-10 pb-4 border-b border-gray-200">
          <div className="bg-blue-100 text-blue-900 p-3 rounded-xl shadow-inner">
            <Users size={32} />
          </div>
          <h1 className="text-4xl font-bold text-blue-900">
            บุคลากรวิทยาลัย
          </h1>
        </div>

        {/* ตาราง/การ์ดแสดงรายชื่อ (แบบรองรับ Responsive) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {staffList.map((staff) => (
            <div 
              key={staff.id} 
              className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-shadow duration-300 flex flex-col"
            >
              {/* ส่วนแสดงรูปภาพ */}
              <div className="w-24 h-24 mx-auto mb-6 relative">
                {staff.imageUrl ? (
                  // เคสที่มี URL รูปภาพ: ดึงแท็ก <img> มาแสดงผลตรงๆ
                  <img 
                    src={staff.imageUrl} 
                    alt={staff.name} 
                    className="w-full h-full rounded-full object-cover border-4 border-blue-50 shadow-sm"
                  />
                ) : (
                  // เคสที่ไม่มีรูปภาพ (imageUrl ว่าง): แสดงตัวย่อแทนแบบเดิม
                  <div className="w-full h-full bg-gray-200 rounded-full flex items-center justify-center text-gray-400 font-bold text-xl border-4 border-blue-50">
                    <span>{staff.name.substring(0, 2)}</span>
                  </div>
                )}
              </div>

              {/* ข้อมูลบุคลากร */}
              <div className="text-center flex-grow">
                <h2 className="text-xl font-semibold text-gray-900 mb-1 leading-tight">
                  {staff.name}
                </h2>
                <p className="text-sm font-medium text-blue-800 mb-3 bg-blue-50 inline-block px-3 py-1 rounded-full">
                  {staff.position}
                </p>
                <p className="text-gray-600 text-sm">
                  {staff.department}
                </p>
              </div>

              {/* ปุ่มดูข้อมูลเพิ่มเติม */}
              <div className="mt-6 border-t pt-4">
                <button className="w-full text-center text-sm font-medium text-blue-900 bg-blue-50 py-2.5 rounded-lg hover:bg-blue-100 transition">
                  ดูประวัติการศึกษาและผลงาน
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* ข้อความกรณีไม่พบข้อมูล */}
        {staffList.length === 0 && (
          <div className="text-center text-gray-500 py-16 bg-white rounded-2xl shadow-inner border">
            ยังไม่มีข้อมูลบุคลากรในระบบ
          </div>
        )}

      </div>
    </div>
  )
}