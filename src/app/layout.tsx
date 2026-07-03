import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Preloader from "@/components/layout/Preloader"; // Import the preloader

export const metadata: Metadata = {
    title: "Smart Shopping - India's Premier Retail Growth Partner",
    description: "Premium retail careers, brand portfolio, and store locations.",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
        <body className="antialiased flex flex-col min-h-screen bg-[#0b1120]" suppressHydrationWarning>
        {/* The preloader sits here, showing first, then fading out */}
        <Preloader />

        {/* Everything else remains the same */}
        <Header />
        <main className="flex-grow">
            {children}
        </main>
        </body>
        </html>
    );
}