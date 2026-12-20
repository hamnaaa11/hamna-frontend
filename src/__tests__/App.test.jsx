// @vitest-environment jsdom
import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import App from '../App.jsx';

afterEach(() => {
  cleanup();
});

describe('React Frontend App', () => {
  it('displays the assignment heading', () => {
    render(<App />);
    expect(screen.getByText('Cloud computing assignment')).toBeInTheDocument();
  });

  it('displays the React Docker heading', () => {
    render(<App />);
    expect(screen.getByText('React frontend with docker')).toBeInTheDocument();
  });
});