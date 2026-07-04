import Header from "@/components/layout/Header";
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      {/* Added suppressHydrationWarning to fix hydration errors from browser extensions */}
      <body className="bg-[#0b1120] text-white" suppressHydrationWarning={true}>
        <Header />
        
        {/* Padding applied globally here to prevent header overlap */}
        <main className="pt-28">
            {children}
        </main>
      </body>
    </html>
  );
}