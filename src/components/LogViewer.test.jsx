import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import LogViewer from './LogViewer';

describe('LogViewer Component', () => {
  const mockLog = [
    {
      sequence: 1,
      symbol: 'a',
      symbolLabel: 'Uang Valid',
      fromState: 'q0',
      toState: 'q1',
      timestamp: '2024-01-01T10:00:00.000Z',
      isValid: true,
    },
    {
      sequence: 2,
      symbol: 'b',
      symbolLabel: 'Ayam Goreng',
      fromState: 'q1',
      toState: 'q2',
      timestamp: '2024-01-01T10:00:01.000Z',
      isValid: true,
    },
    {
      sequence: 3,
      symbol: 'x',
      symbolLabel: 'Invalid',
      fromState: 'q2',
      toState: 'qReject',
      timestamp: '2024-01-01T10:00:02.000Z',
      isValid: false,
    },
  ];

  describe('Rendering', () => {
    it('should display empty state when log is empty', () => {
      render(<LogViewer log={[]} />);
      
      expect(screen.getByText('Belum ada input')).toBeInTheDocument();
      expect(screen.getByText(/mulai dengan memilih simbol/i)).toBeInTheDocument();
    });

    it('should display log entries correctly', () => {
      render(<LogViewer log={mockLog} />);
      
      // Check for sequence numbers
      expect(screen.getByText('#1')).toBeInTheDocument();
      expect(screen.getByText('#2')).toBeInTheDocument();
      expect(screen.getByText('#3')).toBeInTheDocument();
    });

    it('should display symbol labels', () => {
      render(<LogViewer log={mockLog} />);
      
      expect(screen.getByText('Uang Valid')).toBeInTheDocument();
      expect(screen.getByText('Ayam Goreng')).toBeInTheDocument();
    });

    it('should display state transitions', () => {
      render(<LogViewer log={mockLog} />);
      
      // Use getAllByText since states can appear multiple times
      expect(screen.getAllByText('q0').length).toBeGreaterThan(0);
      expect(screen.getAllByText('q1').length).toBeGreaterThan(0);
      expect(screen.getAllByText('q2').length).toBeGreaterThan(0);
    });

    it('should render title and subtitle', () => {
      render(<LogViewer log={[]} />);
      
      expect(screen.getByText('Log Transisi')).toBeInTheDocument();
      expect(screen.getByText(/riwayat input dan perubahan state/i)).toBeInTheDocument();
    });

    it('should display total count when log has entries', () => {
      render(<LogViewer log={mockLog} />);
      
      expect(screen.getByText(/total: 3 transisi/i)).toBeInTheDocument();
    });

    it('should not display total count when log is empty', () => {
      render(<LogViewer log={[]} />);
      
      expect(screen.queryByText(/total:/i)).not.toBeInTheDocument();
    });
  });

  describe('Invalid Entries', () => {
    it('should highlight invalid entries', () => {
      const { container } = render(<LogViewer log={mockLog} />);
      
      // Check for error badge
      expect(screen.getByText('Input Tidak Valid')).toBeInTheDocument();
    });

    it('should show error icon for invalid entries', () => {
      render(<LogViewer log={mockLog} />);
      
      const errorBadge = screen.getByText('Input Tidak Valid');
      expect(errorBadge).toBeInTheDocument();
    });

    it('should not show error badge for valid entries', () => {
      const validLog = [mockLog[0]]; // Only first entry which is valid
      render(<LogViewer log={validLog} />);
      
      expect(screen.queryByText('Input Tidak Valid')).not.toBeInTheDocument();
    });
  });

  describe('Log Entry Details', () => {
    it('should display symbols in uppercase', () => {
      render(<LogViewer log={mockLog} />);
      
      expect(screen.getByText('A')).toBeInTheDocument();
      expect(screen.getByText('B')).toBeInTheDocument();
    });

    it('should display timestamps', () => {
      const { container } = render(<LogViewer log={mockLog} />);
      
      // Check that timestamps are rendered (format may vary by locale)
      const timestamps = container.querySelectorAll('[class*="timestamp"]');
      expect(timestamps.length).toBeGreaterThan(0);
    });

    it('should display transition arrows', () => {
      render(<LogViewer log={mockLog} />);
      
      // Check for arrow symbols
      const arrows = screen.getAllByText('→');
      expect(arrows.length).toBe(mockLog.length);
    });
  });

  describe('Dynamic Updates', () => {
    it('should update when log prop changes', () => {
      const { rerender } = render(<LogViewer log={[]} />);
      expect(screen.getByText('Belum ada input')).toBeInTheDocument();
      
      rerender(<LogViewer log={mockLog} />);
      expect(screen.queryByText('Belum ada input')).not.toBeInTheDocument();
      expect(screen.getByText('#1')).toBeInTheDocument();
    });

    it('should display correct count when log grows', () => {
      const { rerender } = render(<LogViewer log={[mockLog[0]]} />);
      expect(screen.getByText(/total: 1 transisi/i)).toBeInTheDocument();
      
      rerender(<LogViewer log={mockLog} />);
      expect(screen.getByText(/total: 3 transisi/i)).toBeInTheDocument();
    });

    it('should handle log being cleared', () => {
      const { rerender } = render(<LogViewer log={mockLog} />);
      expect(screen.getByText('#1')).toBeInTheDocument();
      
      rerender(<LogViewer log={[]} />);
      expect(screen.getByText('Belum ada input')).toBeInTheDocument();
    });
  });

  describe('Edge Cases', () => {
    it('should handle single log entry', () => {
      render(<LogViewer log={[mockLog[0]]} />);
      
      expect(screen.getByText('#1')).toBeInTheDocument();
      expect(screen.getByText(/total: 1 transisi/i)).toBeInTheDocument();
    });

    it('should handle large log arrays', () => {
      const largeLog = Array.from({ length: 100 }, (_, i) => ({
        ...mockLog[0],
        sequence: i + 1,
      }));
      
      render(<LogViewer log={largeLog} />);
      expect(screen.getByText(/total: 100 transisi/i)).toBeInTheDocument();
    });

    it('should handle undefined log gracefully', () => {
      expect(() => render(<LogViewer log={undefined} />)).not.toThrow();
      expect(screen.getByText('Belum ada input')).toBeInTheDocument();
    });

    it('should handle null log gracefully', () => {
      expect(() => render(<LogViewer log={null} />)).not.toThrow();
      expect(screen.getByText('Belum ada input')).toBeInTheDocument();
    });
  });
});
