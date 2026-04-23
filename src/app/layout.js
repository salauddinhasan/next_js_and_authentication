import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

 ;
 ;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`  h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar/>
        <main>
          {children}
        </main>
      </body>
    </html>
  );
}
