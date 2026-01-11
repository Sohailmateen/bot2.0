export default function Loading() {
    return (
        <div className="min-h-screen bg-bg-main pb-20 pt-32 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="animate-pulse">
                    {/* Header */}
                    <div className="flex flex-col items-center mb-16 space-y-4">
                        <div className="h-8 w-48 bg-slate-200 dark:bg-white/10 rounded-full"></div>
                        <div className="h-12 w-2/3 bg-slate-200 dark:bg-white/10 rounded-3xl"></div>
                        <div className="h-4 w-1/2 bg-slate-200 dark:bg-white/10 rounded-xl"></div>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="h-40 bg-slate-200 dark:bg-white/5 rounded-3xl"></div>
                        ))}
                    </div>

                    {/* Content Area */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2 space-y-6">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="h-64 bg-slate-200 dark:bg-white/5 rounded-3xl"></div>
                            ))}
                        </div>
                        <div className="space-y-6">
                            {[1, 2].map((i) => (
                                <div key={i} className="h-80 bg-slate-200 dark:bg-white/5 rounded-3xl"></div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
