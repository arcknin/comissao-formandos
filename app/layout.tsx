
import "./globals.css";

import { Header } from '../components/header/index'


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className="anti"
      >

     <Header />
     
        {children}
      </body>
    </html>
  );
}
