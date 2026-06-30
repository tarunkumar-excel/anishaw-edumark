import type { Metadata } from "next";
import "./globals.css";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "Anishaw Edu Mark | Sales & Services – Computer Education Institute",
  description:
    "Anishaw Edu Mark Sales & Services — Diploma, Certificate, Vocational, Programming, Digital Marketing, Data Analysis courses and more. Enroll today!",
  keywords:
    "computer courses, diploma, certificate, programming, digital marketing, data analysis, skill development, Anishaw Edu Mark",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=DM+Sans:wght@300;400;500;600;700&family=Bebas+Neue&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-navy text-white antialiased">
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
