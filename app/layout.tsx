import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Baggate — Big Fits. Smaller Prices.",
  description: "Find your new daily obsession with Baggate premium denim.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        {/* Restore an explicit override before the first paint. CSS handles the system default. */}
        <script dangerouslySetInnerHTML={{ __html: `
          try {
            const theme = localStorage.getItem("baggate-theme");
            if (theme === "light" || theme === "dark") document.documentElement.dataset.theme = theme;
          } catch {}
        ` }} />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
