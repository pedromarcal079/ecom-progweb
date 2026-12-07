export default function Loading() {
    return (
        <div className="space-y-4" aria-busy="true" aria-live="polite">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-2">
                    <div className="h-8 w-52 animate-pulse rounded bg-slate-200" />
                    <div className="h-4 w-64 max-w-full animate-pulse rounded bg-slate-200" />
                </div>
                <div className="h-10 w-36 animate-pulse rounded-md bg-slate-200" />
            </div>

            <div className="overflow-x-auto rounded-lg border border-slate-200">
                <div className="min-w-full divide-y divide-slate-200">
                    <div className="grid grid-cols-5 gap-4 bg-slate-50 px-4 py-3">
                        <div className="h-4 animate-pulse rounded bg-slate-200" />
                        <div className="h-4 animate-pulse rounded bg-slate-200" />
                        <div className="h-4 animate-pulse rounded bg-slate-200" />
                        <div className="h-4 animate-pulse rounded bg-slate-200" />
                        <div className="h-4 animate-pulse rounded bg-slate-200" />
                    </div>
                    {Array.from({ length: 5 }).map((_, index) => (
                        <div key={index} className="grid grid-cols-5 gap-4 bg-white px-4 py-4">
                            <div className="h-12 w-12 animate-pulse rounded bg-slate-200" />
                            <div className="h-4 animate-pulse rounded bg-slate-200" />
                            <div className="h-4 animate-pulse rounded bg-slate-200" />
                            <div className="h-4 animate-pulse rounded bg-slate-200" />
                            <div className="h-8 animate-pulse rounded bg-slate-200" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
