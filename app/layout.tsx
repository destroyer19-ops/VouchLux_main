import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BackToTopButton from "@/components/BackToTopButton";
import VouchBotIcon from "@/components/VouchBotIcon";


export const metadata: Metadata = {
  title: "Vouchlux - Where Trust Becomes Home",
  description: "Luxury real estate development and investment in Nigeria.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`antialiased`}
      >
        <Header />
        <main>{children}</main>
        <Footer />
        
        {/* Floating Utility Icons */}
        <BackToTopButton />
        <VouchBotIcon />

        {/* Start of Tawk.to Script */}
        <script type="text/javascript" dangerouslySetInnerHTML={{ __html: `
          var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
          (function(){
            var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
            s1.async=true;
            s1.src='https://embed.tawk.to/69283dac690f6b196050d5e3/1jb2j1rgf';
            s1.charset='UTF-8';
            s1.setAttribute('crossorigin','*');
            s0.parentNode.insertBefore(s1,s0);
          })();
        `}} />
        {/* End of Tawk.to Script */}
      </body>
    </html>
  );
}
