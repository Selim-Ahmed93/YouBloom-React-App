export function UsersSkeletonGrid() {
  return (
    <div
      aria-label="Loading users"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
    >
      {Array.from({ length: 6 }).map((_, idx) => (
        <div
          key={idx}
          className="bg-white rounded-2xl border border-slate-200 p-5 animate-pulse space-y-4"
        >
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-slate-200" />
            <div className="space-y-2 flex-1">
              <div className="h-4 bg-slate-200 rounded w-2/3" />
              <div className="h-3 bg-slate-100 rounded w-1/2" />
            </div>
          </div>
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <div className="h-3 bg-slate-100 rounded w-4/5" />
            <div className="h-3 bg-slate-100 rounded w-3/5" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ErrorAlert({ message, onRetry }) {
  return (
    <div
      role="alert"
      className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center max-w-lg mx-auto"
    >
      <p className="text-sm font-semibold text-red-800">Something went wrong</p>
      <p className="mt-1 text-sm text-red-600">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 px-4 py-2 rounded-lg bg-red-700 hover:bg-red-800 text-white text-sm font-medium transition cursor-pointer"
        >
          Try Again
        </button>
      )}
    </div>
  );
}