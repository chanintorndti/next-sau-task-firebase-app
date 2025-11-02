import type { Metadata } from "next";
import { Kanit } from "next/font/google";
import "./globals.css";

const kanit = Kanit({
  subsets: ["thai"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Manage Task App by NinniN SAU",
  description: "เว็บแอปพลิเคชันสำหรับจัดการงานที่พัฒนาโดย NinniN SAU โดยใช้ Next.js, React และ TypeScript",
  keywords: ["Manage Task App", "NinniN SAU", "Next.js", "React", "TypeScript"],
  authors: [{ name: "NinniN SAU", url: "https://github.com/NinniN-SAU" }],
};

export default function RootLayout({ children,}: Readonly<{children: React.ReactNode;}>) {
  return (
    <html lang="en">
      <body className={`${kanit.className}`} >
        {children}
      </body>
    </html>
  );
}
