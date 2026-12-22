import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HCMIS | Nyakabungo Health Center",
  description:
    "Health Center Management Information System for Nyakabungo Health Center.",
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
