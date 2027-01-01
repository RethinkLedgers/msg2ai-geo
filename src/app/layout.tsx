import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "msg2ai has moved",
  robots: { index: false, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
