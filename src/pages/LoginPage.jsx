import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Starts with '+' followed by 1-3 digit country code and 6-14 digits (e.g. +254712345678)
const PHONE_REGEX = /^\+[1-9]\d{0,2}\d{6,14}$/;

export default function LoginPage() {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();

  const [phoneInput, setPhoneInput] = useState('+254712345678');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const validatePhone = (value) => {
    const trimmed = value.trim();
    if (!trimmed) {
      return 'Phone number is required.';
    }
    if (!trimmed.startsWith('+')) {
      return 'Phone number must start with a country code (e.g., +254712345678).';
    }
    if (!PHONE_REGEX.test(trimmed)) {
      return 'Enter a valid international phone number (e.g., +254712345678).';
    }
    return '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationError = validatePhone(phoneInput);
    if (validationError) {
      setError(validationError);
      return;
    }

    setError('');
    setIsSubmitting(true);

    // Mock authentication delay for realistic UX
    setTimeout(() => {
      login(phoneInput);
      setIsSubmitting(false);
      navigate('/', { replace: true });
    }, 250);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-rose-950 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-white/95 backdrop-blur rounded-2xl shadow-2xl border border-slate-200/80 p-7 sm:p-8">
        <div className="mb-6">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wide bg-rose-50 text-rose-700 border border-rose-200">
            youbloom • React Demo
          </span>
          <h1 className="mt-4 text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Sign in with Phone
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Enter a phone number with country code to access the directory.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div>
            <label
              htmlFor="phone"
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              Phone Number
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="+254712345678"
              value={phoneInput}
              onChange={(e) => {
                setPhoneInput(e.target.value);
                if (error) setError('');
              }}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'phone-error' : 'phone-hint'}
              className={`w-full rounded-xl px-4 py-3 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 border transition outline-none ${
                error
                  ? 'border-red-500 bg-red-50/40 focus:ring-2 focus:ring-red-200'
                  : 'border-slate-300 bg-white focus:border-rose-600 focus:ring-2 focus:ring-rose-100'
              }`}
            />
            {error ? (
              <p
                id="phone-error"
                role="alert"
                className="mt-2 text-xs sm:text-sm font-medium text-red-600"
              >
                {error}
              </p>
            ) : (
              <p id="phone-hint" className="mt-2 text-xs text-slate-500">
                Sample valid number: <span className="font-mono font-medium text-slate-700">+254712345678</span>
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 px-4 rounded-xl bg-rose-700 hover:bg-rose-800 active:scale-[0.99] disabled:opacity-60 text-white font-semibold text-sm sm:text-base shadow-lg shadow-rose-700/20 transition cursor-pointer"
          >
            {isSubmitting ? 'Signing in...' : 'Continue to Directory'}
          </button>
        </form>
      </div>
    </div>
  );
}