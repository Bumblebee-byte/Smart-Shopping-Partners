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
        <Header />
        
        {/* Add pt-28 (or the height of your header) here to clear the fixed element */}
        <main className="pt-28">
            {children}
        </main>
      </body>
    </html>
  );
}