import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Staff Portal",
  description: "Staff operations and task management portal",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
