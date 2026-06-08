import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { ErrorMessage } from './ErrorMessage';

describe('ErrorMessage', () => {
  it('renders with the provided message', () => {
    const errorText = 'Fallo en la conexión';
    render(<ErrorMessage mensaje={errorText} />);
    expect(screen.getByText(`⚠️ ${errorText}`)).toBeInTheDocument();
  });
});
