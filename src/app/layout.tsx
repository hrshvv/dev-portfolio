import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { profile } from "@/data/profile";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileTabBar } from "@/components/layout/MobileTabBar";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { PageViewTracker } from "@/components/ui/PageViewTracker";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import { OnekoCat } from "@/components/ui/OnekoCat";
import { Preloader } from "@/components/ui/Preloader";
import { SoundEffects } from "@/components/ui/SoundEffects";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: `${profile.name} — ${profile.role}`,
    template: `%s | ${profile.name}`,
  },
  description: profile.tagline,
  openGraph: {
    title: `${profile.name} — ${profile.role}`,
    description: profile.tagline,
    url: profile.siteUrl,
    siteName: profile.brand,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — ${profile.role}`,
    description: profile.tagline,
  },
};

const themeInitScript = `
(function() {
  try {
    var theme = localStorage.getItem('theme');
    if (theme === 'light') {
      document.documentElement.classList.remove('dark');
      document.documentElement.setAttribute('data-theme', 'light');
      document.documentElement.style.colorScheme = 'light';
    } else {
      document.documentElement.classList.add('dark');
      document.documentElement.setAttribute('data-theme', 'dark');
      document.documentElement.style.colorScheme = 'dark';
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`dark ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="relative flex min-h-screen flex-col pb-24 text-zinc-900 antialiased md:pb-0 dark:text-zinc-50">
        <ThemeProvider>
          <Preloader />
          <SoundEffects />
          <SmoothScroll />
          <PageViewTracker />
          <OnekoCat />
          <div
            aria-hidden="true"
            className="bg-grid pointer-events-none fixed inset-0 -z-10"
          />
          <Navbar />
          <main className="mx-auto w-full max-w-3xl flex-1 px-6">
            {children}
          </main>
          <Footer />
          <MobileTabBar />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
