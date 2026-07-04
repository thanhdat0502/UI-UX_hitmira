import React from "react";
import Link from "next/link";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Calendar,
  User,
  Download,
  Maximize,
  MoreHorizontal,
} from "lucide-react";

export default function MediaPreviewPage() {
  return (
    <div className="bg-background text-on-surface font-body-md min-h-screen overflow-hidden selection:bg-primary/20 selection:text-primary">
      {/* The dashboard background (simulated to show modal context) */}
      <div className="fixed inset-0 w-full h-full bg-[url('https://lh3.googleusercontent.com/aida-public/AB6AXuCh4fh7g7TniEzcxOGT5gibQoj7j5aG9dk7n15jNquMkpO1LE4JWvflxbAtDt5XzfHNgQgKRxGfmzF1YHXHs8KEaTV1ihKGGlC0JJEKd557g3L3UKWSTM2jmS0-Gh1-kt0UhpN8qJE62d_VYcnRwFtPdxrpB9fVifWc7qGogTzmMpBnkBy6sUQHG7ZvpIY7dmHT58j_mfOzZgKPEiTej9tAe_5pbKkouBuvwDJSmrWa0huAKJcmtEXmvjHxfvz1ayEUGchmeH8f1K4')] bg-cover bg-center blur-sm opacity-50 pointer-events-none"></div>

      {/* Modal Backdrop */}
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-inverse-surface/40 backdrop-blur-3xl">
        {/* Modal Container */}
        <div className="relative flex flex-col md:flex-row w-full max-w-screen-2xl h-[1024px] md:h-[921px] md:max-h-[900px] md:m-8 bg-transparent overflow-hidden rounded-none md:rounded-2xl shadow-2xl">
          {/* Top Bar (Mobile / Floating on Web) */}
          <div className="absolute top-0 left-0 right-0 z-20 flex justify-between items-center p-4 md:p-6 glass-panel rounded-b-xl md:rounded-none md:bg-transparent md:backdrop-blur-none md:border-none md:bg-gradient-to-b md:from-inverse-surface/80 md:to-transparent">
            <div className="flex items-center gap-4 text-on-surface md:text-white">
              <div className="flex flex-col">
                <h2 className="font-label-md text-label-md font-semibold truncate max-w-[200px] md:max-w-md">
                  HIT_Tech_Show_2024_Keynote.jpg
                </h2>
                <span className="font-label-sm text-label-sm opacity-70">
                  JPG • 3.5MB
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href="/search"
                aria-label="Close"
                className="p-2 rounded-full hover:bg-surface-container/50 md:hover:bg-white/20 transition-colors text-on-surface md:text-white"
              >
                <X className="w-6 h-6" />
              </Link>
            </div>
          </div>

          {/* Main Media Area */}
          <div className="relative flex-1 flex items-center justify-center bg-black/5 md:bg-black/20 group">
            {/* Navigation Arrows */}
            <button
              aria-label="Previous media"
              className="absolute left-4 z-10 p-3 rounded-full bg-white/70 backdrop-blur-md shadow-sm transition-all duration-200 hover:scale-110 hover:bg-white/90 active:scale-95 text-on-surface hidden md:flex items-center justify-center"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              aria-label="Next media"
              className="absolute right-4 z-10 p-3 rounded-full bg-white/70 backdrop-blur-md shadow-sm transition-all duration-200 hover:scale-110 hover:bg-white/90 active:scale-95 text-on-surface hidden md:flex items-center justify-center"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* The Image */}
            <div className="relative w-full h-full max-h-full flex items-center justify-center p-0 md:p-12 overflow-hidden">
              <img
                alt="HIT Tech Show Keynote"
                className="max-w-full max-h-full object-contain object-center shadow-lg transition-transform duration-500 hover:scale-[1.02]"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAzGUHvCPro5WOAYUq-QPO23LAkyq4YwEcPJHm4mueBKx1pWbqwcVEwEkzWeWSOjvCmtlQZzvsiCD2WyfKlOS47IxM_Hp8XvlucmsWs6H4PyJFfv8bEy-zHFW90FdRK7ZwGRf4PyYngMmbf9uoiqcYr7ZDIdxCjpKkuyuaSAoxi5uvCM-Cdvjc4kZ_OZd7QUHztPDAqAC1zr6kxf1ITZapUnPoESoiH4zbinsWAvqMLzQaWZfI3o-RWvDsaiS_P-dUuUOMZYcH3z8c"
              />
            </div>
          </div>

          {/* Info / Action Sidebar */}
          <div className="w-full md:w-[320px] flex-shrink-0 glass-panel flex flex-col justify-between border-l border-white/20">
            <div className="p-6 overflow-y-auto hidden md:block">
              <h3 className="font-headline-md text-headline-md text-on-surface mb-6">
                Details
              </h3>
              <div className="space-y-6">
                {/* Metadata Block */}
                <div>
                  <span className="block font-label-sm text-label-sm text-on-surface-variant mb-1 uppercase tracking-wider">
                    Date
                  </span>
                  <span className="block font-body-md text-body-md text-on-surface font-medium">
                    October 24, 2024
                  </span>
                </div>
                <div>
                  <span className="block font-label-sm text-label-sm text-on-surface-variant mb-1 uppercase tracking-wider">
                    Event
                  </span>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/5 border border-primary/10 text-primary font-label-md text-label-md">
                    <Calendar className="w-4 h-4" />
                    HIT Tech Show
                  </div>
                </div>
                <div>
                  <span className="block font-label-sm text-label-sm text-on-surface-variant mb-1 uppercase tracking-wider">
                    Source
                  </span>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-primary">
                      <User className="w-4 h-4" />
                    </div>
                    <span className="block font-body-md text-body-md text-on-surface">
                      Media Team
                    </span>
                  </div>
                </div>
                <div className="pt-4 border-t border-outline-variant/30">
                  <span className="block font-label-sm text-label-sm text-on-surface-variant mb-1 uppercase tracking-wider">
                    Tags
                  </span>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <span className="px-3 py-1 rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm border border-outline-variant/30">
                      Keynote
                    </span>
                    <span className="px-3 py-1 rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm border border-outline-variant/30">
                      Stage
                    </span>
                    <span className="px-3 py-1 rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm border border-outline-variant/30">
                      2024
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Bottom Bar */}
            <div className="p-4 md:p-6 bg-surface/50 backdrop-blur-md border-t border-white/20 mt-auto">
              <div className="flex flex-col gap-3">
                <button className="w-full py-3 px-4 bg-primary text-on-primary rounded-lg font-label-md text-label-md font-semibold flex items-center justify-center gap-2 shadow-sm hover:bg-primary-container hover:text-on-primary-container transition-colors active:scale-95 transform duration-150">
                  <Download className="w-5 h-5" />
                  Download File
                </button>
                <div className="flex gap-3">
                  <button className="flex-1 py-2 px-4 border border-primary text-primary rounded-lg font-label-md text-label-md font-semibold flex items-center justify-center gap-2 hover:bg-primary/5 transition-colors">
                    <Maximize className="w-5 h-5" />
                    Full Screen
                  </button>
                  <button
                    aria-label="More options"
                    className="p-2 border border-outline-variant/30 text-on-surface-variant rounded-lg hover:bg-surface-container transition-colors flex items-center justify-center"
                  >
                    <MoreHorizontal className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
