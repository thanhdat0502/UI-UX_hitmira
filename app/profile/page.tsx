import React from "react";
import Link from "next/link";
import {
  Search,
  Bell,
  Settings,
  Edit2,
  Mail,
  BadgeCheck,
  Unlock,
  Shield,
  Globe,
  ChevronRight,
  LogOut,
  History,
  Film,
  FileText,
  Brain,
  ExternalLink,
} from "lucide-react";

export default function ProfilePage() {
  return (
    <>
      {/* Top App Bar Navigation */}
      <header className="flex justify-between items-center h-16 px-6 md:px-16 w-full sticky top-0 z-50 bg-surface border-b border-outline-variant">
        <div className="flex items-center gap-8">
          <h1 className="text-headline-md font-headline-md font-bold text-primary">
            HIT MIRA Profile
          </h1>
          <nav className="hidden md:flex items-center gap-6">
            <Link
              className="text-primary font-bold border-b-2 border-primary pb-1 text-label-sm font-label-sm"
              href="#"
            >
              Profile
            </Link>
            <Link
              className="text-secondary hover:text-primary transition-colors text-label-sm font-label-sm"
              href="#"
            >
              Settings
            </Link>
            <Link
              className="text-secondary hover:text-primary transition-colors text-label-sm font-label-sm"
              href="#"
            >
              Resources
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative hidden sm:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary w-4 h-4" />
            <input
              className="pl-10 pr-4 py-2 bg-surface-container-low border border-outline-variant rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary-container w-64"
              placeholder="Search resources..."
              type="text"
            />
          </div>
          <div className="flex items-center gap-2">
            <button className="hover:bg-surface-container-highest rounded-full p-2 transition-colors">
              <Bell className="text-secondary w-5 h-5" />
            </button>
            <button className="hover:bg-surface-container-highest rounded-full p-2 transition-colors">
              <Settings className="text-secondary w-5 h-5" />
            </button>
            <div className="w-8 h-8 rounded-full overflow-hidden border border-primary">
              <img
                alt="Nguyễn Văn A Avatar"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDsiQxQE6qw2mFNfDUVdFW8mfQfvcM1OW8D0Gv-uidaM_4hML4weDFzFTunmPRtMSeMIMRzGjHryTbwz6hSN6_RfriME-f2NYCeJ0OIaGQMRfGScH4umYMkcLkDmxk-P6YfaOIxOP38G2Cc8Vp5U7K1YlTGiuvNExirQ2UCB60anEhuttJmRs9N7AonyQju-H1geoT_6ht3ImC2ksljojavDWM2mrNwy60pJ8IfJlLpj5plF7YMFTVzPQBJi9O5fp4VRfu2uIClwTo"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Page Canvas */}
      <main className="flex-1 p-6 lg:p-10 max-w-7xl mx-auto w-full mb-16 lg:mb-0">
        {/* Hero Section: Bento Style */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
          <div className="lg:col-span-8 bg-surface-container-lowest border border-outline-variant rounded-xl p-8 relative overflow-hidden group">
            {/* Subtle background pattern */}
            <div
              className="absolute inset-0 opacity-5 pointer-events-none"
              style={{
                backgroundImage:
                  "radial-gradient(#f58220 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            ></div>
            <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start gap-8">
              <div className="relative">
                <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-primary-container p-1 shadow-lg">
                  <img
                    alt="Profile Picture"
                    className="w-full h-full rounded-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDks4PYX5WrngtOCoh-ILcdcBkiSwQbk2ZFapkEOfHdzRFnCmWMDIa_bhkpNbezMEfdP7OmImJ-h6BOk6UCDP5RsxSN12Q8DJJJ78oHQyZ58GsuUzmTsBuwAAEEhk8iaP3hCGOhBKynG0KIUhkEUX0PSwrw9GlkJalOd2etiYtXHvz986T80UGLGJjoUzhZTS9nIciaQM0G_mJpTmeYB8Phh7Pdlpvalc54cFgjtPbJV_PZEfpJZqVyLysv6JqsWrdjZlkl832FPSw"
                  />
                </div>
                <button className="absolute bottom-2 right-2 bg-primary text-white p-2 rounded-full shadow-md hover:scale-110 active:scale-95 transition-transform border-2 border-white">
                  <Edit2 className="w-4 h-4" />
                </button>
              </div>
              <div className="text-center md:text-left pt-2">
                <h2 className="text-headline-lg font-headline-lg text-on-surface mb-1">
                  Nguyễn Văn A
                </h2>
                <p className="text-body-lg font-body-lg text-secondary mb-4">
                  Student ID: 2021123456
                </p>
                <div className="flex flex-wrap justify-center md:justify-start gap-3">
                  <span className="px-3 py-1 bg-primary-fixed text-on-primary-fixed rounded-full text-label-sm font-label-sm border border-outline-variant flex items-center gap-1">
                    <Mail className="w-4 h-4" />
                    vanan.nguyen@student.hit.edu.vn
                  </span>
                  <span className="px-3 py-1 bg-surface-container-high text-on-surface-variant rounded-full text-label-sm font-label-sm border border-outline-variant flex items-center gap-1">
                    <BadgeCheck className="w-4 h-4" />
                    Verified Account
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Settings & History Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Settings Section */}
          <div className="lg:col-span-7">
            <h3 className="text-headline-md font-headline-md mb-6 flex items-center gap-2">
              <Settings className="text-primary w-6 h-6" />
              Account Settings
            </h3>
            <div className="space-y-4">
              {/* Mật khẩu & Bảo mật */}
              <div className="group bg-surface-container-lowest border border-outline-variant hover:border-primary rounded-xl p-5 flex items-center justify-between transition-all cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-surface-container-high flex items-center justify-center text-primary group-hover:bg-primary-container group-hover:text-on-primary transition-colors">
                    <Unlock className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-body-md font-semibold text-on-surface">
                      Mật khẩu &amp; Bảo mật
                    </h4>
                    <p className="text-body-sm text-secondary">
                      Cập nhật mật khẩu và bảo mật 2 lớp
                    </p>
                  </div>
                </div>
                <ChevronRight className="text-outline group-hover:text-primary transition-colors w-6 h-6" />
              </div>
              {/* Thông báo */}
              <div className="group bg-surface-container-lowest border border-outline-variant hover:border-primary rounded-xl p-5 flex items-center justify-between transition-all cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-surface-container-high flex items-center justify-center text-primary group-hover:bg-primary-container group-hover:text-on-primary transition-colors">
                    <Bell className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-body-md font-semibold text-on-surface">
                      Thông báo
                    </h4>
                    <p className="text-body-sm text-secondary">
                      Quản lý cách bạn nhận cập nhật từ AI
                    </p>
                  </div>
                </div>
                <ChevronRight className="text-outline group-hover:text-primary transition-colors w-6 h-6" />
              </div>
              {/* Quyền riêng tư */}
              <div className="group bg-surface-container-lowest border border-outline-variant hover:border-primary rounded-xl p-5 flex items-center justify-between transition-all cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-surface-container-high flex items-center justify-center text-primary group-hover:bg-primary-container group-hover:text-on-primary transition-colors">
                    <Shield className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-body-md font-semibold text-on-surface">
                      Quyền riêng tư
                    </h4>
                    <p className="text-body-sm text-secondary">
                      Kiểm soát dữ liệu và nhật ký hội thoại
                    </p>
                  </div>
                </div>
                <ChevronRight className="text-outline group-hover:text-primary transition-colors w-6 h-6" />
              </div>
              {/* Cài đặt ngôn ngữ */}
              <div className="group bg-surface-container-lowest border border-outline-variant hover:border-primary rounded-xl p-5 flex items-center justify-between transition-all cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-surface-container-high flex items-center justify-center text-primary group-hover:bg-primary-container group-hover:text-on-primary transition-colors">
                    <Globe className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-body-md font-semibold text-on-surface">
                      Cài đặt ngôn ngữ
                    </h4>
                    <p className="text-body-sm text-secondary">
                      Tiếng Việt (Mặc định)
                    </p>
                  </div>
                </div>
                <ChevronRight className="text-outline group-hover:text-primary transition-colors w-6 h-6" />
              </div>
            </div>
            {/* Danger Zone */}
            <div className="mt-12 p-6 border border-error/20 bg-error-container/10 rounded-xl">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-body-md font-bold text-error">
                    Session Management
                  </h4>
                  <p className="text-body-sm text-secondary">
                    Sign out from your current device
                  </p>
                </div>
                <button className="flex items-center gap-2 px-6 py-2 border-2 border-secondary text-secondary font-bold rounded-lg hover:bg-secondary hover:text-white transition-all active:scale-95">
                  <LogOut className="w-5 h-5" />
                  Đăng xuất
                </button>
              </div>
            </div>
          </div>

          {/* Activity History Section */}
          <div className="lg:col-span-5">
            <h3 className="text-headline-md font-headline-md mb-6 flex items-center gap-2">
              <History className="text-primary w-6 h-6" />
              Activity History
            </h3>
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden">
              <div className="divide-y divide-outline-variant">
                {/* Activity Item 1 */}
                <div className="p-4 hover:bg-surface-container-low transition-colors flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center flex-shrink-0">
                    <Search className="text-on-secondary-container w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <p className="text-body-md font-medium text-on-surface">
                      Phân tích nội quy CLB
                    </p>
                    <p className="text-label-sm text-secondary">
                      Today • 10:45 AM
                    </p>
                  </div>
                  <button className="text-secondary hover:text-primary transition-colors">
                    <ExternalLink className="w-5 h-5" />
                  </button>
                </div>
                {/* Activity Item 2 */}
                <div className="p-4 hover:bg-surface-container-low transition-colors flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center flex-shrink-0">
                    <Film className="text-on-secondary-container w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <p className="text-body-md font-medium text-on-surface">
                      Tìm kiếm video sự kiện
                    </p>
                    <p className="text-label-sm text-secondary">
                      Yesterday • 02:15 PM
                    </p>
                  </div>
                  <button className="text-secondary hover:text-primary transition-colors">
                    <ExternalLink className="w-5 h-5" />
                  </button>
                </div>
                {/* Activity Item 3 */}
                <div className="p-4 hover:bg-surface-container-low transition-colors flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center flex-shrink-0">
                    <FileText className="text-on-secondary-container w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <p className="text-body-md font-medium text-on-surface">
                      Quy chế đào tạo 2023
                    </p>
                    <p className="text-label-sm text-secondary">
                      2 days ago • 09:30 AM
                    </p>
                  </div>
                  <button className="text-secondary hover:text-primary transition-colors">
                    <ExternalLink className="w-5 h-5" />
                  </button>
                </div>
                {/* Activity Item 4 */}
                <div className="p-4 hover:bg-surface-container-low transition-colors flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center flex-shrink-0">
                    <Brain className="text-on-secondary-container w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <p className="text-body-md font-medium text-on-surface">
                      Đề cương bài giảng AI
                    </p>
                    <p className="text-label-sm text-secondary">
                      Mar 15 • 04:00 PM
                    </p>
                  </div>
                  <button className="text-secondary hover:text-primary transition-colors">
                    <ExternalLink className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <button className="w-full py-4 text-label-md font-label-md text-primary hover:bg-primary-fixed transition-colors border-t border-outline-variant">
                View All Activity
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Footer for Contextual Actions */}
      <footer className="p-6 border-t border-outline-variant mt-10 bg-surface-container-lowest hidden lg:block">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex gap-6">
            <Link
              className="text-label-sm text-secondary hover:text-primary transition-colors"
              href="#"
            >
              Privacy Policy
            </Link>
            <Link
              className="text-label-sm text-secondary hover:text-primary transition-colors"
              href="#"
            >
              Terms of Service
            </Link>
            <Link
              className="text-label-sm text-secondary hover:text-primary transition-colors"
              href="#"
            >
              Cookies
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}
