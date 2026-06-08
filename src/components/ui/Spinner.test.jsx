import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Spinner } from './Spinner';

describe('Spinner', () => {
  it('renders with default message', () => {
    render(<Spinner />);
    expect(screen.getByText('Cargando...')).toBeInTheDocument();
  });

  it('renders with custom message', () => {
    render(<Spinner mensaje="Espere por favor" />);
    expect(screen.getByText('Espere por favor')).toBeInTheDocument();
  });
});
