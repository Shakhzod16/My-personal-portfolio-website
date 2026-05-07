import dynamic from "next/dynamic";
import { routing } from "@/i18n/routing";

const CVPage = dynamic(
  () =>
    import("@/components/sections/CVPage").then((m) => m.CVPage),
  {
    ssr: false,
    loading: () => (
      <div
        style={{
          minHeight: "100vh",
          background: "#0a0a0a",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "16px",
        }}
      >
        <div
          style={{
            width: "48px",
            height: "48px",
            border: "3px solid #14b8a6",
            borderTopColor: "transparent",
            borderRadius: "50%",
            animation: "spin 0.8s linear infinite",
          }}
        />
        <p
          style={{
            color: "#14b8a6",
            fontSize: "14px",
            fontFamily: "sans-serif",
          }}
        >
          Yuklanmoqda...
        </p>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    ),
  },
);

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default function CVPageRoute() {
  return <CVPage />;
}
