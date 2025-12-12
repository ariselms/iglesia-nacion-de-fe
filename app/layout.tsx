import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import MainFooter from "@/components/global/layouts/main/MainFooter";
import MainHeader from "@/components/global/layouts/main/MainHeader";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Iglesia Nación de Fe - Maryland",
  description: "Bienvenido a la Iglesia Nación de Fe en Maryland, un lugar donde la fe y la comunidad se unen para glorificar a Dios. Explora nuestras creencias, eventos y cómo puedes unirte a nuestra comunidad.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
		<html lang="en">
			<head>
				<link rel="icon" type="image/x-icon" href="/icon/icon-128x128.png" />
			</head>
			<body
				className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <MainHeader />
				{children}
        <MainFooter />
			</body>
		</html>
	);
}
