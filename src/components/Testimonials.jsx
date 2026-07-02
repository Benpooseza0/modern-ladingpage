import { Quote } from "lucide-react";
import { useState } from "react";

const testimonials = [
  {
    name: "อนันต์ ศรีวงศ์",
    role: "หัวหน้าทีมพัฒนา",
    image: "https://plus.unsplash.com/premium_photo-1689568126014-06fea9d5d341?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    content: "แพลตฟอร์มนี้ช่วยให้ทีมของเราสามารถเขียนโค้ดได้เร็วขึ้นและลดข้อผิดพลาดลงอย่างมาก",
  },
  {
    name: "กมลวรรณ พิพัฒน์",
    role: "นักออกแบบระบบ",
    image: "https://plus.unsplash.com/premium_photo-1690407617542-2f210cf20d7e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    content: "AI ที่นี่ช่วยแนะนำโค้ดได้ตรงจุด ทำให้การทำงานประหยัดเวลาและมีคุณภาพมากขึ้น",
  },
  {
    name: "วิชัย แสงทอง",
    role: "นักพัฒนาซอฟต์แวร์",
    image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    content: "การตรวจจับบั๊กแบบเรียลไทม์ช่วยให้เรามั่นใจว่าโค้ดที่ปล่อยออกไปมีคุณภาพสูงและปลอดภัย",
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-16 sm:py-20 px-10 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 sm:gap-12 lg:gap-16">
          {/* Left side - header */}
          <div className="lg:w-1/2 w-full text-center lg:text-left lg:sticky lg:top-24">
            <h2 className="text-5xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
              <span className="bg-gradient-to-b from-white to-gray-300 bg-clip-text text-transparent">
                นักพัฒนาบอกเป็น
              </span>
              <br />
              <span className="bg-gradient-to-b from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                เสียงเดียวกัน
              </span>
            </h2>
            <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0">
              เครื่องมือ AI ที่ครบวงจรสำหรับการสร้างและปรับใช้แอป ทุกอย่างที่คุณต้องการในการพัฒนาแอป ด้วยพลัง AI
            </p>
          </div>

          {/* Right Side - testimonials */}
          <div className="lg:w-1/2 w-full">
            <div className="space-y-6 sm:space-y-8">
              {testimonials.map((testimonial, key) => (
                <div
                  key={key}
                  className="bg-slate-900/50 p-4 sm:p-6 backdrop-blur-sm border border-slate-800 rounded-xl sm:rounded-2xl transition-all duration-300 hover:border-slate-700 hover:bg-slate-900/70"
                >
                  <div className="flex items-start space-x-3 sm:space-x-4">
                    <div className="shrink-0">
                      <Quote className="w-7 h-7 sm:w-9 sm:h-9 text-blue-400/40 fill-blue-400/40" />
                    </div>
                    <div className="flex-grow min-w-0">
                      <p className="text-white text-base sm:text-lg leading-relaxed mb-4 sm:mb-5">
                        {testimonial.content}
                      </p>
                      <div className="flex items-center space-x-3 sm:space-x-4">
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover border border-white/10"
                        />
                        <div>
                          <h4 className="font-semibold text-white text-sm sm:text-base">
                            {testimonial.name}
                          </h4>
                          <p className="text-xs sm:text-sm text-gray-400">
                            {testimonial.role}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;