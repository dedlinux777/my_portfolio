import { render, screen } from '@testing-library/react';
import App from './App';

test('renders learn react link', () => {
  render(<App />);
  const linkElement = screen.getByText(/learn react/i);
  expect(linkElement).toBeInTheDocument();
});

.tag-label {
  background-color: #e9ecef;
  color: #333;
  border-radius: 12px;
  padding: 4px 10px;
  font-size: 0.85em;
  margin-right: 6px;
  display: inline-block;
}