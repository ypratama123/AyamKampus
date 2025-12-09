import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import { transition, getTransitionTable, STATES } from './dfaMachine';

/**
 * Feature: dfa-nasi-ayam-simulator, Property 1: Valid transitions update state correctly
 * Validates: Requirements 1.2, 1.3
 */
describe('Property 1: Valid transitions update state correctly', () => {
  it('should always transition to the correct next state for any valid state-symbol pair', () => {
    const transitionTable = getTransitionTable();
    
    // Generate all valid state-symbol pairs from the transition table
    const validPairs = [];
    for (const [state, transitions] of Object.entries(transitionTable)) {
      for (const [symbol, nextState] of Object.entries(transitions)) {
        validPairs.push({ state, symbol, expectedNextState: nextState });
      }
    }

    // Create a custom arbitrary that picks from valid pairs
    const validPairArbitrary = fc.constantFrom(...validPairs);

    fc.assert(
      fc.property(validPairArbitrary, ({ state, symbol, expectedNextState }) => {
        const result = transition(state, symbol);
        
        // Property: For any valid state-symbol pair, transition should:
        // 1. Return isValid = true
        expect(result.isValid).toBe(true);
        
        // 2. Return the expected next state from transition table
        expect(result.nextState).toBe(expectedNextState);
        
        // 3. Include a message
        expect(result.message).toBeTruthy();
        expect(typeof result.message).toBe('string');
        
        return true;
      }),
      { numRuns: 100 }
    );
  });

  it('should handle case-insensitive input for valid transitions', () => {
    const transitionTable = getTransitionTable();
    
    const validPairs = [];
    for (const [state, transitions] of Object.entries(transitionTable)) {
      for (const [symbol, nextState] of Object.entries(transitions)) {
        validPairs.push({ state, symbol, expectedNextState: nextState });
      }
    }

    const validPairArbitrary = fc.constantFrom(...validPairs);
    const caseArbitrary = fc.boolean();

    fc.assert(
      fc.property(validPairArbitrary, caseArbitrary, ({ state, symbol, expectedNextState }, useUpperCase) => {
        const inputSymbol = useUpperCase ? symbol.toUpperCase() : symbol;
        const result = transition(state, inputSymbol);
        
        // Property: Case should not affect valid transitions
        expect(result.isValid).toBe(true);
        expect(result.nextState).toBe(expectedNextState);
        
        return true;
      }),
      { numRuns: 100 }
    );
  });

  it('should maintain transition consistency across multiple calls', () => {
    const transitionTable = getTransitionTable();
    
    const validPairs = [];
    for (const [state, transitions] of Object.entries(transitionTable)) {
      for (const [symbol, nextState] of Object.entries(transitions)) {
        validPairs.push({ state, symbol, expectedNextState: nextState });
      }
    }

    const validPairArbitrary = fc.constantFrom(...validPairs);

    fc.assert(
      fc.property(validPairArbitrary, ({ state, symbol, expectedNextState }) => {
        // Property: Multiple calls with same input should produce same result
        const result1 = transition(state, symbol);
        const result2 = transition(state, symbol);
        const result3 = transition(state, symbol);
        
        expect(result1.nextState).toBe(result2.nextState);
        expect(result2.nextState).toBe(result3.nextState);
        expect(result1.isValid).toBe(result2.isValid);
        expect(result2.isValid).toBe(result3.isValid);
        
        return true;
      }),
      { numRuns: 100 }
    );
  });
});

/**
 * Feature: dfa-nasi-ayam-simulator, Property 2: Invalid inputs lead to rejection
 * Validates: Requirements 1.4, 6.6
 */
describe('Property 2: Invalid inputs lead to rejection', () => {
  it('should always transition to qReject for any invalid state-symbol combination', () => {
    const transitionTable = getTransitionTable();
    const allStates = ['q0', 'q1', 'q2', 'q3', 'q4'];
    const allSymbols = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'];
    
    // Generate all invalid state-symbol pairs
    const invalidPairs = [];
    for (const state of allStates) {
      const validSymbols = transitionTable[state] ? Object.keys(transitionTable[state]) : [];
      for (const symbol of allSymbols) {
        if (!validSymbols.includes(symbol)) {
          invalidPairs.push({ state, symbol });
        }
      }
    }

    const invalidPairArbitrary = fc.constantFrom(...invalidPairs);

    fc.assert(
      fc.property(invalidPairArbitrary, ({ state, symbol }) => {
        const result = transition(state, symbol);
        
        // Property: For any invalid state-symbol pair, transition should:
        // 1. Return isValid = false
        expect(result.isValid).toBe(false);
        
        // 2. Transition to qReject state
        expect(result.nextState).toBe(STATES.REJECT);
        
        // 3. Include an error message
        expect(result.message).toBeTruthy();
        expect(typeof result.message).toBe('string');
        
        return true;
      }),
      { numRuns: 100 }
    );
  });

  it('should reject any unrecognized symbol from any state', () => {
    const stateArbitrary = fc.constantFrom('q0', 'q1', 'q2', 'q3', 'q4');
    // Generate random invalid symbols (not in a-j)
    const invalidSymbolArbitrary = fc.constantFrom('k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z', '1', '2', '!', '@', '#');

    fc.assert(
      fc.property(stateArbitrary, invalidSymbolArbitrary, (state, symbol) => {
        const result = transition(state, symbol);
        
        // Property: Unrecognized symbols should always be rejected
        expect(result.isValid).toBe(false);
        expect(result.nextState).toBe(STATES.REJECT);
        
        return true;
      }),
      { numRuns: 100 }
    );
  });

  it('should reject empty or invalid input types', () => {
    const stateArbitrary = fc.constantFrom('q0', 'q1', 'q2', 'q3', 'q4');
    const invalidInputArbitrary = fc.constantFrom('', null, undefined);

    fc.assert(
      fc.property(stateArbitrary, invalidInputArbitrary, (state, input) => {
        const result = transition(state, input);
        
        // Property: Empty or invalid inputs should always be rejected
        expect(result.isValid).toBe(false);
        expect(result.nextState).toBe(STATES.REJECT);
        
        return true;
      }),
      { numRuns: 100 }
    );
  });

  it('should not allow any transitions from terminal states', () => {
    const terminalStateArbitrary = fc.constantFrom(STATES.ACCEPT, STATES.REJECT);
    const symbolArbitrary = fc.constantFrom('a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j');

    fc.assert(
      fc.property(terminalStateArbitrary, symbolArbitrary, (terminalState, symbol) => {
        const result = transition(terminalState, symbol);
        
        // Property: Terminal states should not transition
        expect(result.isValid).toBe(false);
        expect(result.nextState).toBe(terminalState); // Should stay in same state
        
        return true;
      }),
      { numRuns: 100 }
    );
  });
});
