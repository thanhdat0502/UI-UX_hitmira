import React from "react";
import Link from "next/link";
import { Sparkles, Database, Brain, IdCard, Lock, EyeOff, ArrowRight } from "lucide-react";

export default function LoginPage() {
  return (
    <div className="ai-gradient-bg min-h-screen flex items-center justify-center p-gutter relative overflow-hidden">
      {/* Abstract Background Elements */}
      <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-primary-fixed-dim rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
      <div
        className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-primary-container rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"
        style={{ animationDelay: "2s" }}
      ></div>
      
      <main className="w-full max-w-[1000px] flex flex-col md:flex-row glass-panel rounded-xl overflow-hidden relative z-10 shadow-2xl">
        {/* Left Side: Illustration / Brand Story */}
        <div className="hidden md:flex flex-col justify-center items-center w-1/2 p-12 bg-primary/5 border-r border-white/20 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent"></div>
          <div className="relative z-10 text-center flex flex-col items-center">
            <div className="w-48 h-48 mb-8 rounded-2xl overflow-hidden shadow-lg border border-white/50 glass-panel flex items-center justify-center p-4">
              <img
                alt="HIT MIRA Logo"
                className="w-full h-full object-contain"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDU9H5xxaTuMBlUbf1_eItcKWXQeM1a5HutBwpPBN7YKsII697ZrQjoU6D2lJ0eE3N3LuFKZnvJ9QjLiIgR5Pjn3zwkG-rbTzOJiHss6SqfbH5nSPjYbXxE6hwOa9-F25PYRxIrYTrWlyD9n0HrKInzh3neer0rql5DciGew1o5QdD0fHzqIY31y5JMHJjwuu6CV8SER_DbFED8tVEsvfn49DeQaWQj5zqjhwLwqhpDjByXzmgFmQV1f8BiC9gC2txXXIgjtNdTUL0"
              />
            </div>
            <h2 className="font-headline-md text-headline-md text-primary mb-4">
              HIT MIRA
            </h2>

            {/* Decorative Neural Network Lines */}
            <div className="mt-12 opacity-50 flex items-center space-x-4">
              <Sparkles className="text-primary w-9 h-9" />
              <div className="h-px w-16 bg-primary/30"></div>
              <Database className="text-primary w-9 h-9" />
              <div className="h-px w-16 bg-primary/30"></div>
              <Brain className="text-primary w-9 h-9" />
            </div>
          </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-center bg-white/60">
          {/* Mobile Logo (Hidden on Desktop) */}
          <div className="md:hidden flex flex-col items-center mb-8">
            <img
              alt="HIT MIRA Logo"
              className="w-24 h-24 mb-4 rounded-xl shadow-sm border border-white"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDU9H5xxaTuMBlUbf1_eItcKWXQeM1a5HutBwpPBN7YKsII697ZrQjoU6D2lJ0eE3N3LuFKZnvJ9QjLiIgR5Pjn3zwkG-rbTzOJiHss6SqfbH5nSPjYbXxE6hwOa9-F25PYRxIrYTrWlyD9n0HrKInzh3neer0rql5DciGew1o5QdD0fHzqIY31y5JMHJjwuu6CV8SER_DbFED8tVEsvfn49DeQaWQj5zqjhwLwqhpDjByXzmgFmQV1f8BiC9gC2txXXIgjtNdTUL0"
            />
            <h1 className="font-headline-md text-headline-md text-primary font-bold">
              HIT MIRA
            </h1>
          </div>
          <div className="mb-8">
            <h1 className="font-headline-md text-headline-md text-on-surface font-bold mb-2">
              Đăng nhập
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Chào mừng trở lại. Vui lòng đăng nhập vào tài khoản của bạn.
            </p>
          </div>
          <form action="/dashboard" className="space-y-6">
            {/* Mã sinh viên */}
            <div>
              <label
                className="block font-label-md text-label-md text-on-surface mb-2"
                htmlFor="student_id"
              >
                Mã sinh viên
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <IdCard className="text-outline w-5 h-5" />
                </div>
                <input
                  className="block w-full pl-10 pr-3 py-3 border border-outline-variant rounded-lg bg-surface-container-lowest/50 focus:ring-2 focus:ring-primary focus:border-primary font-body-md text-body-md text-on-surface transition-shadow backdrop-blur-sm"
                  id="student_id"
                  name="student_id"
                  placeholder="Nhập mã sinh viên của bạn"
                  required
                  type="text"
                />
              </div>
            </div>
            {/* Mật khẩu */}
            <div>
              <label
                className="block font-label-md text-label-md text-on-surface mb-2"
                htmlFor="password"
              >
                Mật khẩu
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="text-outline w-5 h-5" />
                </div>
                <input
                  className="block w-full pl-10 pr-10 py-3 border border-outline-variant rounded-lg bg-surface-container-lowest/50 focus:ring-2 focus:ring-primary focus:border-primary font-body-md text-body-md text-on-surface transition-shadow backdrop-blur-sm"
                  id="password"
                  name="password"
                  placeholder="••••••••"
                  required
                  type="password"
                />
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                  <button
                    className="text-outline hover:text-primary transition-colors focus:outline-none"
                    type="button"
                  >
                    <EyeOff className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
            {/* Options */}
            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center">
                <input
                  className="h-4 w-4 text-primary focus:ring-primary border-outline-variant rounded bg-surface-container-lowest cursor-pointer"
                  id="remember_me"
                  name="remember_me"
                  type="checkbox"
                />
                <label
                  className="ml-2 block font-label-md text-label-md text-on-surface-variant cursor-pointer"
                  htmlFor="remember_me"
                >
                  Ghi nhớ đăng nhập
                </label>
              </div>
              <div className="text-sm">
                <Link
                  className="font-label-md text-label-md text-primary hover:text-primary-container font-medium hover:underline transition-colors"
                  href="#"
                >
                  Quên mật khẩu?
                </Link>
              </div>
            </div>
            {/* Submit Button */}
            <div className="pt-2">
              <button
                className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-sm font-label-md text-label-md text-on-primary bg-primary hover:bg-primary-container focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-all duration-200 active:scale-95 group"
                type="submit"
              >
                Đăng nhập
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </form>
          <div className="mt-8 text-center border-t border-outline-variant/30 pt-6">
            <p className="font-body-md text-body-md text-on-surface-variant text-sm">
              Bạn chưa có tài khoản?{" "}
              <Link
                className="font-label-md text-label-md text-primary font-medium hover:underline"
                href="#"
              >
                Liên hệ Ban Quản Trị
              </Link>
            </p>
          </div>
        </div>
      </main>
      {/* Subtle footer */}
      <div className="absolute bottom-4 text-center w-full">
        <p className="font-label-sm text-label-sm text-outline">
          © 2024 CLB HIT. Hệ thống MIRA.
        </p>
      </div>
    </div>
  );
}
