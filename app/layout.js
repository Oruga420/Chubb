import "./globals.css";
import { Baloo_2, DM_Sans } from "next/font/google";

const baloo = Baloo_2({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

export const metadata = {
  title: "Alejandro De La Mora | AI Solutions Architect",
  description:
    "Resume site for Alejandro De La Mora highlighting AI solutions architecture expertise.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${baloo.variable} ${dmSans.variable}`}>{children}</body>
    </html>
  );
}
