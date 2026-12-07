export default function Loading() {
    return (
        <div className="space-y-6" aria-busy="true" aria-live="polite">
            <div>
                <div className="h-8 w-40 animate-pulse rounded bg-slate-200" />
                <div className="mt-2 h-4 w-72 max-w-full animate-pulse rounded bg-slate-200" />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
                <div className="flex-1 space-y-2">
                    <div className="h-4 w-28 animate-pulse rounded bg-slate-200" />
                    <div className="h-10 w-full animate-pulse rounded-md bg-slate-200" />
                </div>
                <div className="h-10 w-full animate-pulse rounded-md bg-slate-200 sm:w-28" />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {Array.from({ length: 8 }).map((_, index) => (
                    <div key={index} className="overflow-hidden rounded-lg border border-slate-200 bg-white">
                        <div className="aspect-[4/3] w-full animate-pulse bg-slate-200" />
                        <div className="space-y-3 p-4">
                            <div className="h-5 w-3/4 animate-pulse rounded bg-slate-200" />
                            <div className="h-6 w-24 animate-pulse rounded bg-slate-200" />
                            <div className="h-4 w-20 animate-pulse rounded bg-slate-200" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
