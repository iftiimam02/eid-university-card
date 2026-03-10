"use client";

import React, { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { toPng } from "html-to-image";
import { Download, Upload } from "lucide-react";

type ThemeKey = "midnight" | "emerald" | "royal" | "golden";

const themes: Record<
  ThemeKey,
  {
    name: string;
    bg: string;
    accent: string;
    soft: string;
    badge: string;
    glow: string;
    cut: string;
  }
> = {
  midnight: {
    name: "Midnight",
    bg: "bg-[radial-gradient(circle_at_top,#102935_0%,#163847_30%,#204d5e_68%,#244b5c_100%)]",
    accent: "#7fe7d2",
    soft: "#e8fffa",
    badge: "bg-pink-500",
    glow: "rgba(127,231,210,0.18)",
    cut: "#163847",
  },
  emerald: {
    name: "Emerald",
    bg: "bg-[radial-gradient(circle_at_top,#10392d_0%,#145244_30%,#1f6b59_68%,#234f46_100%)]",
    accent: "#b7f7da",
    soft: "#effff8",
    badge: "bg-emerald-500",
    glow: "rgba(183,247,218,0.18)",
    cut: "#145244",
  },
  royal: {
    name: "Royal",
    bg: "bg-[radial-gradient(circle_at_top,#2b255d_0%,#3a3178_30%,#30539b_68%,#245874_100%)]",
    accent: "#d8c8ff",
    soft: "#f8f4ff",
    badge: "bg-violet-500",
    glow: "rgba(216,200,255,0.18)",
    cut: "#3a3178",
  },
  golden: {
    name: "Golden",
    bg: "bg-[radial-gradient(circle_at_top,#7b3f12_0%,#915313_30%,#8c6d14_68%,#536516_100%)]",
    accent: "#ffe28a",
    soft: "#fff8de",
    badge: "bg-amber-500",
    glow: "rgba(255,226,138,0.18)",
    cut: "#915313",
  },
};

const departments = [
  "আইওটি অ্যান্ড রোবোটিক্স ইঞ্জিনিয়ারিং",
  "এডুকেশনাল টেকনোলজি অ্যান্ড ইঞ্জিনিয়ারিং",
  "সাইবার সিকিউরিটি ইঞ্জিনিয়ারিং",
  "ডাটা সায়েন্স ইঞ্জিনিয়ারিং",
  "সফটওয়্যার ইঞ্জিনিয়ারিং",
];

const starPositions = [
  { left: "8%", top: "9%", delay: "0s", size: "h-1 w-1" },
  { left: "18%", top: "16%", delay: "0.7s", size: "h-1.5 w-1.5" },
  { left: "33%", top: "10%", delay: "1.4s", size: "h-1 w-1" },
  { left: "49%", top: "14%", delay: "0.3s", size: "h-1.5 w-1.5" },
  { left: "66%", top: "10%", delay: "1.1s", size: "h-1 w-1" },
  { left: "79%", top: "17%", delay: "0.5s", size: "h-1.5 w-1.5" },
  { left: "90%", top: "12%", delay: "1.8s", size: "h-1 w-1" },
];

export default function Home() {
  const cardRef = useRef<HTMLDivElement>(null);

  const [studentName, setStudentName] = useState("তোমার নাম");
  const [studentId, setStudentId] = useState("২১০১০০০");
  const [department, setDepartment] = useState(departments[0]);
  const [session, setSession] = useState("২০২১-২০২২");
  const [eidMessage, setEidMessage] = useState(
    "ঈদ মোবারক! আপনার জন্য অনেক শুভকামনা রইলো।"
  );
  const [paymentMethod, setPaymentMethod] = useState("bKash");
  const [paymentNumber, setPaymentNumber] = useState("01XXXXXXXXXX");
  const [selectedTheme, setSelectedTheme] = useState<ThemeKey>("midnight");
  const [qrImage, setQrImage] = useState<string | null>(null);

  const activeTheme = themes[selectedTheme];

  const paymentBadgeColor = useMemo(() => {
    if (paymentMethod === "bKash") return "bg-pink-500";
    if (paymentMethod === "Nagad") return "bg-orange-500";
    if (paymentMethod === "Rocket") return "bg-purple-500";
    if (paymentMethod === "Upay") return "bg-amber-500";
    return activeTheme.badge;
  }, [paymentMethod, activeTheme.badge]);

  const qrLabel = `${paymentMethod} QR কোড`;

  const handleQrUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const allowedTypes = ["image/png", "image/jpeg", "image/jpg", "image/webp"];
    if (!allowedTypes.includes(file.type)) {
      alert("শুধু PNG, JPG, JPEG অথবা WEBP ফাইল আপলোড করুন।");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setQrImage(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleDownload = async () => {
    if (!cardRef.current) return;

    try {
      const dataUrl = await toPng(cardRef.current, {
        cacheBust: true,
        pixelRatio: 5,
        backgroundColor: activeTheme.cut,
      });

      const link = document.createElement("a");
      link.download = "uftb-eid-salami-card.png";
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error(error);
      alert("কার্ড ডাউনলোড করা যায়নি। আবার চেষ্টা করুন।");
    }
  };

  return (
    <main className="min-h-screen bg-[#edf1f0] px-4 py-8 md:px-8">
      <style jsx global>{`
        @keyframes twinkle {
          0%,
          100% {
            opacity: 0.25;
            transform: scale(1);
          }
          50% {
            opacity: 1;
            transform: scale(1.35);
          }
        }
      `}</style>

      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <section className="rounded-[28px] bg-white p-5 shadow-[0_20px_60px_rgba(0,0,0,0.08)] md:p-7">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-slate-800 md:text-3xl">
              ইউএফটিবি ঈদ কার্ড জেনারেটর
            </h1>
            <p className="mt-2 text-sm leading-7 text-slate-600 md:text-[15px]">
              নিজের তথ্য, পেমেন্ট নম্বর, কিউআর কোড এবং থিম নির্বাচন করে সুন্দর একটি
              ঈদ কার্ড তৈরি করুন।
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="md:col-span-2">
              <label className="mb-1.5 block text-[15px] font-semibold text-slate-700">
                শিক্ষার্থীর নাম
              </label>
              <input
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-[15px] text-slate-800 outline-none transition focus:border-emerald-600"
                placeholder="তোমার নাম লিখো"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[15px] font-semibold text-slate-700">
                স্টুডেন্ট আইডি
              </label>
              <input
                type="text"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-[15px] text-slate-800 outline-none transition focus:border-emerald-600"
                placeholder="221-15-XXXX"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[15px] font-semibold text-slate-700">
                সেশন
              </label>
              <input
                type="text"
                value={session}
                onChange={(e) => setSession(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-[15px] text-slate-800 outline-none transition focus:border-emerald-600"
                placeholder="2021-22"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-1.5 block text-[15px] font-semibold text-slate-700">
                বিভাগ
              </label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-[15px] text-slate-800 outline-none transition focus:border-emerald-600"
              >
                {departments.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-[15px] font-semibold text-slate-700">
                পেমেন্ট মেথড
              </label>
              <select
                value={paymentMethod}
                onChange={(e) => {
                  setPaymentMethod(e.target.value);
                  setQrImage(null);
                }}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-[15px] text-slate-800 outline-none transition focus:border-emerald-600"
              >
                <option value="bKash">bKash</option>
                <option value="Nagad">Nagad</option>
                <option value="Rocket">Rocket</option>
                <option value="Upay">Upay</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-[15px] font-semibold text-slate-700">
                পেমেন্ট নম্বর
              </label>
              <input
                type="text"
                value={paymentNumber}
                onChange={(e) => setPaymentNumber(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-[15px] text-slate-800 outline-none transition focus:border-emerald-600"
                placeholder="01XXXXXXXXXX"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[15px] font-semibold text-slate-700">
                থিম নির্বাচন
              </label>
              <select
                value={selectedTheme}
                onChange={(e) => setSelectedTheme(e.target.value as ThemeKey)}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-[15px] text-slate-800 outline-none transition focus:border-emerald-600"
              >
                <option value="midnight">Midnight ইসলামিক</option>
                <option value="emerald">Emerald ইসলামিক</option>
                <option value="royal">Royal ইসলামিক</option>
                <option value="golden">Golden ইসলামিক</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="mb-1.5 block text-[15px] font-semibold text-slate-700">
                ঈদের শুভেচ্ছা বার্তা
              </label>
              <textarea
                value={eidMessage}
                onChange={(e) => setEidMessage(e.target.value)}
                rows={3}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-[15px] leading-7 text-slate-800 outline-none transition focus:border-emerald-600"
                placeholder="তোমার ঈদের শুভেচ্ছা বার্তা লিখো"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block text-[15px] font-semibold text-slate-700">
                {qrLabel}
              </label>

              <label className="block cursor-pointer rounded-[24px] border-2 border-dashed border-slate-300 bg-[#f7faf8] p-6 transition hover:border-emerald-500 hover:bg-[#f3faf6]">
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/jpg,image/webp"
                  onChange={handleQrUpload}
                  className="hidden"
                />

                <div className="flex flex-col items-center justify-center text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-200 text-slate-600">
                    <Upload size={24} />
                  </div>

                  <p className="text-[20px] font-semibold text-slate-800">
                    {qrLabel} আপলোড করুন
                  </p>

                  <p className="mt-2 text-[15px] text-slate-600">
                    সাপোর্টেড ফরম্যাট: PNG, JPG, WEBP
                  </p>

                  {qrImage && (
                    <p className="mt-3 text-sm font-medium text-emerald-700">
                      QR কোড নির্বাচন করা হয়েছে
                    </p>
                  )}
                </div>
              </label>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
            {(Object.keys(themes) as ThemeKey[]).map((themeKey) => (
              <button
                key={themeKey}
                type="button"
                onClick={() => setSelectedTheme(themeKey)}
                className={`overflow-hidden rounded-2xl border text-left transition ${
                  selectedTheme === themeKey
                    ? "border-slate-900 ring-2 ring-slate-300"
                    : "border-slate-200"
                }`}
              >
                <div className={`h-12 w-full ${themes[themeKey].bg}`} />
                <div className="px-3 py-2 text-[14px] font-semibold text-slate-700">
                  {themes[themeKey].name}
                </div>
              </button>
            ))}
          </div>

          <button
            onClick={handleDownload}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-[16px] font-semibold text-white transition hover:bg-emerald-800"
          >
            <Download size={18} />
            <span>কার্ড ডাউনলোড করুন (PNG)</span>
          </button>
        </section>

        <section className="flex flex-col items-center">
          <h2 className="mb-4 text-center text-2xl font-bold text-slate-700">
            লাইভ প্রিভিউ
          </h2>

          <div
            ref={cardRef}
            className={`relative w-full max-w-[386px] overflow-hidden rounded-[30px] ${activeTheme.bg} px-5 pb-4 pt-5 text-white shadow-[0_28px_55px_rgba(0,0,0,0.22)]`}
          >
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0))]" />
            <div className="pointer-events-none absolute left-6 right-6 top-0 h-[2px] rounded-full bg-[#7fe7d2]/80 shadow-[0_0_22px_rgba(127,231,210,0.65)]" />
            <div className="pointer-events-none absolute bottom-0 left-10 right-10 h-[2px] rounded-full bg-[#7fe7d2]/80 shadow-[0_0_22px_rgba(127,231,210,0.65)]" />

            {starPositions.map((star, index) => (
              <span
                key={index}
                className={`absolute ${star.size} rounded-full bg-white/70`}
                style={{
                  left: star.left,
                  top: star.top,
                  animation: `twinkle 2.6s ease-in-out infinite`,
                  animationDelay: star.delay,
                }}
              />
            ))}

            <div
              className="absolute left-1/2 top-7 h-16 w-16 -translate-x-1/2 rounded-full blur-3xl"
              style={{ backgroundColor: activeTheme.glow }}
            />

            <div className="relative z-10 text-center">
              <div className="mt-1 flex justify-center">
                <svg
                  width="70"
                  height="70"
                  viewBox="0 0 40 40"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle cx="18" cy="20" r="10" fill={activeTheme.accent} />
                  <circle cx="23" cy="17" r="10" fill={activeTheme.cut} />
                </svg>
              </div>

              <h1
                className="mt-1 text-[29px] font-bold leading-none tracking-tight"
                style={{ color: activeTheme.accent }}
              >
                ঈদ মোবারক
              </h1>

              <div
                className="mx-auto mt-2 h-[1.5px] w-24 rounded-full"
                style={{ backgroundColor: `${activeTheme.accent}66` }}
              />

              <p
                className="mx-auto mt-3 max-w-[285px] text-[15px] leading-7"
                style={{ color: activeTheme.soft }}
              >
                {eidMessage}
              </p>
            </div>

            <div className="relative z-10 mt-4 rounded-[18px] border border-white/10 bg-white/10 p-3.5 backdrop-blur-md">
              <div className="flex items-center justify-between gap-4">
                <div className="min-w-0 flex-1 space-y-1.5 text-[13.5px] leading-6 text-white/95">
                  <p>
                    <span className="font-semibold text-white">নাম:</span>{" "}
                    {studentName}
                  </p>
                  <p>
                    <span className="font-semibold text-white">স্টুডেন্ট আইডি:</span>{" "}
                    {studentId}
                  </p>
                  <p>
                    <span className="font-semibold text-white">বিভাগ:</span>{" "}
                    {department}
                  </p>
                  <p>
                    <span className="font-semibold text-white">সেশন:</span>{" "}
                    {session}
                  </p>
                </div>

                <div className="flex shrink-0 items-center justify-center">
                  <Image
                    src="/university-logo.png"
                    alt="University Logo"
                    width={80}
                    height={80}
                    className="h-[80px] w-[80px] object-contain"
                    priority
                  />
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-3.5 rounded-[18px] border border-white/10 bg-white/10 p-3.5 backdrop-blur-md">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0 flex-1 text-left">
                  <div
                    className={`mb-2 inline-flex rounded-full px-4 py-1 text-[12px] font-bold text-white ${paymentBadgeColor}`}
                  >
                    {paymentMethod}
                  </div>
                  <p className="truncate text-[19px] font-bold tracking-wide text-white">
                    {paymentNumber}
                  </p>
                  <p className="mt-1 text-[12px] text-white/75">
                    সালামি পাঠাতে এই নম্বরে পাঠান
                  </p>
                </div>

                <div className="shrink-0">
                  {qrImage ? (
                    <div className="rounded-[14px] bg-white p-1 shadow-[0_8px_18px_rgba(0,0,0,0.15)]">
                      <Image
                        src={qrImage}
                        alt={`${paymentMethod} QR Code`}
                        width={74}
                        height={74}
                        className="h-[74px] w-[74px] rounded-lg object-contain"
                        unoptimized
                      />
                    </div>
                  ) : (
                    <div className="flex h-[90px] w-[90px] items-center justify-center rounded-[14px] border border-dashed border-white/30 bg-white/10 text-center text-[11px] text-white/65">
                      QR Code
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="relative z-10 h-[54px]" />

            <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-0 flex justify-center opacity-[0.14]">
              <svg
                width="320"
                height="78"
                viewBox="0 0 320 78"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-[90%]"
              >
                <rect x="18" y="68" width="284" height="9" rx="2" fill="#D9FFF4" />
                <rect x="34" y="32" width="7" height="36" rx="3.5" fill="#D9FFF4" />
                <circle cx="37.5" cy="27" r="7.5" fill="#D9FFF4" />
                <rect x="279" y="32" width="7" height="36" rx="3.5" fill="#D9FFF4" />
                <circle cx="282.5" cy="27" r="7.5" fill="#D9FFF4" />

                <path
                  d="M78 68C78 54 89 43 103 43C117 43 128 54 128 68H78Z"
                  fill="#D9FFF4"
                />
                <path
                  d="M112 68C112 44 131 26 160 26C189 26 208 44 208 68H112Z"
                  fill="#D9FFF4"
                />
                <path
                  d="M192 68C192 54 203 43 217 43C231 43 242 54 242 68H192Z"
                  fill="#D9FFF4"
                />

                <path
                  d="M142 34C142 24 150 16 160 16C170 16 178 24 178 34H142Z"
                  fill="#D9FFF4"
                />
                <path
                  d="M160 18
                     C158.6 19.6 157.8 21.1 157.8 22.6
                     C157.8 24.1 158.9 25.3 160 26.5
                     C161.1 25.3 162.2 24.1 162.2 22.6
                     C162.2 21.1 161.4 19.6 160 18Z"
                  fill="#D9FFF4"
                />
                <circle cx="160" cy="15.5" r="1.7" fill="#D9FFF4" />
                <path
                  d="M164.8 8
                     A6 6 0 1 1 158.2 17.4
                     A4.7 4.7 0 1 0 164.8 8Z"
                  fill="#D9FFF4"
                />
              </svg>
            </div>
          </div>
        </section>
      </div>

      <footer className="mt-8 text-center text-sm font-medium text-slate-500">
        ঈদ মোবারক🌙 Made by Ifty Imam Bin Razzak
      </footer>
    </main>
  );
}