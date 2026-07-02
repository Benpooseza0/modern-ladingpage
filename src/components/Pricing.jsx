import { Star, Check } from "lucide-react";

const plans = [
  {
    name: "เริ่มต้น",
    price: "29.99",
    description: "เหมาะสำหรับบุคคลทั่วไปและทีมเล็ก",
    features: [
      "สมาชิกทีมได้สูงสุด 5 คน",
      "พื้นที่เก็บข้อมูล 10GB",
      "การวิเคราะห์พื้นฐาน",
      "การสนับสนุนทางอีเมล",
      "การเข้าถึง API",
      "แอปพลิเคชันบนมือถือ",
    ],
    mostPopular: false,
  },
  {
    name: "โปร",
    price: "59.99",
    description: "สำหรับทีมที่ต้องการเครื่องมือขั้นสูง",
    features: [
      "สมาชิกทีมได้สูงสุด 20 คน",
      "พื้นที่เก็บข้อมูล 100GB",
      "การวิเคราะห์ขั้นสูง",
      "การสนับสนุนทางอีเมลและแชทแบบเร่งด่วน",
      "การเข้าถึง API + Webhooks",
      "แอปพลิเคชันบนเดสก์ท็อปและมือถือ",
      "ธีมปรับแต่งเอง",
    ],
    mostPopular: true,
  },
  {
    name: "องค์กร",
    price: "199.99",
    description: "โซลูชันครบวงจรสำหรับองค์กรขนาดใหญ่",
    features: [
      "สมาชิกทีมไม่จำกัด",
      "พื้นที่เก็บข้อมูลไม่จำกัด",
      "การวิเคราะห์ด้วย AI",
      "การสนับสนุนตลอด 24/7",
      "ระบบ Single Sign-On (SSO)",
      "การเชื่อมต่อแบบกำหนดเอง",
      "รองรับการติดตั้งภายในองค์กร (On-premise)",
    ],
    mostPopular: false,
  },
];


const Pricing = () => {
  return (
    <section id="pricing" className="py-16 sm:py-20 px-10 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <h2 className="text-5xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
            <span className="bg-gradient-to-b from-white to-gray-300 bg-clip-text text-transparent">
              แผนราคาแบบง่ายและโปร่งใส
            </span>
            <br />
            <span className="bg-gradient-to-b from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              แพ็กเกจที่ตรงใจคุณ ทดลองฟรีก่อนตัดสินใจ
            </span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto">
            พร้อมทดลองฟรี 14 วัน
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-6">
          {plans.map((plan, key) => {
            return (
              <div
                key={key}
                className={`relative bg-slate-900/50 backdrop-blur-sm border rounded-xl sm:rounded-2xl p-6 sm:p-8 transition-all duration-300 overflow-visible group flex flex-col h-full
                  ${plan.mostPopular
                    ? "border-blue-500 shadow-2xl shadow-blue-500/20 lg:scale-105"
                    : "border-slate-800 hover:border-slate-700"
                  }`}
              >
                {plan.mostPopular && (
                  <div className="absolute -top-2 sm:-top-3 left-1/2 transform -translate-x-1/2 z-10">
                    <div className="flex items-center space-x-1 px-3 sm:px-4 py-1 sm:py-1.5 bg-gradient-to-b from-blue-500 to-cyan-500 rounded-full text-xs sm:text-sm font-semibold shadow-lg">
                      <Star className="w-3 h-3 fill-white" />
                      <span>ยอดนิยม</span>
                    </div>
                  </div>
                )}

                <div className="text-center mb-6 sm:mb-8">
                  <h3 className="text-xl sm:text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-gray-400 text-xs sm:text-sm mb-3 sm:mb-4">
                    {plan.description}
                  </p>
                  <div className="flex items-baseline justify-center">
                    <span className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                      ${plan.price}
                    </span>
                    <span className="text-gray-400 ml-1 sm:ml-2 text-sm sm:text-base">
                      /month
                    </span>
                  </div>
                </div>

                {/* Feature List */}
                <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-8 flex-1">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start space-x-3">
                      <Check className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400 shrink-0 mt-0.5" />
                      <span className="text-gray-300 text-sm sm:text-base">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  className={`w-full py-2.5 sm:py-3 rounded-lg font-medium text-sm sm:text-base transition-all duration-200 ${plan.mostPopular
                    ? "bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:opacity-90"
                    : "bg-white/5 border border-white/10 text-gray-200 hover:bg-white/10"
                    }`}
                >
                  ซื้อเลย
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Pricing;