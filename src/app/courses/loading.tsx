export default function Loading() {
    return (
        <div className="min-h-screen bg-bg-main pb-20 pt-32 px-6">
            <div className="max-w-7xl mx-auto">
                {/* Header Skeleton */}
                <div className="animate-pulse mb-16 max-w-3xl">
                    <div className="h-6 w-32 bg-slate-200 dark:bg-white/10 rounded-full mb-6"></div>
                    <div className="h-16 w-3/4 bg-slate-200 dark:bg-white/10 rounded-3xl mb-4"></div>
                    <div className="h-4 w-full bg-slate-200 dark:bg-white/10 rounded-xl mb-2"></div>
                    <div className="h-4 w-2/3 bg-slate-200 dark:bg-white/10 rounded-xl"></div>
                </div>

                {/* Control Bar Skeleton */}
                <div className="animate-pulse h-16 w-full bg-slate-200 dark:bg-white/10 rounded-2xl mb-12"></div>

                {/* Grid Skeleton */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                        <div key={i} className="bg-white dark:bg-white/5 rounded-3xl p-6 h-80 animate-pulse border border-slate-200 dark:border-white/5">
                            <div className="flex justify-between mb-4">
                                <div className="h-6 w-16 bg-slate-200 dark:bg-white/10 rounded-lg"></div>
                                <div className="h-4 w-12 bg-slate-200 dark:bg-white/10 rounded-lg"></div>
                            </div>
                            <div className="h-8 w-3/4 bg-slate-200 dark:bg-white/10 rounded-xl mb-4"></div>
                            <div className="flex gap-2 mb-6">
                                <div className="h-6 w-20 bg-slate-200 dark:bg-white/10 rounded-md"></div>
                                <div className="h-6 w-20 bg-slate-200 dark:bg-white/10 rounded-md"></div>
                            </div>
                            <div className="h-20 w-full bg-slate-200 dark:bg-white/10 rounded-xl mb-4"></div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
