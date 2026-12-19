import { useEffect, useState, useCallback } from 'react';
import { Link, useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { ErrorAlert } from '../components/Loader';
import { fetchUserById } from '../services/usersService';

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

function getAvatarUrl(userId) {
  const avatarIndex = ((Number(userId) || 1) % 70) + 1;
  return `https://i.pravatar.cc/200?img=${avatarIndex}`;
}

export default function UserDetailPage() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [imgError, setImgError] = useState(false);
  const [copiedField, setCopiedField] = useState('');

  const loadUser = useCallback(
    async (signal) => {
      setLoading(true);
      setError('');
      setImgError(false);
      try {
        const data = await fetchUserById(id, signal);
        setUser(data);
      } catch (err) {
        if (err.name === 'AbortError') return;
        setError(err.message || 'Unable to load user details.');
      } finally {
        if (!signal?.aborted) {
          setLoading(false);
        }
      }
    },
    [id]
  );

  useEffect(() => {
    const controller = new AbortController();
    loadUser(controller.signal);
    return () => controller.abort();
  }, [loadUser]);

  const handleCopy = async (value, field) => {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(''), 1800);
    } catch {
      setCopiedField('');
    }
  };

  const initials = getInitials(user?.name);
  const avatarUrl = getAvatarUrl(user?.id ?? id);

  const formattedAddress = user?.address
    ? `${user.address.suite ? `${user.address.suite}, ` : ''}${user.address.street}, ${user.address.city} - ${user.address.zipcode}`
    : 'N/A';

  const mapsUrl = user?.address?.geo
    ? `https://www.google.com/maps?q=${encodeURIComponent(
        `${user.address.geo.lat},${user.address.geo.lng}`
      )}`
    : null;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-6 flex items-center justify-between gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-rose-700 transition"
          >
            <span>←</span>
            <span>Back to Main Page</span>
          </Link>

          {user && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Active Profile
            </span>
          )}
        </div>

        {loading && (
          <div
            aria-label="Loading user profile"
            className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 animate-pulse space-y-6"
          >
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-2xl bg-slate-200" />
              <div className="space-y-2 flex-1">
                <div className="h-6 bg-slate-200 rounded w-1/2" />
                <div className="h-4 bg-slate-100 rounded w-1/3" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
              <div className="h-32 bg-slate-100 rounded-2xl" />
              <div className="h-32 bg-slate-100 rounded-2xl" />
            </div>
          </div>
        )}

        {!loading && error && (
          <ErrorAlert message={error} onRetry={() => loadUser()} />
        )}

        {!loading && !error && user && (
          <article className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden">
            {/* Top Profile Banner */}
            <div className="relative bg-gradient-to-r from-slate-950 via-slate-900 to-rose-950 px-6 sm:px-8 py-8 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="flex items-center gap-4 sm:gap-5">
                <div className="relative w-20 h-20 shrink-0">
                  {!imgError ? (
                    <img
                      src={avatarUrl}
                      alt={`${user.name} profile`}
                      onError={() => setImgError(true)}
                      className="w-20 h-20 rounded-2xl object-cover ring-2 ring-white/30 shadow-lg"
                    />
                  ) : (
                    <div className="w-20 h-20 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-2xl font-bold tracking-wide">
                      {initials}
                    </div>
                  )}
                  <span
                    title="Active Member"
                    className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 ring-2 ring-slate-900"
                  />
                </div>

                <div className="min-w-0">
                  <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white/10 text-rose-200 border border-white/15 mb-2">
                    Member #{user.id}
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-bold tracking-tight truncate">
                    {user.name}
                  </h1>
                  <p className="text-sm text-rose-200 mt-0.5 truncate">
                    @{user.username}
                    {user.website ? ` • ${user.website}` : ''}
                  </p>
                </div>
              </div>

              <Link
                to="/"
                className="self-start sm:self-auto px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs sm:text-sm font-medium text-white transition shrink-0"
              >
                ← Back to List
              </Link>
            </div>

            {/* Details Grid */}
            <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Contact Details: Email & Phone */}
              <section className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5 space-y-4">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Contact Information
                </h2>

                <div className="space-y-4 text-sm">
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <span className="block text-xs text-slate-500">Email</span>
                      <a
                        href={`mailto:${user.email}`}
                        className="font-medium text-rose-700 hover:underline break-all"
                      >
                        {user.email}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(user.email, 'email')}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 shrink-0"
                    >
                      {copiedField === 'email' ? 'Copied' : 'Copy'}
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <span className="block text-xs text-slate-500">Phone</span>
                      <a
                        href={`tel:${user.phone}`}
                        className="font-medium text-slate-900 hover:text-rose-700"
                      >
                        {user.phone}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(user.phone, 'phone')}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 shrink-0"
                    >
                      {copiedField === 'phone' ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                </div>
              </section>

              {/* Company Details */}
              <section className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5 space-y-4">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Company Details
                </h2>

                <div className="space-y-2.5 text-sm">
                  <div>
                    <span className="block text-xs text-slate-500">Company Name</span>
                    <p className="font-semibold text-slate-900">
                      {user.company?.name || 'N/A'}
                    </p>
                  </div>

                  {user.company?.catchPhrase && (
                    <div>
                      <span className="block text-xs text-slate-500">Tagline</span>
                      <p className="italic text-slate-700">
                        “{user.company.catchPhrase}”
                      </p>
                    </div>
                  )}

                  {user.company?.bs && (
                    <div>
                      <span className="block text-xs text-slate-500">Focus Area</span>
                      <p className="text-slate-600 capitalize">{user.company.bs}</p>
                    </div>
                  )}
                </div>
              </section>

              {/* Address Details */}
              <section className="md:col-span-2 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5 space-y-3">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Address
                </h2>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm">
                  <p className="font-medium text-slate-900">{formattedAddress}</p>
                  <div className="flex flex-wrap items-center gap-2">
                    {user.address?.geo && (
                      <span className="text-xs font-mono px-3 py-1.5 rounded-full bg-white border border-slate-200 text-slate-600">
                        Lat: {user.address.geo.lat}, Lng: {user.address.geo.lng}
                      </span>
                    )}
                    {mapsUrl && (
                      <a
                        href={mapsUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs font-medium px-3 py-1.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100 transition"
                      >
                        Open in Google Maps ↗
                      </a>
                    )}
                  </div>
                </div>
              </section>
            </div>
          </article>
        )}
      </main>
    </div>
  );
}