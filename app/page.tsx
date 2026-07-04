import React from "react";
import Link from "next/link";
import { LogIn, LayoutDashboard, Search, Image as ImageIcon, User } from "lucide-react";

export default function Home() {
  const screens = [
    { name: "Đăng nhập", path: "/login", icon: <LogIn className="w-6 h-6" />, desc: "Màn hình đăng nhập hệ thống" },
    { name: "Dashboard Chat", path: "/dashboard", icon: <LayoutDashboard className="w-6 h-6" />, desc: "Màn hình trò chuyện chính với AI" },
    { name: "Kết quả truy xuất", path: "/search", icon: <Search className="w-6 h-6" />, desc: "Màn hình tìm kiếm và tra cứu tài liệu" },
    { name: "Xem trước Media", path: "/media", icon: <ImageIcon className="w-6 h-6" />, desc: "Màn hình hiển thị chi tiết hình ảnh/video" },
    { name: "Hồ sơ cá nhân", path: "/profile", icon: <User className="w-6 h-6" />, desc: "Màn hình quản lý tài khoản và lịch sử" }
  ];

  return (
    <div className="min-h-screen bg-background p-8 font-body-md flex flex-col items-center justify-center">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-headline-xl font-headline-xl font-bold text-primary mb-4">
            HIT MIRA Navigation Hub
          </h1>
          <p className="text-body-lg text-secondary">
            Danh sách các màn hình giao diện đã được lập trình hoàn thiện
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {screens.map((screen) => (
            <Link
              key={screen.path}
              href={screen.path}
              className="group bg-surface-container-lowest border border-outline-variant p-6 rounded-2xl hover:border-primary transition-all shadow-sm hover:shadow-md flex flex-col items-start gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                {screen.icon}
              </div>
              <div>
                <h2 className="text-headline-md font-headline-md text-on-surface mb-2 group-hover:text-primary transition-colors">
                  {screen.name}
                </h2>
                <p className="text-body-md text-secondary">
                  {screen.desc}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
