import type { Metadata } from "next";
import { Raleway } from "next/font/google";
import Navigation from "@/components/Navigation";
import "./globals.css";

const accentFont = Raleway({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-accent"
});

export const metadata: Metadata = {
  title: "Yerim Lee | Service Planner & Designer",
  description: "Designing for human possibilities. Portfolio of Yerim Lee, service planner and designer."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" data-lang="ko" suppressHydrationWarning>
      <head>
        {/* Restore the saved language before first paint. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.getItem('lang')==='en'){document.documentElement.dataset.lang='en';document.documentElement.lang='en'}}catch(e){}"
          }}
        />
        <link
          rel="stylesheet"
          as="style"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css"
        />
      </head>
      <body className={accentFont.variable}>
        <Navigation />
        <main className="app-main page-enter">{children}</main>
      </body>
    </html>
  );
}
