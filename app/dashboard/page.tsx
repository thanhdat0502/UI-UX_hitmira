"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Menu,
  Bell,
  Search,
  Sparkles,
  Image as ImageIcon,
  FileText,
  Film,
  Mic,
  Send,
} from "lucide-react";

export default function DashboardPage() {
  const [inputValue, setInputValue] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputValue(e.target.value);
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height =
        textareaRef.current.scrollHeight + "px";
    }
  };

  return (
    <main className="flex-1 flex flex-col h-full relative">
      {/* TopAppBar */}
      <header className="h-16 flex items-center justify-between px-gutter glass-panel sticky top-0 z-40 border-b border-white/20">
        {/* Mobile Menu Toggle (hidden on desktop) */}
        <button className="md:hidden text-primary p-2">
          <Menu className="w-6 h-6" />
        </button>
        {/* Center/Left Area */}
        <div className="flex items-center gap-3">
          <img
            alt="HIT Logo"
            className="w-8 h-8 rounded-md object-contain"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDU9H5xxaTuMBlUbf1_eItcKWXQeM1a5HutBwpPBN7YKsII697ZrQjoU6D2lJ0eE3N3LuFKZnvJ9QjLiIgR5Pjn3zwkG-rbTzOJiHss6SqfbH5nSPjYbXxE6hwOa9-F25PYRxIrYTrWlyD9n0HrKInzh3neer0rql5DciGew1o5QdD0fHzqIY31y5JMHJjwuu6CV8SER_DbFED8tVEsvfn49DeQaWQj5zqjhwLwqhpDjByXzmgFmQV1f8BiC9gC2txXXIgjtNdTUL0"
          />
          <div className="flex flex-col">
            <h1 className="font-headline-md text-headline-md font-black text-primary">
              HIT MIRA
            </h1>
          </div>
          <div className="flex items-center gap-1.5 ml-4 bg-surface-container-low px-3 py-1 rounded-full border border-surface-container-high">
            <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></span>
            <span className="font-label-sm text-label-sm text-secondary">
              AI Online
            </span>
          </div>
        </div>
        {/* Trailing Actions */}
        <div className="flex items-center gap-4">
          <button className="text-on-surface-variant hover:text-primary transition-colors">
            <Bell className="w-6 h-6" />
          </button>
          <img
            alt="Profile"
            className="w-9 h-9 rounded-full object-cover border-2 border-surface-container-highest shadow-sm"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDbg3oU2OMpClQ-TtChEZK81sSp8ZbiP966TVpuKVkEqvWRAEnmVzuOIQLDhM5Ikk7wM68XJ23gwB_ogvXlL63Sm3AtHpqoxhv1Uj8GXcC9MOj3sRu3wDTAlCnmZspFKKTFk_9Q3tM7W54MCUGEe7ubFD8TCN-y-btYosEsASyTynadiNZoYbM-_Ry9rQEnWm_sxi-aeghn2u35_a9AXhGKqPK-SIN1P2PbWCnpR5dlGtYrcepYhWhg3SXlR9Ac0Yx0KapPGk3_kio"
          />
        </div>
      </header>
      {/* Chat Canvas */}
      <div className="flex-1 overflow-y-auto px-4 md:px-8 py-6 flex justify-center custom-scrollbar">
        <div className="w-full max-w-4xl flex flex-col gap-8 pb-32">
          {/* Date Divider */}
          <div className="flex justify-center my-4">
            <span className="bg-surface-container-high text-on-surface-variant px-4 py-1 rounded-full font-label-sm text-label-sm shadow-sm border border-white">
              Today
            </span>
          </div>
          {/* User Bubble */}
          <div className="flex justify-end w-full group">
            <div className="max-w-[85%] md:max-w-[70%] bg-surface-container-low border border-surface-container-highest text-on-surface rounded-2xl rounded-tr-sm px-5 py-4 shadow-sm hover:-translate-y-0.5 transition-transform duration-200">
              <p className="font-body-md text-body-md">
                Cho tôi xem thông tin về sự kiện HIT Open Day sắp tới?
              </p>
            </div>
          </div>
          {/* AI Bubble (Thinking State) */}
          <div className="flex justify-start w-full gap-4 group">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20 shadow-sm">
              <Sparkles className="text-primary w-4 h-4" />
            </div>
            <div className="max-w-[85%] md:max-w-[70%] glass-panel rounded-2xl rounded-tl-sm px-5 py-4 shadow-md flex flex-col gap-2">
              <div className="flex items-center gap-2 text-primary">
                <Search className="w-4 h-4 ai-pulse" />
                <span className="font-label-md text-label-md font-semibold ai-pulse">
                  Đang truy xuất dữ liệu... Đang tìm kiếm sự kiện...
                </span>
              </div>
              {/* Placeholder for animated loading state */}
              <div className="w-full h-12 bg-surface-container-low rounded-lg animate-pulse border border-surface-container-high mt-2 flex items-center px-4">
                <div className="flex gap-2">
                  <div
                    className="w-2 h-2 rounded-full bg-primary/40 animate-bounce"
                    style={{ animationDelay: "0ms" }}
                  ></div>
                  <div
                    className="w-2 h-2 rounded-full bg-primary/60 animate-bounce"
                    style={{ animationDelay: "150ms" }}
                  ></div>
                  <div
                    className="w-2 h-2 rounded-full bg-primary/80 animate-bounce"
                    style={{ animationDelay: "300ms" }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
          {/* Suggested Chips */}
          <div className="flex justify-center gap-3 flex-wrap mt-4">
            <button className="bg-primary/5 border border-primary/20 text-primary font-label-md text-label-md px-4 py-2 rounded-full hover:bg-primary hover:text-white transition-all duration-200 shadow-sm">
              Quy định tham gia
            </button>
            <button className="bg-primary/5 border border-primary/20 text-primary font-label-md text-label-md px-4 py-2 rounded-full hover:bg-primary hover:text-white transition-all duration-200 shadow-sm">
              Lịch trình sự kiện
            </button>
            <button className="bg-primary/5 border border-primary/20 text-primary font-label-md text-label-md px-4 py-2 rounded-full hover:bg-primary hover:text-white transition-all duration-200 shadow-sm">
              Danh sách diễn giả
            </button>
          </div>
        </div>
      </div>
      {/* Input Area (Fixed Bottom) */}
      <div className="absolute bottom-0 left-0 right-0 p-4 md:p-8 bg-gradient-to-t from-background via-background/90 to-transparent pointer-events-none flex justify-center">
        <div className="w-full max-w-4xl pointer-events-auto">
          <div className="glass-panel rounded-[24px] p-2 shadow-[0_8px_30px_rgb(0,0,0,0.08)] flex flex-col gap-2 border border-surface-container-highest transition-all duration-300 focus-within:shadow-[0_8px_40px_rgba(150,73,0,0.1)] focus-within:border-primary/30">
            <textarea
              ref={textareaRef}
              className="w-full bg-transparent border-none resize-none outline-none focus:ring-0 font-body-md text-body-md text-on-surface px-4 py-3 placeholder:text-outline"
              onChange={handleInput}
              placeholder="Hãy hỏi về nội quy, sự kiện hoặc tải ảnh lên để tìm kiếm..."
              rows={1}
              value={inputValue}
            ></textarea>
            <div className="flex items-center justify-between px-2 pb-1">
              {/* Attachment Tools */}
              <div className="flex items-center gap-1">
                <button
                  className="p-2 text-on-surface-variant hover:text-primary hover:bg-primary/5 rounded-full transition-colors"
                  title="Upload Image"
                >
                  <ImageIcon className="w-5 h-5" />
                </button>
                <button
                  className="p-2 text-on-surface-variant hover:text-primary hover:bg-primary/5 rounded-full transition-colors"
                  title="Upload Document"
                >
                  <FileText className="w-5 h-5" />
                </button>
                <button
                  className="p-2 text-on-surface-variant hover:text-primary hover:bg-primary/5 rounded-full transition-colors"
                  title="Upload Video"
                >
                  <Film className="w-5 h-5" />
                </button>
                <div className="w-[1px] h-5 bg-outline-variant/50 mx-1"></div>
                <button
                  className="p-2 text-on-surface-variant hover:text-primary hover:bg-primary/5 rounded-full transition-colors"
                  title="Voice Input"
                >
                  <Mic className="w-5 h-5" />
                </button>
              </div>
              {/* Send Button */}
              <button
                className={`p-2.5 rounded-full transition-all duration-200 ${
                  inputValue.trim().length > 0
                    ? "bg-primary text-white shadow-md"
                    : "bg-surface-container-highest text-outline"
                } hover:bg-primary hover:text-white`}
              >
                <Send
                  className={`w-5 h-5 ${
                    inputValue.trim().length > 0
                      ? "fill-current text-white"
                      : "fill-current text-outline group-hover:text-white"
                  }`}
                />
              </button>
            </div>
          </div>
          <div className="text-center mt-3">
            <span className="font-label-sm text-label-sm text-outline">
              HIT MIRA can make mistakes. Consider verifying important
              information.
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}
