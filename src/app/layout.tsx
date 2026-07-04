import Header from "@/components/layout/Header";
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#0b1120] text-white">
        {/* Header is fixed, so it sits outside the flow of main content */}
        <Header />
        
        {/* Main content starts below the header */}
        <main>{children}</main>
      </body>
    </html>
  );
}