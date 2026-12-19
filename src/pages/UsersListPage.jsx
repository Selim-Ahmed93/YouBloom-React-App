import { useEffect, useState, useMemo, useCallback } from 'react';
import Navbar from '../components/Navbar';
import UserCard from '../components/UserCard';
import { UsersGridSkeleton, ErrorAlert } from '../components/Loader';
import { fetchUsers } from '../services/usersService';
import { useBookmarks } from '../context/BookmarksContext';

export default function UsersListPage() {
  const [users, setUsers] = useState([]);
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('name-asc');
  const [savedOnly, setSavedOnly] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { bookmarks } = useBookmarks();

  const loadUsers = useCallback(async (signal) => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchUsers(signal);
      setUsers(data);
    } catch (err) {
      if (err.name === 'AbortError') return;
      setError(err.message || 'Unable to load directory users.');
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadUsers(controller.signal);
    return () => controller.abort();
  }, [loadUsers]);

  const filteredUsers = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = users.filter((user) => {
      if (savedOnly && !bookmarks.includes(Number(user.id))) {
        return false;
      }
      if (!q) return true;

      return (
        user.name?.toLowerCase().includes(q) ||
        user.username?.toLowerCase().includes(q) ||
        user.email?.toLowerCase().includes(q) ||
        user.company?.name?.toLowerCase().includes(q) ||
        user.address?.city?.toLowerCase().includes(q)
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'company-asc') {
        return (a.company?.name || '').localeCompare(b.company?.name || '');
      }
      if (sortBy === 'city-asc') {
        return (a.address?.city || '').localeCompare(b.address?.city || '');
      }
      return (a.name || '').localeCompare(b.name || '');
    });
  }, [users, query, sortBy, savedOnly, bookmarks]);

  const hasFilters = Boolean(query.trim()) || savedOnly || sortBy !== 'name-asc';

  const clearFilters = () => {
    setQuery('');
    setSavedOnly(false);
    setSortBy('name-asc');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Members Directory
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              {loading
                ? 'Loading members from JSONPlaceholder...'
                : `Showing ${filteredUsers.length} of ${users.length} members`}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Escape') setQuery('');
              }}
              placeholder="Search name, email, company, city..."
              aria-label="Search members"
              className="w-full sm:w-72 px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500 transition"
            />

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort members"
              className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500 transition"
            >
              <option value="name-asc">Sort: Name (A–Z)</option>
              <option value="company-asc">Sort: Company (A–Z)</option>
              <option value="city-asc">Sort: City (A–Z)</option>
            </select>

            <button
              type="button"
              onClick={() => setSavedOnly((prev) => !prev)}
              aria-pressed={savedOnly}
              className={`px-3.5 py-2.5 rounded-xl text-sm font-medium border transition shrink-0 ${
                savedOnly
                  ? 'bg-rose-700 text-white border-rose-700'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
              }`}
            >
              Saved ({bookmarks.length})
            </button>

            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="px-3 py-2.5 rounded-xl text-xs font-medium text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 transition shrink-0"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {loading && <UsersGridSkeleton />}

        {!loading && error && (
          <ErrorAlert message={error} onRetry={() => loadUsers()} />
        )}

        {!loading && !error && filteredUsers.length === 0 && (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-3">
            <p className="text-slate-700 font-medium">
              No members match your current filter.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="px-4 py-2 rounded-xl bg-rose-700 text-white text-sm font-medium hover:bg-rose-800 transition"
            >
              Clear filters
            </button>
          </div>
        )}

        {!loading && !error && filteredUsers.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredUsers.map((user) => (
              <UserCard key={user.id} user={user} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}