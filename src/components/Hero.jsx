import { ChevronDown, ArrowRight, Sparkles, Circle } from "lucide-react";
import { useState, useEffect } from "react";
import SyntaxHighlighter from "react-syntax-highlighter";
import { codeExamples, floatingCards } from "../data/CodeExamples";
import { nightOwl } from "react-syntax-highlighter/dist/esm/styles/hljs";

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [activeTab, setActiveTab] = useState("App.jsx");

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const currentFloatingCards = floatingCards[activeTab];
  const tabs = ["App.jsx", "Hero.jsx", "Navbar.jsx"];

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 sm:pt-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(59,130,246,0.15), transparent 40%)`,
        }}
      ></div>

      <div className="absolute top-20 left-4 sm:left-10 w-48 sm:w-72 h-48 sm:h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-4 sm:right-10 w-64 sm:w-96 h-64 sm:h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="max-w-7xl mx-auto text-center relative w-full">
        <div className="max-w-7xl mx-auto flex flex-col lg:grid lg:grid-cols-5 lg:gap-10 items-center">
          {/* LEFT: Text content */}
          <div className="order-1 lg:col-span-2 text-left space-y-6">
            <div className="inline-flex items-center space-x-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full px-3 py-1.5">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              <span className="text-xs text-gray-300">AI-Powered Code Generation</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Ship code
              <span className="block bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                เร็วขึ้น 10 เท่า
              </span>
            </h1>

            <p className="text-base sm:text-lg text-gray-400 max-w-md">
              CodeFlow AI เขียน ตรวจสอบ และปรับปรุงโค้ด React components ของคุณแบบเรียลไทม์ — เพื่อให้คุณโฟกัสกับการสร้างสรรค์ ไม่ต้องเสียเวลาไปกับโค้ดที่ซ้ำซ้อน
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button className="group flex items-center justify-center space-x-2 bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium px-6 py-3 rounded-lg transition-all duration-200">
                <span>ใช้งานฟรี</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="bg-white/5 hover:bg-white/10 backdrop-blur-sm border border-white/10 text-gray-200 text-sm font-medium px-6 py-3 rounded-lg transition-all duration-200">
                อ่านเพิ่มเติม
              </button>
            </div>
          </div>

          {/* RIGHT: IDE mockup — takes full width of its column */}
          <div className="relative order-2 lg:col-span-3 w-full mt-10 lg:mt-0">
            <div className="relative bg-white/5 backdrop-blur-xl rounded-2xl p-4 shadow-2xl border border-white/10">
              {/* subtle glow behind the card */}
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/20 via-cyan-500/10 to-blue-500/20 rounded-2xl blur-xl -z-10" />

              {/* IDE BOX */}
              <div className="bg-[#0d1117]/80 backdrop-blur-sm rounded-xl overflow-hidden w-full h-[320px] sm:h-[400px] lg:h-[480px] border border-white/10 flex flex-col">
                {/* IDE Header */}
                <div className="flex items-center justify-between px-4 py-3 bg-white/[0.03] border-b border-white/10">
                  <div className="flex items-center space-x-3">
                    <div className="flex space-x-2 items-center">
                      <div className="w-3 h-3 rounded-full bg-red-500/90" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500/90" />
                      <div className="w-3 h-3 rounded-full bg-green-500/90" />
                    </div>
                    <span className="text-sm text-gray-400 font-medium">
                      CodeFlow AI
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="hidden sm:flex items-center space-x-1.5 bg-green-500/10 border border-green-500/20 rounded-full px-2.5 py-1">
                      <Circle className="w-1.5 h-1.5 fill-green-400 text-green-400" />
                      <span className="text-[11px] text-green-400">Connected</span>
                    </div>
                    <ChevronDown className="w-4 h-4 text-gray-500" />
                  </div>
                </div>

                {/* file tabs */}
                <div className="flex space-x-1 px-3 pt-3 overflow-x-auto shrink-0">
                  {tabs.map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-4 py-2 text-sm rounded-t-lg border-b-2 font-mono transition-all duration-200 whitespace-nowrap ${activeTab === tab
                          ? "bg-white/[0.06] text-white border-blue-400"
                          : "text-gray-500 border-transparent hover:text-gray-300 hover:bg-white/[0.03]"
                        }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                {/* Code Content — fills remaining space */}
                <div className="relative flex-1 min-h-0 px-3 pb-3">
                  <div className="h-full rounded-lg overflow-hidden border border-white/5">
                    <SyntaxHighlighter
                      language="javascript"
                      style={nightOwl}
                      showLineNumbers
                      wrapLongLines
                      customStyle={{
                        margin: 0,
                        padding: "16px",
                        borderRadius: "8px",
                        fontSize: "13px",
                        lineHeight: "1.6",
                        height: "100%",
                        background: "transparent",
                      }}
                      lineNumberStyle={{
                        minWidth: "2em",
                        opacity: 0.3,
                        userSelect: "none",
                      }}
                    >
                      {codeExamples[activeTab]}
                    </SyntaxHighlighter>
                  </div>
                </div>
              </div>

              {/* Floating Cards */}
              <div className={`hidden lg:block absolute -bottom-6 -right-6 w-72 ${currentFloatingCards.bgColor} backdrop-blur-xl rounded-xl p-4 border border-white/20 shadow-2xl`}>
                <div className="flex items-center space-x-2 mb-2">
                  <div className={`w-6 h-6 rounded-md ${currentFloatingCards.iconColor} flex items-center justify-center text-sm font-bold`}>
                    {currentFloatingCards.icon}
                  </div>
                  <span className={`text-sm font-semibold ${currentFloatingCards.textColor}`}>
                    {currentFloatingCards.title}
                  </span>
                </div>

                <div className={`text-sm text-left ${currentFloatingCards.textColor} opacity-90`}>
                  {currentFloatingCards.content}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;