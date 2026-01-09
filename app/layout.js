import Navbar from "@/components/Navbar";
import { ThemeProvider } from "../components/theme-provider";
import "./globals.css";

export const metadata = {
  title: "Spott",
  description: "Platform to discover, create and manage events.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-linear-to-br from-gray-950 via-zinc-900 to-stone-900 text-white">
        {/* Theme */}
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {/* Header */}
          <header>
            <Navbar />
          </header>
          {/* Main content */}
          <main className="relative min-h-screen mx-auto container pt-40 md:pt-32 ">
            {/* 2 Circles */}
            <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden">
              <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-pink-600/20 blur-3xl" />
              <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-orange-600/20 blur-3xl" />
            </div>
            {/* Content */}
            <div className="relative z-10">{children}</div>
          </main>
          {/* Footer */}
          <footer></footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
