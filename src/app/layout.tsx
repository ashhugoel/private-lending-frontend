
import "./globals.css";
import Navbar from "@/component/navbar";
import SolProvider from "@/app/solanaprovider"
import Poweredby from "@/component/poweredby";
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
        <SolProvider >
          {/* <Navbar /> */}
          {children}

        </SolProvider >

        <Poweredby />
      </body>
    </html>
  );
}
