import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "sonner";
import { SessionProvider } from "@/components/providers/session-provider";

export const metadata: Metadata = {
  title: "GymPro — Elite Fitness Management Platform",
  description:
    "The all-in-one gym management system for admins, trainers, and members. Built for serious fitness professionals.",
  keywords: ["gym management", "fitness app", "workout tracking", "gym saas"],
  authors: [{ name: "GymPro Team" }],
  robots: "index, follow",
  openGraph: {
    title: "GymPro — Elite Fitness Management Platform",
    description: "The all-in-one gym management system for admins, trainers, and members.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <SessionProvider>
          {children}
          <Toaster
            position="top-right"
            theme="dark"
            richColors
            toastOptions={{
              style: {
                background: "rgba(15, 18, 35, 0.95)",
                border: "1px solid rgba(255,255,255,0.08)",
                color: "#f8fafc",
              },
            }}
          />
        </SessionProvider>
      </body>
    </html>
  );
}
