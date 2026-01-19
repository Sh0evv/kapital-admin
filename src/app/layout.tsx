import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { Briefcase, Newspaper, ScrollText } from "lucide-react";
import { Providers } from "./Providers";
import AccountMenu from "./components/AccountMenu"; // client component

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#F9FAFB]`}>
        <div className="flex items-center justify-between px-[80px] h-[80px] bg-white shadow-md">
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="logo" />
          </div>

          <div className="flex items-center gap-[50px]">
            <Link href="/news" className="flex items-center gap-2 text-[#111827] font-semibold hover:text-[#FFA900] transition">
              <Newspaper className="w-5 h-5" />
              Новости
            </Link>

            <Link href="/vacancies" className="flex items-center gap-2 text-[#111827] font-semibold hover:text-[#FFA900] transition">
              <Briefcase className="w-5 h-5" />
              Вакансии
            </Link>

            <Link href="/zayavki" className="flex items-center gap-2 text-[#111827] font-semibold hover:text-[#FFA900] transition">
              <ScrollText className="w-5 h-5" />
              Заявки
            </Link>
          </div>

          {/* Dropdown с аккаунтом и logout */}
          <AccountMenu />
        </div>

        <Providers>
          <main className="px-[80px] pt-[40px]">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
