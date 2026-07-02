import SyntaxHighlighter from "react-syntax-highlighter";
import { nightOwl } from "react-syntax-highlighter/dist/esm/styles/hljs";
import { ChevronDown, Circle } from "lucide-react";

const features = [
  {
    title: "AI เติมโค้ดอัจฉริยะ เรียนรู้จากโค้ดของคุณ",
    description: "ข้อเสนอแนะอัจฉริยะที่ขับเคลื่อนด้วย AI ขั้นสูง ซึ่งเรียนรู้จากโค้ดเบสและสไตล์การเขียนโค้ดของคุณ",
    codeSnippet: `function handleSubmit() {
  // AI suggests next line
  const data = await fetch("/api/submit")
  const result = await data.json()
  // auto-completed by AI
  return result
}`,
    imagePosition: "left",
  },
  {
    title: "การปรับโค้ดอัจฉริยะ",
    description: "ตรวจจับและแก้ไขโค้ดที่ไม่ดีโดยอัตโนมัติ ปรับปรุงประสิทธิภาพ และทำให้โค้ดเบสของคุณสะอาดอยู่เสมอ",
    codeSnippet: `// Before: nested callbacks
function getUser(id, cb) {
  db.find(id, (err, user) => {
    cb(err, user)
  })
}

// AI refactored to async/await
async function getUser(id) {
  return await db.find(id)
}`,
    imagePosition: "right",
  },
  {
    title: "การตรวจจับบั๊กทันที",
    description: "จับบั๊กก่อนที่จะถูกปล่อย ด้วยการวิเคราะห์โค้ดแบบสถิติเชิงเรียลไทม์ที่ขับเคลื่อนด้วย AI",
    codeSnippet: `function divide(a, b) {
  return a / b
  // ⚠ AI Warning:
  // possible division by zero
  // at line 2, add a guard clause
}`,
    imagePosition: "left",
  },
];

const Features = () => {
  return (
    <section id="features" className="py-16 sm:py-20 px-10 sm:px-6 lg:px-8 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <h2 className="text-5xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
            <span className="bg-gradient-to-b from-white to-gray-300 bg-clip-text text-transparent">การพัฒนาที่ครบถ้วนของคุณ</span>
            <br />
            <span className="bg-gradient-to-b from-blue-400 to-cyan-400 bg-clip-text text-transparent">Workflow</span>
          </h2>
        </div>

        <div className="space-y-16 sm:space-y-20 lg:space-y-32">
          {features.map((feature, key) => {
            const isRight = feature.imagePosition === "right";

            return (
              <div
                key={key}
                className={`flex flex-col ${isRight ? "lg:flex-row-reverse" : "lg:flex-row"
                  } items-center gap-10 lg:gap-16`}
              >
                {/* Text Section */}
                <div className="w-full lg:w-2/5 text-left space-y-4">
                  <h3 className="text-2xl sm:text-3xl font-bold text-white">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                {/* Code Section */}
                <div className="w-full lg:w-3/5 relative">
                  <div className="relative bg-white/5 backdrop-blur-xl rounded-2xl p-3 shadow-2xl border border-white/10">
                    {/* subtle glow */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/20 via-cyan-500/10 to-blue-500/20 rounded-2xl blur-xl -z-10" />

                    <div className="bg-[#0d1117]/80 backdrop-blur-sm rounded-xl overflow-hidden border border-white/10">
                      {/* IDE Header */}
                      <div className="flex items-center justify-between px-4 py-3 bg-white/[0.03] border-b border-white/10">
                        <div className="flex items-center space-x-3">
                          <div className="flex space-x-2 items-center">
                            <div className="w-3 h-3 rounded-full bg-red-500/90" />
                            <div className="w-3 h-3 rounded-full bg-yellow-500/90" />
                            <div className="w-3 h-3 rounded-full bg-green-500/90" />
                          </div>
                          <span className="text-gray-400 ml-2 sm:ml-4 text-xs sm:text-sm font-medium">
                            {feature.title}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="hidden sm:flex items-center space-x-1.5 bg-green-500/10 border border-green-500/20 rounded-full px-2.5 py-1">
                            <Circle className="w-1.5 h-1.5 fill-green-400 text-green-400" />
                            <span className="text-[11px] text-green-400">Live</span>
                          </div>
                          <ChevronDown className="w-4 h-4 text-gray-500" />
                        </div>
                      </div>

                      {/* Code Content */}
                      <div className="p-3">
                        <div className="rounded-lg overflow-hidden border border-white/5">
                          <SyntaxHighlighter
                            key={feature.title}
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
                              background: "transparent",
                            }}
                            lineNumberStyle={{
                              minWidth: "2em",
                              opacity: 0.3,
                              userSelect: "none",
                            }}
                          >
                            {feature.codeSnippet}
                          </SyntaxHighlighter>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;