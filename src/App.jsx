import { useState } from "react"


function App() {

  const [text, setText] = useState("")



  return (
    <>
        <div className="min-h-screen bg-white flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-[500px] bg-white border border-[#bfdbfe] rounded-2xl p-8 shadow-sm">
        {/* Title */}
        <h1 className="text-[28px] font-bold text-[#0f2547] text-center mb-6 tracking-tight">
          Word &amp; Character Counter
        </h1>

        {/* Textarea */}
        <div className="mb-6">
          <textarea
            value={text}
            onChange={(e)=>setText(e.target.value)}
            rows={4}
            className="w-full border border-[#60a5fa] rounded-xl p-4 text-[18px] text-[#111827] resize-y focus:outline-none focus:ring-2 focus:ring-[#2563eb]/30"
          />
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-[#eff6ff] rounded-xl py-4 px-6 text-center">
            <span className="text-[18px] font-bold text-[#111827]">
              Words: <span className="text-[#2563eb]">{text.trim().length}</span>
            </span>
          </div>
          <div className="bg-[#eff6ff] rounded-xl py-4 px-6 text-center">
            <span className="text-[18px] font-bold text-[#111827]">
              Characters: <span className="text-[#2563eb]">{text ? text.trim().split(" ").length : 0}</span>
            </span>
          </div>
        </div>

        {/* Clear Button */}
        <div className="flex justify-center">
          <button
            type="button"
            className="bg-[#1d70d6] hover:bg-[#155cb3] text-white font-semibold text-[16px] px-9 py-3 rounded-xl transition-colors"
            onClick={()=>setText("")}
          >
            Clear
          </button>
        </div>
      </div>
    </div>
    </>
  )
}

export default App
