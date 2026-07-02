export const codeExamples = {
    "App.jsx": `
        import { useState } from "react";
        import { CodeFlow } From "@codeflow/ai"

        function App() {
        const [code, setCode] = useState("");

        const handleAICompletion = async () => {
            const  suggestion = await CodeFlow.complete(code)
            setCode(suggestion)
            };

            return (
                <div className="app">
                <CodeEditor
                    onChange={setCoded}
                    onAI={handleAICompletion}
                />
                </div>
            );
        }
    `,
    "Hero.jsx": `
        import { useState } from "react";
        import { CodeFlow } From "@codeflow/ai"

        function App() {
        const [code, setCode] = useState("");

        const handleAICompletion = async () => {
            const  suggestion = await CodeFlow.complete(code)
            setCode(suggestion)
            };

            return (
                <div className="app">
                <CodeEditor
                    onChange={setCoded}
                    onAI={handleAICompletion}
                />
                </div>
            );
        }
    `,
    "Navbar.jsx": `
        import { useState } from "react";
        import { CodeFlow } From "@codeflow/ai"

        function App() {
        const [code, setCode] = useState("");

        const handleAICompletion = async () => {
            const  suggestion = await CodeFlow.complete(code)
            setCode(suggestion)
            };

            return (
                <div className="app">
                <CodeEditor
                    onChange={setCoded}
                    onAI={handleAICompletion}
                />
                </div>
            );
        }
    `,
}

export const floatingCards = {
    "App.jsx": {
        bgColor: "bg-blue-500/20",
        iconColor: "text-blue-400",
        textColor: "text-blue-200",
        contentColor: "text-blue-300",
        icon: "🤖",
        title: "Smart Completion",
        content: "เอฟเฟกต์โค้ดที่ขับเคลื่อนด้วย AI ถูกสร้างขึ้นโดยอัตโนมัติ",
    },
    "Hero.jsx": {
        bgColor: "bg-cyan-500/20",
        iconColor: "text-cyan-400",
        textColor: "text-cyan-200",
        contentColor: "text-cyan-300",
        icon: "♾️",
        title: "Auto Animation",
        content: "เอฟเฟกต์การพิมพ์แบบไดนามิกถูกสร้างขึ้นโดยอัตโนมัติ",
    },
    "Navbar.jsx": {
        bgColor: "bg-purple-500/20",
        iconColor: "text-purple-400",
        textColor: "text-purple-200",
        contentColor: "text-purple-300",
        icon: "🧠",
        title: "Smart Search",
        content: "การค้นหาโค้ดอย่างชาญฉลาดทั่วทั้งโปรเจ็กต์ของคุณ",
    },
}