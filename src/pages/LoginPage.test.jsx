import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { describe, test, expect, beforeEach } from 'vitest';
import { AuthProvider } from '../context/AuthContext';
import LoginPage from './LoginPage';

function renderLoginWithRouter() {
  return render(
    <AuthProvider>
      <MemoryRouter initialEntries={['/login']}>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/" element={<div>Directory Home</div>} />
        </Routes>
      </MemoryRouter>
    </AuthProvider>
  );
}

describe('LoginPage phone validation & mock login', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('shows error message when phone number is empty', () => {
    renderLoginWithRouter();

    const input = screen.getByLabelText(/phone number/i);
    fireEvent.change(input, { target: { value: '' } });

    const submitBtn = screen.getByRole('button', { name: /continue to directory/i });
    fireEvent.click(submitBtn);

    expect(screen.getByRole('alert')).toHaveTextContent(/phone number is required/i);
  });

  test('shows error when phone number does not start with country code (+)', () => {
    renderLoginWithRouter();

    const input = screen.getByLabelText(/phone number/i);
    fireEvent.change(input, { target: { value: '254712345678' } });
    fireEvent.click(screen.getByRole('button', { name: /continue to directory/i }));

    expect(screen.getByRole('alert')).toHaveTextContent(/must start with a country code/i);
  });

  test('saves phone and redirects on valid input (+254712345678)', async () => {
    renderLoginWithRouter();

    const input = screen.getByLabelText(/phone number/i);
    fireEvent.change(input, { target: { value: '+254712345678' } });
    fireEvent.click(screen.getByRole('button', { name: /continue to directory/i }));

    await waitFor(() => {
      expect(localStorage.getItem('youbloom_demo_auth')).toBe('+254712345678');
      expect(screen.getByText(/directory home/i)).toBeInTheDocument();
    });
  });
});