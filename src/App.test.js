import { render, screen } from '@testing-library/react';
import App from './App';

test('renders NyayMitra landing page', () => {
  render(<App />);
  const heading = screen.getByText(/NyayMitra/i);
  expect(heading).toBeInTheDocument();
});
