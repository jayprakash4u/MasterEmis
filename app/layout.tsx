import type {Metadata} from "next";
import {Outfit} from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-outfit",
});

export const metadata:Metadata={title:"Masteremis — Run Your School Smarter",description:"A connected school management platform for modern educational institutions."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" className={outfit.variable}><body>{children}</body></html>}
