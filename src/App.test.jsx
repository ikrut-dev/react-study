import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the car list controls', () => {
  render(<App />);
  expect(screen.getByRole('button', { name: 'Toggle cars' })).toBeInTheDocument();
});
