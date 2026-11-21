// React equivalent: Vitest + React Testing Library
import { render, screen, fireEvent } from '@testing-library/react';
import { expect, it, describe } from 'vitest';
import Counter from './Counter';

describe('Counter', () => {
  it('tang count khi click', () => {
    render(<Counter />);
    expect(screen.getByText(/Count: 0/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Tang' }));
    expect(screen.getByText(/Count: 1/)).toBeInTheDocument();
  });
});
