export default function PortfolioPage() {
    return (
        <main className="min-h-screen pt-40 px-8 bg-[#0b1120] text-white">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-4xl md:text-6xl font-serif mb-8">Portfolio</h1>
                <p className="text-gray-400">Our curated universe of global prestige.</p>

                {/* We will add your Sanity grid here next! */}
                <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* Project cards will go here */}
                    <div className="h-64 border border-gray-800 flex items-center justify-center text-gray-600">
                        Project Gallery Loading...
                    </div>
                </div>
            </div>
        </main>
    );
}