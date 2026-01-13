import type { Metadata } from "next";
import "@/styles/globals.css";
import "@/app/styles/30x.css";

export const metadata: Metadata = {
  title: "30X Tool Builder | Build AI-Powered Startup Tools",
  description: "Build AI-powered tools for your startup in minutes. Calculator, generators, analyzers and more.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="dark-mode">
      <body
        className="bg-30x-background min-h-screen antialiased"
        style={{ backgroundColor: '#0a0a0a', color: '#fafafa' }}
      >
        {children}
      </body>
    </html>
  );
}
