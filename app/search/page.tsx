import React from "react";
import {
  Search,
  Bell,
  History,
  Calendar,
  MapPin,
  Image as ImageIcon,
  Video,
  FileText,
  Eye,
  Download,
  Globe,
  Folder,
  Menu,
} from "lucide-react";

export default function SearchPage() {
  return (
    <>
      {/* TopAppBar */}
      <header className="bg-white/80 backdrop-blur-xl docked full-width top-0 sticky z-40 border-b border-white/20 flat no shadows flex justify-between items-center w-full px-gutter h-16 transition-all duration-200">
        <div className="flex items-center space-x-4">
          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-primary p-2">
            <Menu className="w-6 h-6" />
          </button>
          <img
            alt="HIT Logo"
            className="h-8 w-auto object-contain hidden md:block"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDU9H5xxaTuMBlUbf1_eItcKWXQeM1a5HutBwpPBN7YKsII697ZrQjoU6D2lJ0eE3N3LuFKZnvJ9QjLiIgR5Pjn3zwkG-rbTzOJiHss6SqfbH5nSPjYbXxE6hwOa9-F25PYRxIrYTrWlyD9n0HrKInzh3neer0rql5DciGew1o5QdD0fHzqIY31y5JMHJjwuu6CV8SER_DbFED8tVEsvfn49DeQaWQj5zqjhwLwqhpDjByXzmgFmQV1f8BiC9gC2txXXIgjtNdTUL0"
          />
        </div>
        <div className="flex-1 max-w-xl mx-8 hidden md:block">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant w-5 h-5" />
            <input
              className="w-full bg-surface-container/50 border border-outline-variant/30 rounded-full py-2 pl-10 pr-4 font-body-md text-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
              placeholder="Search academic resources..."
              type="text"
            />
          </div>
        </div>
        <div className="flex items-center space-x-4 text-on-surface-variant">
          <button className="p-2 rounded-full hover:bg-primary/10 hover:text-primary transition-colors">
            <Bell className="w-6 h-6" />
          </button>
          <button className="p-2 rounded-full hover:bg-primary/10 hover:text-primary transition-colors">
            <History className="w-6 h-6" />
          </button>
          <img
            alt="User profile"
            className="w-8 h-8 rounded-full border border-outline-variant object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1QOWJkQT7JCqAxuhQ2Mv4P7KjxBPfINxk5k2w_SMtNPTwdjQi6QiHKJM__-yktpHyCqEHUZx-sFhmiEB-Odd91aR3ZWUymgDZa9z-k3pX8fsmV0rnQsnOXTzxg8Pog3khFNLta0Fvoen-YXALJeuw8AEk_4mobM9H7R81DRJ4bIFUkfU8tlJHu5iuOfjzU6WUbYfNuRAYPlZCT4YTRNF6lSPFCC6IqXxHPed2YZH-yk3FD3ISKqm60GThpjtyMpweZLXHAs31Axo"
          />
        </div>
      </header>

      {/* Canvas Area */}
      <main className="flex-1 overflow-y-auto px-10 py-10 pb-24">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-gutter">
          {/* Left Main View */}
          <div className="md:col-span-8 flex flex-col space-y-6">
            {/* Large Event Card */}
            <div className="glass-panel rounded-xl overflow-hidden flex flex-col group hover:-translate-y-1 transition-transform duration-300">
              <div className="h-48 w-full relative overflow-hidden bg-surface-container">
                <img
                  alt="Event Banner"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBSeglPEWLdjAS8_XM1YD9X3g_3lVpTBOYlYzkQRhPiZGnqMCqmbFEDRGCriqVNrbxabEIi-aqRtKt-ddmeomYYPH-RX_8jAsZB19gYMy2x-3TLeb67HAUQ_xnqzSGLgZuWUaALt5vT12qbRLFC0tyt_96sGjrNf0KKKv6gMhnbdc0JbewgRDGDrhG1Zr6Hc2st2iakBtZSvWRh5WAnveWROQzjS26o2bqzhpOAqXuOFONO2NLiFxWzTe9nRoPG_r-iHV9K8xkgXy0"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full border border-white/50 flex items-center space-x-1">
                  <Calendar className="w-4 h-4 text-primary" />
                  <span className="font-label-sm text-label-sm text-on-surface">
                    Sự kiện thường niên
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h1 className="font-headline-lg text-headline-lg text-on-surface mb-2">
                  HIT Open Day 2025
                </h1>
                <div className="flex items-center space-x-6 mb-4 text-on-surface-variant font-body-md text-body-md">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-5 h-5" />
                    <span>15/03/2025</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-5 h-5" />
                    <span>Hội trường A1</span>
                  </div>
                </div>
                <p className="font-body-lg text-body-lg text-on-surface mb-6 leading-relaxed">
                  Sự kiện thường niên lớn nhất của Câu lạc bộ Tin học HIT, quy
                  tụ hàng trăm sinh viên đam mê công nghệ. Nơi giới thiệu các dự
                  án nổi bật, định hướng học tập và cơ hội kết nối với các
                  doanh nghiệp IT hàng đầu.
                </p>
                <div className="flex space-x-4 border-t border-outline-variant/30 pt-4">
                  <div className="flex flex-col">
                    <span className="font-label-md text-label-md text-on-surface-variant">
                      Hình ảnh
                    </span>
                    <span className="font-headline-md text-headline-md font-semibold text-primary">
                      24
                    </span>
                  </div>
                  <div className="w-px bg-outline-variant/30"></div>
                  <div className="flex flex-col">
                    <span className="font-label-md text-label-md text-on-surface-variant">
                      Video
                    </span>
                    <span className="font-headline-md text-headline-md font-semibold text-primary">
                      5
                    </span>
                  </div>
                  <div className="w-px bg-outline-variant/30"></div>
                  <div className="flex flex-col">
                    <span className="font-label-md text-label-md text-on-surface-variant">
                      Tài liệu
                    </span>
                    <span className="font-headline-md text-headline-md font-semibold text-primary">
                      2
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Multimodal Tabs */}
            <div className="flex space-x-2 border-b border-outline-variant/30 pb-2 overflow-x-auto no-scrollbar">
              <button className="px-4 py-2 rounded-full bg-primary/10 text-primary font-label-md text-label-md border border-primary/20 whitespace-nowrap">
                Tổng quan
              </button>
              <button className="px-4 py-2 rounded-full text-on-surface-variant font-label-md text-label-md hover:bg-surface-container transition-colors whitespace-nowrap">
                Hình ảnh
              </button>
              <button className="px-4 py-2 rounded-full text-on-surface-variant font-label-md text-label-md hover:bg-surface-container transition-colors whitespace-nowrap">
                Video
              </button>
              <button className="px-4 py-2 rounded-full text-on-surface-variant font-label-md text-label-md hover:bg-surface-container transition-colors whitespace-nowrap">
                Tài liệu
              </button>
              <button className="px-4 py-2 rounded-full text-on-surface-variant font-label-md text-label-md hover:bg-surface-container transition-colors whitespace-nowrap">
                Transcript
              </button>
            </div>

            {/* Media Gallery (Grid) */}
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Item 1 */}
              <div className="group relative rounded-lg overflow-hidden border border-outline-variant/30 aspect-video bg-surface-container cursor-pointer">
                <img
                  alt="Gallery Item 1"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1FQjCjcAJ9gZHcDnGX3e_NtTaJ6m97ps84NJir4V1FBkNWIwfLa_ZyXJNmvwld9GoCqwPXoyS2TvsGZpicDy3-HKnBy8ged5kJXsqmsmKGXaxFkBPTaFCFGwAOAs4okPTQNHGIjTh36TpHGD3IwV3RhZfT0t4bERUJdPmuhygWj6EHXtQ22utv_cBtEdjKYISwXltc31hbhqJ6RnURttAhqxO_w4WZ2Pg5nSrA4APF-EbEbwEx_AfXg-YyUhSSsQdM_yZHenVWlg"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-3">
                  <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-primary transition-colors">
                    <Eye className="w-5 h-5" />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-primary transition-colors">
                    <Download className="w-5 h-5" />
                  </button>
                </div>
                <div className="absolute bottom-2 left-2 bg-black/60 backdrop-blur-md px-2 py-1 rounded text-white font-label-sm text-[10px] flex items-center space-x-1">
                  <ImageIcon className="w-3.5 h-3.5" />
                  <span>JPG • 2.3MB</span>
                </div>
              </div>

              {/* Item 2 (Video) */}
              <div className="group relative rounded-lg overflow-hidden border border-outline-variant/30 aspect-video bg-surface-container cursor-pointer">
                <img
                  alt="Gallery Item 2"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCICpywZOkPmnrXqkJQAFmZnSo07-7nTO-rdRGK8HqpLzldzhF_HRQZRX3zAOMnRTaLCurYG5XqvEQfquk37RiWcPmw6Y9TzIhHMS0tmjOXngqkc3aRJrJA1JLlj6qvDtBbgXRdcZuZ3pL68APVBscb5MoiGADdXGfEGg7OY0f-Dj26UVIbB5W_SJN7ryNSzRiVM2omnkQogXcbf_TJxhvKHBGsdC8-WJd4AHR8Yo4zLytci44CvE-L5RbbKl58ES3p8dzibJdyS8o"
                />
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
                  <div className="w-12 h-12 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center text-primary shadow-lg">
                    <Video className="w-6 h-6" />
                  </div>
                </div>
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-3 z-20">
                  <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-primary transition-colors">
                    <Eye className="w-5 h-5" />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-primary transition-colors">
                    <Download className="w-5 h-5" />
                  </button>
                </div>
                <div className="absolute bottom-2 left-2 bg-black/60 backdrop-blur-md px-2 py-1 rounded text-white font-label-sm text-[10px] flex items-center space-x-1 z-20">
                  <Video className="w-3.5 h-3.5" />
                  <span>MP4 • 15.4MB</span>
                </div>
              </div>

              {/* Item 3 */}
              <div className="group relative rounded-lg overflow-hidden border border-outline-variant/30 aspect-video bg-surface-container cursor-pointer">
                <img
                  alt="Gallery Item 3"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCyKHUA-1EqaxJbmYmY4EER1t0gQvu21cdMXFoJ7KrLBom8KhqFbbnZEXgORnJlW4uBevCPUK_rdfr0IYbnAkSxa7Z7mAfbuZK2ILUME4K9qHUzEsDxtAxr_x4VunYu2YdFO9YvyVRJSf4tBwrsY20gyppHvIs0CZInwh2_x4d8a8Ltzq2DhUKPMbqI_DzdMJFiw4UC8aa6y0qEwCaviJNvgYj-jFlIW0h6mr4UvyLVeJI8_-4ZYSOQYvsx3iv56GYMti5Fp-mGJrE"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-3">
                  <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-primary transition-colors">
                    <Eye className="w-5 h-5" />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-primary transition-colors">
                    <Download className="w-5 h-5" />
                  </button>
                </div>
                <div className="absolute bottom-2 left-2 bg-black/60 backdrop-blur-md px-2 py-1 rounded text-white font-label-sm text-[10px] flex items-center space-x-1">
                  <ImageIcon className="w-3.5 h-3.5" />
                  <span>JPG • 1.8MB</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel (Info Panel) */}
          <div className="md:col-span-4 space-y-6">
            <div className="glass-panel rounded-xl p-6 flex flex-col space-y-6">
              {/* Confidence Score */}
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-headline-md text-body-lg font-semibold text-on-surface">
                    AI Confidence
                  </h3>
                  <p className="font-body-md text-label-sm text-on-surface-variant mt-1">
                    Based on retrieved sources
                  </p>
                </div>
                <div className="relative w-16 h-16 circular-progress">
                  <span className="relative z-10 font-headline-md text-label-md font-bold text-primary">
                    92%
                  </span>
                </div>
              </div>

              <hr className="border-outline-variant/30" />

              {/* Sources */}
              <div>
                <h3 className="font-label-md text-label-md font-semibold text-on-surface mb-3 uppercase tracking-wider text-xs">
                  Sources
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <Globe className="text-primary w-5 h-5 mt-0.5" />
                    <div>
                      <p className="font-body-md text-label-md text-on-surface">
                        Fanpage HIT
                      </p>
                      <p className="font-body-md text-[12px] text-on-surface-variant line-clamp-1">
                        https://facebook.com/HITClub...
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start space-x-3">
                    <FileText className="text-tertiary w-5 h-5 mt-0.5" />
                    <div>
                      <p className="font-body-md text-label-md text-on-surface">
                        Nội quy CLB
                      </p>
                      <p className="font-body-md text-[12px] text-on-surface-variant line-clamp-1">
                        Internal Document • PDF
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start space-x-3">
                    <Folder className="text-secondary w-5 h-5 mt-0.5" />
                    <div>
                      <p className="font-body-md text-label-md text-on-surface">
                        Tài liệu nội bộ
                      </p>
                      <p className="font-body-md text-[12px] text-on-surface-variant line-clamp-1">
                        Drive Shared Folder
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              <hr className="border-outline-variant/30" />

              {/* Metadata */}
              <div>
                <h3 className="font-label-md text-label-md font-semibold text-on-surface mb-3 uppercase tracking-wider text-xs">
                  Metadata
                </h3>
                <div className="space-y-2 font-body-md text-label-md text-on-surface-variant">
                  <div className="flex justify-between">
                    <span>Uploaded</span>
                    <span className="text-on-surface font-medium">
                      2 days ago
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Creator</span>
                    <span className="text-on-surface font-medium">
                      Ban Truyền Thông
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Total Size</span>
                    <span className="text-on-surface font-medium">1.2 GB</span>
                  </div>
                </div>
              </div>

              <hr className="border-outline-variant/30" />

              {/* Related Events */}
              <div>
                <h3 className="font-label-md text-label-md font-semibold text-on-surface mb-3 uppercase tracking-wider text-xs">
                  Related
                </h3>
                <div className="flex flex-wrap gap-2">
                  <a
                    className="px-3 py-1.5 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-[12px] hover:bg-primary/10 hover:text-primary transition-colors border border-outline-variant/20"
                    href="#"
                  >
                    Tuyển Thành Viên HIT
                  </a>
                  <a
                    className="px-3 py-1.5 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-[12px] hover:bg-primary/10 hover:text-primary transition-colors border border-outline-variant/20"
                    href="#"
                  >
                    HIT Tech Show 2024
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
