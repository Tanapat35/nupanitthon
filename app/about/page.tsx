import React from 'react'
import { ShieldAlert, Brain, Zap, Trophy } from 'lucide-react' // ไอคอนเพิ่มความเบียว

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-955 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-950 via-slate-900 to-black text-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-slate-900/80 backdrop-blur-md p-8 rounded-3xl shadow-2xl border-2 border-blue-500/30 ring-1 ring-blue-500/10">
        
        {/* หัวข้อสุดอลังการ */}
        <div className="text-center mb-10 border-b border-blue-500/20 pb-6">
          <div className="inline-flex p-4 bg-blue-600/20 rounded-full text-blue-400 mb-4 animate-pulse">
            <Brain size={48} />
          </div>
          <h1 className="text-4xl md:text-5xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-500 uppercase">
            สถาบันวิจัยและมหาวิทยาลัยเมกะมายด์
          </h1>
          <p className="text-blue-300 font-mono text-sm mt-2 tracking-widest uppercase">
            [ พิกัดรังลับ: ความคิดสร้างสรรค์ขั้นสุดยอด ]
          </p>
        </div>
        
        <div className="space-y-8 leading-relaxed">
          
          {/* ส่วนเกริ่นนำบทประพันธ์ระดับอัจฉริยะ */}
          <div className="bg-blue-950/40 p-6 rounded-2xl border border-blue-500/20">
            <p className="text-lg text-blue-100 italic font-medium text-center">
              "ความแตกต่างระหว่างโรงเรียนธรรมดา... กับสถาบันของยอดอัจฉริยะน่ะเหรอ? 
              มันคือ <span className="text-cyan-400 font-bold text-xl not-italic underline decoration-wavy">การเปิดตัว (PRESENTATION!)</span> ยังไงล่ะ!"
            </p>
            <p className="text-right text-sm text-blue-400 mt-2">— สภาผู้พิทักษ์หัวใจสีฟ้า</p>
          </div>

          <p className="text-gray-300">
            ยินดีต้อนรับพวกเจ้ามนุษย์ผู้หิวกระหายความรู้! วิทยาลัยแห่งนี้ไม่ได้ถูกสร้างขึ้นมาเพื่อสอนให้พวกเจ้าเดินตามเส้นทางเดิมๆ 
            แต่เราคือเบ้าหลอมที่จะเปลี่ยนคนธรรมดาให้กลายเป็น <span className="text-purple-400 font-semibold">"อัจฉริยะผู้อยู่เหนือกฎเกณฑ์"</span> 
            เราไม่ได้เน้นแค่การทำข้อสอบ... แต่เราเน้นการสร้างนวัตกรรมระดับเขย่าโลกด้วยเทคโนโลยีและสไตล์ที่ไม่มีใครเลียนแบบได้!
          </p>
          
          {/* วิสัยทัศน์สุดปั่น */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <div className="p-5 bg-gradient-to-br from-slate-800 to-blue-950 rounded-xl border border-cyan-500/20">
              <div className="flex items-center gap-2 text-cyan-400 font-bold text-lg mb-2">
                <Zap size={20} />
                <h3>วิสัยทัศน์ (Vision)</h3>
              </div>
              <p className="text-gray-400 text-sm">
                "สร้างสรรค์พิมพ์เขียวแห่งอนาคต ถล่มความน่าเบื่อด้วยลำแสงเลเซอร์แห่งปัญญา 
                และยึดครองอันดับหนึ่งด้านเทคโนโลยีด้วยความเท่ระดับจักรวาล!"
              </p>
            </div>

            <div className="p-5 bg-gradient-to-br from-slate-800 to-purple-950 rounded-xl border border-purple-500/20">
              <div className="flex items-center gap-2 text-purple-400 font-bold text-lg mb-2">
                <ShieldAlert size={20} />
                <h3>พันธกิจ (Mission)</h3>
              </div>
              <p className="text-gray-400 text-sm">
                ฝึกฝนเหล่านักศึกษาให้เชี่ยวชาญการเขียนโค้ดและการสร้างหุ่นยนต์กลไกชั้นสูง 
                เพื่อไปต่อกรกับความล้าหลังของระบบเก่าๆ โดยเน้นการลงมือปฏิบัติจริงแบบระเบิดภูเขาเผากระท่อม (หมายถึงโค้ดแรงทะลุปรอทนะ)
              </p>
            </div>
          </div>

          {/* ประวัติความเป็นมา */}
          <div className="mt-8">
            <h2 className="text-2xl font-bold text-blue-400 mb-3 flex items-center gap-2">
              <Trophy size={24} /> ประวัติศาสตร์แห่งความรุ่งโรจน์
            </h2>
            <p className="text-gray-300">
              วิทยาลัยนี้ถูกสถาปนาขึ้นในค่ำคืนที่พายุสายฟ้าโหมกระหน่ำ (และระบบเซิร์ฟเวอร์หลักเกิดล่มพอดี) 
              โดยกลุ่มผู้พัฒนาที่เบื่อหน่ายกับหน้าเว็บ 404 ของโลกใบเดิม เราจึงรวมตัวกันสร้างรังลับแห่งนี้ขึ้นมาเพื่อปฏิวัติการศึกษา 
              จากห้องแล็บใต้ดินเล็กๆ สู่มหาอำนาจแห่งการเรียนรู้ที่พร้อมจะส่งออกเหล่านักศึกษาและบุคลากรขั้นเทพไปป่วนวงการอุตสาหกรรมทั่วโลก!
            </p>
          </div>

          {/* คำเตือนทิ้งท้าย */}
          <div className="text-center text-xs text-blue-500/60 font-mono mt-12 pt-4 border-t border-blue-500/10">
            คำเตือน: โปรดระวังหุ่นยนต์แมงมุมสแกนโค้ดขณะเดินในสถาบัน. การไม่ส่งการบ้านอาจทำให้คุณถูกขังในมิติควอนตัมชั่วคราว.
          </div>

        </div>
      </div>
    </div>
  )
}