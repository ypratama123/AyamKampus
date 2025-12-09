import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import InputPanel from './InputPanel';
import { SYMBOL_LABELS } from '@/lib/dfaMachine';

describe('InputPanel Component', () => {
  const mockOnInput = vi.fn();
  const mockOnReset = vi.fn();

  const defaultProps = {
    currentState: 'q0',
    onInput: mockOnInput,
    onReset: mockOnReset,
    disabled: false,
  };

  beforeEach(() => {
    mockOnInput.mockClear();
    mockOnReset.mockClear();
  });

  describe('Rendering', () => {
    it('should render 10 input buttons', () => {
      render(<InputPanel {...defaultProps} />);
      
      // Check for all 10 symbol buttons (a-j)
      const buttons = screen.getAllByRole('button');
      // 10 input buttons + 1 reset button = 11 total
      expect(buttons.length).toBe(11);
    });

    it('should render buttons with correct labels', () => {
      render(<InputPanel {...defaultProps} />);
      
      // Check for specific labels
      expect(screen.getByText('Uang Valid')).toBeInTheDocument();
      expect(screen.getByText('Ayam Goreng')).toBeInTheDocument();
      expect(screen.getByText('Ayam Bakar')).toBeInTheDocument();
      expect(screen.getByText('Sambal Merah')).toBeInTheDocument();
      expect(screen.getByText('Sambal Hijau')).toBeInTheDocument();
      expect(screen.getByText('Sambal Rawit')).toBeInTheDocument();
      expect(screen.getByText('Es Teh')).toBeInTheDocument();
      expect(screen.getByText('Air Mineral')).toBeInTheDocument();
      expect(screen.getByText('Es Jeruk')).toBeInTheDocument();
      expect(screen.getByText('Konfirmasi')).toBeInTheDocument();
    });

    it('should render reset button', () => {
      render(<InputPanel {...defaultProps} />);
      
      const resetButton = screen.getByRole('button', { name: /reset/i });
      expect(resetButton).toBeInTheDocument();
    });

    it('should display current state', () => {
      render(<InputPanel {...defaultProps} currentState="q2" />);
      
      expect(screen.getByText(/state saat ini/i)).toBeInTheDocument();
      expect(screen.getByText('q2')).toBeInTheDocument();
    });

    it('should render title and subtitle', () => {
      render(<InputPanel {...defaultProps} />);
      
      expect(screen.getByText('Panel Input')).toBeInTheDocument();
      expect(screen.getByText(/pilih simbol untuk melakukan transisi/i)).toBeInTheDocument();
    });
  });

  describe('Button Interactions', () => {
    it('should call onInput when input button is clicked', () => {
      render(<InputPanel {...defaultProps} />);
      
      const buttonA = screen.getByLabelText('Input Uang Valid');
      fireEvent.click(buttonA);
      
      expect(mockOnInput).toHaveBeenCalledTimes(1);
      expect(mockOnInput).toHaveBeenCalledWith('a');
    });

    it('should call onInput with correct symbol for each button', () => {
      render(<InputPanel {...defaultProps} />);
      
      // Test button 'b' (Ayam Goreng)
      const buttonB = screen.getByLabelText('Input Ayam Goreng');
      fireEvent.click(buttonB);
      expect(mockOnInput).toHaveBeenCalledWith('b');
      
      mockOnInput.mockClear();
      
      // Test button 'j' (Konfirmasi)
      const buttonJ = screen.getByLabelText('Input Konfirmasi');
      fireEvent.click(buttonJ);
      expect(mockOnInput).toHaveBeenCalledWith('j');
    });

    it('should call onReset when reset button is clicked', () => {
      render(<InputPanel {...defaultProps} />);
      
      const resetButton = screen.getByRole('button', { name: /reset/i });
      fireEvent.click(resetButton);
      
      expect(mockOnReset).toHaveBeenCalledTimes(1);
    });

    it('should not call onInput when buttons are disabled', () => {
      render(<InputPanel {...defaultProps} disabled={true} />);
      
      const buttonA = screen.getByLabelText('Input Uang Valid');
      fireEvent.click(buttonA);
      
      expect(mockOnInput).not.toHaveBeenCalled();
    });

    it('should still call onReset even when input buttons are disabled', () => {
      render(<InputPanel {...defaultProps} disabled={true} />);
      
      const resetButton = screen.getByRole('button', { name: /reset/i });
      fireEvent.click(resetButton);
      
      expect(mockOnReset).toHaveBeenCalledTimes(1);
    });
  });

  describe('Disabled State', () => {
    it('should disable input buttons when disabled prop is true', () => {
      render(<InputPanel {...defaultProps} disabled={true} />);
      
      const buttonA = screen.getByLabelText('Input Uang Valid');
      expect(buttonA).toBeDisabled();
    });

    it('should enable input buttons when disabled prop is false', () => {
      render(<InputPanel {...defaultProps} disabled={false} />);
      
      const buttonA = screen.getByLabelText('Input Uang Valid');
      expect(buttonA).not.toBeDisabled();
    });

    it('should have disabled attribute on buttons when disabled', () => {
      render(<InputPanel {...defaultProps} disabled={true} />);
      
      // Check that all input buttons are disabled
      const buttonA = screen.getByLabelText('Input Uang Valid');
      const buttonB = screen.getByLabelText('Input Ayam Goreng');
      const buttonJ = screen.getByLabelText('Input Konfirmasi');
      
      expect(buttonA).toBeDisabled();
      expect(buttonB).toBeDisabled();
      expect(buttonJ).toBeDisabled();
    });
  });

  describe('Accessibility', () => {
    it('should have aria-labels for all input buttons', () => {
      render(<InputPanel {...defaultProps} />);
      
      expect(screen.getByLabelText('Input Uang Valid')).toBeInTheDocument();
      expect(screen.getByLabelText('Input Ayam Goreng')).toBeInTheDocument();
      expect(screen.getByLabelText('Input Konfirmasi')).toBeInTheDocument();
    });

    it('should have aria-label for reset button', () => {
      render(<InputPanel {...defaultProps} />);
      
      expect(screen.getByLabelText('Reset simulasi')).toBeInTheDocument();
    });
  });

  describe('Edge Cases', () => {
    it('should handle missing onInput callback gracefully', () => {
      render(<InputPanel {...defaultProps} onInput={undefined} />);
      
      const buttonA = screen.getByLabelText('Input Uang Valid');
      expect(() => fireEvent.click(buttonA)).not.toThrow();
    });

    it('should handle missing onReset callback gracefully', () => {
      render(<InputPanel {...defaultProps} onReset={undefined} />);
      
      const resetButton = screen.getByRole('button', { name: /reset/i });
      expect(() => fireEvent.click(resetButton)).not.toThrow();
    });

    it('should update displayed state when currentState prop changes', () => {
      const { rerender } = render(<InputPanel {...defaultProps} currentState="q0" />);
      expect(screen.getByText('q0')).toBeInTheDocument();
      
      rerender(<InputPanel {...defaultProps} currentState="q3" />);
      expect(screen.getByText('q3')).toBeInTheDocument();
    });
  });
});
