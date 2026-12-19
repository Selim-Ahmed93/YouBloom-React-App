import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useBookmarks } from '../context/BookmarksContext';

function getInitials(name = '') {
  return (
    name
      .trim()
      .split(/\s+/)
      .map((part) => part[0])
      .slice(0, 2)
      .join('')
      .toUpperCase() || 'YB'
  );
}

function getAvatarUrl(user) {
  const avatarIndex = ((Number(user?.id) || 1) % 70) + 1;
  return `https://i.pravatar.cc/150?img=${avatarIndex}`;
}

export default function UserCard({ user }) {
  const [imgError, setImgError] = useState(false);
  const { isBookmarked, toggleBookmark } = useBookmarks();

  const saved = isBookmarked(user.id);
  const initials = getInitials(user.name);
  const avatarUrl = getAvatarUrl(user);

  const handleBookmarkClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleBookmark(user.id);
  };

  return (
    <Link
      to={`/users/${user.id}`}
      className="group relative bg-white rounded-2xl border border-slate-200/90 hover:border-rose-300 p-5 shadow-xs hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between gap-4 overflow-hidden"
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-rose-600 via-rose-500 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity"
      />

      {/* Header with Profile Pic & Bookmark Button */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="relative w-13 h-13 shrink-0">
            {!imgError ? (
              <img
                src={avatarUrl}
                alt={`${user.name} profile`}
                loading="lazy"
                onError={() => setImgError(true)}
                className="w-13 h-13 rounded-2xl object-cover ring-2 ring-slate-100 group-hover:ring-rose-200 transition"
              />
            ) : (
              <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-rose-600 to-rose-800 text-white font-semibold text-sm flex items-center justify-center shadow-xs">
                {initials}
              </div>
            )}
            <span
              title="Active Member"
              className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 ring-2 ring-white"
            />
          </div>

          <div className="min-w-0">
            <h2 className="font-semibold text-slate-900 group-hover:text-rose-700 transition-colors truncate text-base">
              {user.name}
            </h2>
            <p className="text-xs text-slate-500 truncate mt-0.5">
              @{user.username}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleBookmarkClick}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${user.name} from saved` : `Save ${user.name}`}
          title={saved ? 'Saved' : 'Save member'}
          className={`shrink-0 px-2.5 py-1 rounded-lg text-xs font-medium border transition ${
            saved
              ? 'bg-rose-50 text-rose-700 border-rose-200'
              : 'bg-slate-50 text-slate-500 border-slate-200 hover:text-slate-800 hover:border-slate-300'
          }`}
        >
          {saved ? 'Saved' : 'Save'}
        </button>
      </div>

      {/* Info Pills / Details */}
      <div className="space-y-2 text-xs sm:text-sm text-slate-600 border-t border-slate-100 pt-3.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-slate-400 shrink-0">Email</span>
          <span className="truncate font-medium text-slate-700">{user.email}</span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-slate-400 shrink-0">Company</span>
          <span className="truncate font-medium text-slate-700">
            {user.company?.name || 'N/A'}
          </span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-slate-400 shrink-0">City</span>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-700">
            {user.address?.city || 'N/A'}
          </span>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="flex items-center justify-between text-xs font-semibold text-rose-700 pt-2 border-t border-slate-100/80">
        <span>Inspect profile</span>
        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-rose-50 group-hover:bg-rose-700 group-hover:text-white transition-colors">
          →
        </span>
      </div>
    </Link>
  );
}