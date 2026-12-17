# youbloom React Demo App

A responsive React web application built for the **youbloom** React Developer Intern assessment, featuring phone-number authentication, a searchable directory powered by JSONPlaceholder, a detailed user profile view, and unit tests with Vitest and React Testing Library.

## Features

- **Phone Number Authentication (`/login`):** Validates international phone numbers starting with a country code (e.g., `+254712345678`), persists session state in `localStorage`, and protects main routes via `ProtectedRoute`.
- **Members Directory (`/`):** Fetches users from `https://jsonplaceholder.typicode.com/users` with loading skeletons, error handling with retry, live search/filtering across name, username, email, company, and city, and responsive cards.
- **User Details (`/users/:id`):** Displays full profile details including **Email**, **Phone**, **Company** (name, tagline, focus area), and **Address** (street, suite, city, zipcode, and geo coordinates), with navigation back to the main list.
- **Unit Testing:** Component and validation tests written with **Vitest** and **React Testing Library**.

## Tech Stack

- **React** + **Vite**
- **Tailwind CSS**
- **React Router**
- **Vitest**, **jsdom**, & **React Testing Library**

## Getting Started

1. **Install dependencies**
   ```bash
   npm install