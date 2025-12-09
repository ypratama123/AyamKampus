import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import * as fc from 'fast-check';
import StateVisualizer from './StateVisualizer';

/**
 * Feature: dfa-nasi-ayam-simulator, Property 3: State visualization updates on state change
 * Validates: Requirements 2.3, 2.5
 */
describe('Property 3: State visualization updates on state change', () => {
  it('should always render the current state for any valid state', () => {
    const stateArbitrary = fc.constantFrom(
      'q0', 'q1', 'q2', 'q3', 'q4', 'qAccept', 'qReject'
    );

    fc.assert(
      fc.property(stateArbitrary, (state) => {
        const { container, unmount } = render(<StateVisualizer currentState={state} />);
        
        try {
          // Property: For any state, the component should render without errors
          expect(container).toBeTruthy();
          
          // Property: The SVG should be present
          const svg = container.querySelector('svg');
          expect(svg).toBeInTheDocument();
          
          // Property: All 7 states should always be rendered (use getAllByText for multiple matches)
          const allStates = ['q0', 'q1', 'q2', 'q3', 'q4'];
          allStates.forEach(s => {
            const elements = screen.getAllByText(s);
            expect(elements.length).toBeGreaterThan(0);
          });
          const acceptElements = screen.getAllByText('Accept');
          expect(acceptElements.length).toBeGreaterThan(0);
          const rejectElements = screen.getAllByText('Reject');
          expect(rejectElements.length).toBeGreaterThan(0);
          
          return true;
        } finally {
          unmount();
        }
      }),
      { numRuns: 100 }
    );
  });

  it('should consistently render the same structure for the same state', () => {
    const stateArbitrary = fc.constantFrom(
      'q0', 'q1', 'q2', 'q3', 'q4', 'qAccept', 'qReject'
    );

    fc.assert(
      fc.property(stateArbitrary, (state) => {
        // Render the same state multiple times
        const { container: container1 } = render(<StateVisualizer currentState={state} />);
        const { container: container2 } = render(<StateVisualizer currentState={state} />);
        
        // Property: Same state should produce same number of circles
        const circles1 = container1.querySelectorAll('circle');
        const circles2 = container2.querySelectorAll('circle');
        expect(circles1.length).toBe(circles2.length);
        
        // Property: Same state should produce same number of paths
        const paths1 = container1.querySelectorAll('path');
        const paths2 = container2.querySelectorAll('path');
        expect(paths1.length).toBe(paths2.length);
        
        return true;
      }),
      { numRuns: 100 }
    );
  });

  it('should handle state transitions correctly', () => {
    const stateSequenceArbitrary = fc.array(
      fc.constantFrom('q0', 'q1', 'q2', 'q3', 'q4', 'qAccept', 'qReject'),
      { minLength: 2, maxLength: 10 }
    );

    fc.assert(
      fc.property(stateSequenceArbitrary, (stateSequence) => {
        const { rerender, container } = render(
          <StateVisualizer currentState={stateSequence[0]} />
        );
        
        // Property: For any sequence of state changes, component should update without errors
        for (let i = 1; i < stateSequence.length; i++) {
          expect(() => {
            rerender(<StateVisualizer currentState={stateSequence[i]} />);
          }).not.toThrow();
          
          // Verify SVG is still present after update
          const svg = container.querySelector('svg');
          expect(svg).toBeInTheDocument();
        }
        
        return true;
      }),
      { numRuns: 100 }
    );
  });

  it('should always render all transition labels regardless of current state', () => {
    const stateArbitrary = fc.constantFrom(
      'q0', 'q1', 'q2', 'q3', 'q4', 'qAccept', 'qReject'
    );

    fc.assert(
      fc.property(stateArbitrary, (state) => {
        const { unmount } = render(<StateVisualizer currentState={state} />);
        
        try {
          // Property: All transition labels should always be visible (use getAllByText for multiple matches)
          const aElements = screen.getAllByText('a');
          expect(aElements.length).toBeGreaterThan(0);
          const bcElements = screen.getAllByText('b, c');
          expect(bcElements.length).toBeGreaterThan(0);
          const defElements = screen.getAllByText('d, e, f');
          expect(defElements.length).toBeGreaterThan(0);
          const ghiElements = screen.getAllByText('g, h, i');
          expect(ghiElements.length).toBeGreaterThan(0);
          const jElements = screen.getAllByText('j');
          expect(jElements.length).toBeGreaterThan(0);
          
          return true;
        } finally {
          unmount();
        }
      }),
      { numRuns: 100 }
    );
  });

  it('should maintain SVG structure integrity across state changes', () => {
    const stateArbitrary = fc.constantFrom(
      'q0', 'q1', 'q2', 'q3', 'q4', 'qAccept', 'qReject'
    );

    fc.assert(
      fc.property(stateArbitrary, (state) => {
        const { container } = render(<StateVisualizer currentState={state} />);
        
        // Property: SVG should have viewBox attribute
        const svg = container.querySelector('svg');
        expect(svg).toHaveAttribute('viewBox');
        
        // Property: SVG should have aria-label
        expect(svg).toHaveAttribute('aria-label');
        
        // Property: SVG should have role
        expect(svg).toHaveAttribute('role', 'img');
        
        // Property: Should have circles (states)
        const circles = container.querySelectorAll('circle');
        expect(circles.length).toBeGreaterThan(0);
        
        // Property: Should have paths (transitions)
        const paths = container.querySelectorAll('path');
        expect(paths.length).toBeGreaterThan(0);
        
        return true;
      }),
      { numRuns: 100 }
    );
  });
});
