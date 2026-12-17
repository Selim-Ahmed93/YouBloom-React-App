import { Link } from 'react-router-dom';

export default function UserCard({ user }) {
  const initials = user.name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <Link
      to={`/users/${user.id}`}
      className="group bg-white rounded-2xl border border-slate-200 hover:border-rose-300 p-5 shadow-xs hover:shadow-md transition flex flex-col justify-between gap-4"
    >
      <div className="flex items-start gap-3.5">
        <div className="w-11 h-11 shrink-0 rounded-full bg-rose-50 text-rose-700 border border-rose-200 font-semibold text-sm flex items-center justify-center group-hover:bg-rose-700 group-hover:text-white transition">
          {initials}
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="font-semibold text-slate-900 group-hover:text-rose-700 transition truncate">
            {user.name}
          </h2>
          <p className="text-xs text-slate-500 truncate">@{user.username}</p>
        </div>
      </div>

      <div className="space-y-1.5 text-sm text-slate-600 border-t border-slate-100 pt-3">
        <p className="truncate">
          <span className="text-slate-400 mr-1.5">Email:</span>
          {user.email}
        </p>
        <p className="truncate">
          <span className="text-slate-400 mr-1.5">Company:</span>
          {user.company?.name}
        </p>
        <p className="truncate">
          <span className="text-slate-400 mr-1.5">City:</span>
          {user.address?.city}
        </p>
      </div>

      <div className="flex items-center justify-between text-xs font-medium text-rose-700 pt-1">
        <span>View full details</span>
        <span className="group-hover:translate-x-1 transition-transform">→</span>
      </div>
    </Link>
  );
}