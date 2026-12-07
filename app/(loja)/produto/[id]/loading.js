export default function Loading() {
    return (
        <div className="space-y-6" aria-busy="true" aria-live="polite">
            <div className="h-4 w-40 animate-pulse rounded bg-slate-200" />

            <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
                <div className="aspect-square w-full animate-pulse rounded-lg bg-slate-200" />

                <div className="space-y-4">
                    <div className="h-4 w-24 animate-pulse rounded bg-slate-200" />
                    <div className="h-9 w-3/4 animate-pulse rounded bg-slate-200" />
                    <div className="h-8 w-32 animate-pulse rounded bg-slate-200" />
                    <div className="h-7 w-36 animate-pulse rounded-full bg-slate-200" />
                    <div className="space-y-2 border-t border-slate-200 pt-4">
                        <div className="h-4 w-24 animate-pulse rounded bg-slate-200" />
                        <div className="h-4 w-full animate-pulse rounded bg-slate-200" />
                        <div className="h-4 w-full animate-pulse rounded bg-slate-200" />
                        <div className="h-4 w-2/3 animate-pulse rounded bg-slate-200" />
                    </div>
                </div>
            </div>
        </div>
    );
}
