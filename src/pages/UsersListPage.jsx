import { useEffect, useMemo, useState, useCallback } from 'react';
import Navbar from '../components/Navbar';
import UserCard from '../components/UserCard';
import { UsersSkeletonGrid, ErrorAlert } from '../components/Loader';
import { fetchUsers } from '../services/usersService';

export default function UsersListPage() {
  const [users, setUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadUsers = useCallback(async (signal) => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchUsers(signal);
      setUsers(data);
    } catch (err) {
      if (err.name === 'AbortError') return;
      setError(err.message || 'Unable to load directory data.');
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
    const q = searchQuery.trim().toLowerCase();
    if (!q) return users;

    return users.filter((u) => {
      const name = u.name?.toLowerCase() || '';
      const username = u.username?.toLowerCase() || '';
      const email = u.email?.toLowerCase() || '';
      const company = u.company?.name?.toLowerCase() || '';
      const city = u.address?.city?.toLowerCase() || '';
      return (
        name.includes(q) ||
        username.includes(q) ||
        email.includes(q) ||
        company.includes(q) ||
        city.includes(q)
      );
    });
  }, [users, searchQuery]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Members Directory
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Search and select any profile to inspect email, phone, company, and address.
            </p>
          </div>

          <div className="w-full md:w-80 relative">
            <label htmlFor="search-users" className="sr-only">
              Search users
            </label>
            <input
              id="search-users"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, email, company, city..."
              className="w-full rounded-xl bg-white border border-slate-300 focus:border-rose-600 focus:ring-2 focus:ring-rose-100 px-4 py-2.5 pr-9 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {!loading && !error && (
          <div className="mb-4 text-xs sm:text-sm text-slate-500 flex items-center justify-between">
            <span>
              Showing <strong className="text-slate-800">{filteredUsers.length}</strong> of{' '}
              <strong className="text-slate-800">{users.length}</strong> profiles
            </span>
          </div>
        )}

        {loading && <UsersSkeletonGrid />}

        {!loading && error && (
          <ErrorAlert message={error} onRetry={() => loadUsers()} />
        )}

        {!loading && !error && filteredUsers.length === 0 && (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
            <p className="text-base font-semibold text-slate-800">No matching profiles found</p>
            <p className="mt-1 text-sm text-slate-500">
              Try searching with a different keyword or clear the search filter.
            </p>
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="mt-4 px-4 py-2 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition cursor-pointer"
              >
                Reset Search
              </button>
            )}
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