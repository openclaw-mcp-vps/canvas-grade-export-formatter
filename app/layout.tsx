import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Canvas Grade Export Formatter",
  description: "Export Canvas grades to any format required by your school system or registrar."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="2f086822-e13d-4527-aba7-25cc73ec356a"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
