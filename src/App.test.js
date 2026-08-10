// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders AutoMeta title', () => {
    render(<App />);
    const titleElement = screen.getByText(/AutoMeta/i);
    expect(titleElement).toBeInTheDocument();
});
