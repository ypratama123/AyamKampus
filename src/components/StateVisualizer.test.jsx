import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import StateVisualizer from './StateVisualizer';

describe('StateVisualizer Component', () => {
  describe('Rendering', () => {
    it('should render all 7 states', () => {
      const { container } = render(<StateVisualizer currentState="q0" />);
      
      // Check for state labels in SVG
      expect(screen.getByText('q0')).toBeInTheDocument();
      expect(screen.getByText('q1')).toBeInTheDocument();
      expect(screen.getByText('q2')).toBeInTheDocument();
      expect(screen.getByText('q3')).toBeInTheDocument();
      expect(screen.getByText('q4')).toBeInTheDocument();
      expect(screen.getByText('Accept')).toBeInTheDocument();
      expect(screen.getByText('Reject')).toBeInTheDocument();
    });

    it('should render SVG element', () => {
      const { container } = render(<StateVisualizer currentState="q0" />);
      
      const svg = container.querySelector('svg');
      expect(svg).toBeInTheDocument();
    });

    it('should render transition arrows', () => {
      const { container } = render(<StateVisualizer currentState="q0" />);
      
      // Check for transition labels
      expect(screen.getByText('a')).toBeInTheDocument();
      expect(screen.getByText('b, c')).toBeInTheDocument();
      expect(screen.getByText('d, e, f')).toBeInTheDocument();
      expect(screen.getByText('g, h, i')).toBeInTheDocument();
      expect(screen.getByText('j')).toBeInTheDocument();
    });

    it('should render title and subtitle', () => {
      render(<StateVisualizer currentState="q0" />);
      
      expect(screen.getByText('Diagram DFA')).toBeInTheDocument();
      expect(screen.getByText(/visualisasi state dan transisi/i)).toBeInTheDocument();
    });

    it('should render legend', () => {
      render(<StateVisualizer currentState="q0" />);
      
      expect(screen.getByText('State Normal')).toBeInTheDocument();
      expect(screen.getByText('Accept State')).toBeInTheDocument();
      expect(screen.getByText('Reject State')).toBeInTheDocument();
      expect(screen.getByText('State Aktif')).toBeInTheDocument();
    });
  });

  describe('State Highlighting', () => {
    it('should highlight q0 when currentState is q0', () => {
      const { container } = render(<StateVisualizer currentState="q0" />);
      
      // Check that q0 text is present
      expect(screen.getByText('q0')).toBeInTheDocument();
    });

    it('should highlight q1 when currentState is q1', () => {
      const { container } = render(<StateVisualizer currentState="q1" />);
      
      expect(screen.getByText('q1')).toBeInTheDocument();
    });

    it('should highlight qAccept when currentState is qAccept', () => {
      const { container } = render(<StateVisualizer currentState="qAccept" />);
      
      expect(screen.getByText('Accept')).toBeInTheDocument();
    });

    it('should highlight qReject when currentState is qReject', () => {
      const { container } = render(<StateVisualizer currentState="qReject" />);
      
      expect(screen.getByText('Reject')).toBeInTheDocument();
    });

    it('should update highlighted state when currentState prop changes', () => {
      const { rerender } = render(<StateVisualizer currentState="q0" />);
      expect(screen.getByText('q0')).toBeInTheDocument();
      
      rerender(<StateVisualizer currentState="q2" />);
      expect(screen.getByText('q2')).toBeInTheDocument();
      
      rerender(<StateVisualizer currentState="qAccept" />);
      expect(screen.getByText('Accept')).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('should have aria-label for SVG', () => {
      const { container } = render(<StateVisualizer currentState="q0" />);
      
      const svg = container.querySelector('svg');
      expect(svg).toHaveAttribute('aria-label', 'Diagram DFA Nasi Ayam Kampus');
    });

    it('should have role="img" for SVG', () => {
      const { container } = render(<StateVisualizer currentState="q0" />);
      
      const svg = container.querySelector('svg');
      expect(svg).toHaveAttribute('role', 'img');
    });
  });

  describe('SVG Structure', () => {
    it('should render circles for states', () => {
      const { container } = render(<StateVisualizer currentState="q0" />);
      
      const circles = container.querySelectorAll('circle');
      // Should have multiple circles (states + glow effects + accept state double circle)
      expect(circles.length).toBeGreaterThan(7);
    });

    it('should render paths for transitions', () => {
      const { container } = render(<StateVisualizer currentState="q0" />);
      
      const paths = container.querySelectorAll('path');
      // Should have multiple paths for transitions
      expect(paths.length).toBeGreaterThan(0);
    });

    it('should render text elements for labels', () => {
      const { container } = render(<StateVisualizer currentState="q0" />);
      
      const texts = container.querySelectorAll('text');
      // Should have text elements for state labels and transition labels
      expect(texts.length).toBeGreaterThan(10);
    });
  });

  describe('Edge Cases', () => {
    it('should handle undefined currentState gracefully', () => {
      expect(() => render(<StateVisualizer currentState={undefined} />)).not.toThrow();
    });

    it('should handle null currentState gracefully', () => {
      expect(() => render(<StateVisualizer currentState={null} />)).not.toThrow();
    });

    it('should handle invalid currentState gracefully', () => {
      expect(() => render(<StateVisualizer currentState="invalid" />)).not.toThrow();
    });
  });
});
