const USERS_API_URL = 'https://jsonplaceholder.typicode.com/users';

export async function fetchUsers(signal) {
  const response = await fetch(USERS_API_URL, { signal });

  if (!response.ok) {
    throw new Error(`Failed to fetch users (HTTP ${response.status})`);
  }

  const data = await response.json();
  return Array.isArray(data) ? data : [];
}

export async function fetchUserById(id, signal) {
  const response = await fetch(`${USERS_API_URL}/${id}`, { signal });

  if (response.status === 404) {
    throw new Error('User profile not found.');
  }

  if (!response.ok) {
    throw new Error(`Failed to load user details (HTTP ${response.status})`);
  }

  return response.json();
}