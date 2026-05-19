"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";

import { useRouter } from "@/i18n/routing";
import type { Locale } from "@/types";

const QRCode = dynamic(() => import("qrcode.react").then((m) => m.QRCodeSVG), {
  ssr: false,
  loading: () => (
    <div
      style={{
        width: 120,
        height: 120,
        background: "#1e293b",
        borderRadius: 8,
      }}
    />
  ),
});

const LOCALES: { value: Locale; label: string }[] = [
  { value: "uz", label: "O'zbekcha" },
  { value: "ru", label: "Русский" },
  { value: "en", label: "English" },
];

const CV_URL = "https://github.com/Shakhzod16";

type Props = {
  locale?: Locale;
};

export function CVPage({ locale }: Props) {
  const t = useTranslations("cv");
  const currentLocale = useLocale() as Locale;
  const router = useRouter();
  const [photoSrc] = useState("/avatar-placeholder.png");
  const [isDownloading, setIsDownloading] = useState(false);
  const activeLocale = locale ?? currentLocale;

  const handleDownloadPDF = async () => {
    setIsDownloading(true);
    try {
      const { default: html2canvas } = await import("html2canvas");
      const { default: jsPDF } = await import("jspdf");

      const element = document.getElementById("cv-content");
      if (!element) return;

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",
        logging: false,
      });

      const imgData = canvas.toDataURL("image/jpeg", 0.95);
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, "JPEG", 0, 0, pdfWidth, pdfHeight);
      pdf.save("Shahzod-Qosimov-CV.pdf");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f3f4f6] px-4 py-6 sm:px-6">
      <div className="no-print mx-auto flex w-full max-w-4xl items-center justify-between gap-3 pb-4">
        <Link
          href="/"
          className="rounded-md px-3 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-200"
        >
          {t("back_button")}
        </Link>

        <div className="flex items-center gap-2">
          <select
            aria-label="Language switcher"
            value={activeLocale}
            onChange={(event) => {
              router.replace("/cv", { locale: event.target.value as Locale });
            }}
            className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700"
          >
            {LOCALES.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleDownloadPDF}
            disabled={isDownloading}
            className="no-print rounded-md bg-[#111827] px-4 py-2 text-sm font-bold text-white transition hover:bg-black disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isDownloading ? "Yuklanmoqda..." : t("download_pdf")}
          </button>
        </div>
      </div>

      <div
        id="cv-content"
        className="cv-container mx-auto my-8 flex max-w-4xl overflow-hidden rounded-xl shadow-2xl"
      >
        <aside className="w-[35%] bg-[#0f172a] p-8 text-white">
          <div className="mb-6 flex justify-center">
            <Image
              src={photoSrc}
              alt="Shahzod Qosimov"
              width={150}
              height={150}
              className="h-36 w-36 rounded-full border-4 border-teal-500 object-cover"
            />
          </div>

          <h1 className="text-3xl font-extrabold leading-tight tracking-wide text-white">
            QOSIMOV
          </h1>
          <h2 className="mb-1 text-3xl font-extrabold leading-tight tracking-wide text-white">
            SHAHZOD
          </h2>
          <p className="mb-7 text-sm font-semibold text-teal-400">
            Frontend Dasturchi
          </p>

          <SectionHeadingLeft>{t("contact_title")}</SectionHeadingLeft>
          <ul className="mb-7 space-y-2 text-sm text-gray-200">
            <li>📞 +998 91 920 16 36</li>
            <li>💬 Telegram: @Shahzod_Qosimov</li>
            <li>🌐 github.com/Shakhzod16</li>
            <li>📍 Buxoro, O&apos;zbekiston</li>
          </ul>

          <SectionHeadingLeft>PORTFOLIO</SectionHeadingLeft>
          <div className="mb-7 rounded-lg bg-white p-3">
            <QRCode
              value={CV_URL}
              size={128}
              level="M"
              className="mx-auto block"
              includeMargin
            />
          </div>

          <SectionHeadingLeft>{t("job_status")}</SectionHeadingLeft>
          <ul className="space-y-2 text-sm text-gray-200">
            <li>- Darhol boshlash mumkin</li>
            <li>- Remote / Freelance</li>
          </ul>
        </aside>

        <main className="w-[65%] bg-white p-8 text-gray-800">
          <SectionHeadingRight>{t("profile_title")}</SectionHeadingRight>
          <p className="mb-6 text-sm leading-7 text-gray-700">
            React, TypeScript va Tailwind CSS yordamida zamonaviy va
            moslashuvchan web interfeyslar yaratadigan frontend dasturchi.
            Tezlik va toza UI arxitekturasiga e&apos;tibor qarataman.
          </p>

          <SectionHeadingRight>{t("skills_title")}</SectionHeadingRight>
          <ul className="mb-6 list-disc space-y-1.5 pl-5 text-sm text-gray-700">
            <li>HTML &amp; CSS (70%)</li>
            <li>JavaScript (50%)</li>
            <li>React + TypeScript (45%)</li>
            <li>Next.js (40%)</li>
            <li>Tailwind CSS</li>
            <li>Git &amp; GitHub (60%)</li>
            <li>Figma (65%)</li>
            <li>Python (30%)</li>
          </ul>

          <SectionHeadingRight>{t("achievements_title")}</SectionHeadingRight>
          <ul className="mb-6 list-disc space-y-1.5 pl-5 text-sm text-gray-700">
            <li>5+ responsiv web sayt yaratgan</li>
            <li>Next.js bilan SEO optimizatsiya</li>
            <li>3 tilli portfolio loyiha</li>
            <li>Figma dan kod yaratish tajribasi</li>
          </ul>

          <SectionHeadingRight>{t("projects_title")}</SectionHeadingRight>
          <ul className="space-y-2 text-sm text-gray-700">
            <li>
              <strong>E-Commerce App</strong> - Next.js, TypeScript, Tailwind
              asosida
            </li>
            <li>
              <strong>Weather Dashboard</strong> - React va real-time API
              integratsiya
            </li>
            <li>
              <strong>Portfolio Website</strong> - Animatsiyali, 3 tilli,
              dark/light mode
            </li>
            <li>
              <strong>Task Manager</strong> - React frontend + Python FastAPI
              backend
            </li>
          </ul>
        </main>
      </div>

    </div>
  );
}

function SectionHeadingLeft({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-3 border-b-2 border-teal-500 pb-1 text-sm font-bold uppercase tracking-wider text-teal-400">
      {children}
    </h3>
  );
}

function SectionHeadingRight({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-3 border-b-2 border-teal-500 pb-1 text-sm font-bold uppercase tracking-wider text-gray-800">
      {children}
    </h3>
  );
}
