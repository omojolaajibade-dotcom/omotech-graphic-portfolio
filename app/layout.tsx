
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Omotech Creative Portfolio | Omojola Ajibade",
  description:
    "Explore professional graphic design, branding, corporate design, advertising and creative projects by Omojola Ajibade.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
