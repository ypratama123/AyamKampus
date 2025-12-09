import { describe, it, expect } from 'vitest';
import {
  STATES,
  SYMBOLS,
  SYMBOL_LABELS,
  getInitialState,
  isAcceptState,
  isRejectState,
  getValidInputs,
  transition,
  getAllStates,
  getAllSymbols,
  getTransitionTable,
} from './dfaMachine';

describe('DFA Machine - Constants', () => {
  it('should have all required states', () => {
    expect(STATES.Q0).toBe('q0');
    expect(STATES.Q1).toBe('q1');
    expect(STATES.Q2).toBe('q2');
    expect(STATES.Q3).toBe('q3');
    expect(STATES.Q4).toBe('q4');
    expect(STATES.ACCEPT).toBe('qAccept');
    expect(STATES.REJECT).toBe('qReject');
  });

  it('should have all required symbols', () => {
    expect(SYMBOLS.A).toBe('a');
    expect(SYMBOLS.B).toBe('b');
    expect(SYMBOLS.C).toBe('c');
    expect(SYMBOLS.D).toBe('d');
    expect(SYMBOLS.E).toBe('e');
    expect(SYMBOLS.F).toBe('f');
    expect(SYMBOLS.G).toBe('g');
    expect(SYMBOLS.H).toBe('h');
    expect(SYMBOLS.I).toBe('i');
    expect(SYMBOLS.J).toBe('j');
  });

  it('should have Indonesian labels for all symbols', () => {
    expect(SYMBOL_LABELS.a).toBe('Uang Valid');
    expect(SYMBOL_LABELS.b).toBe('Ayam Goreng');
    expect(SYMBOL_LABELS.c).toBe('Ayam Bakar');
    expect(SYMBOL_LABELS.j).toBe('Konfirmasi');
  });
});

describe('DFA Machine - Helper Functions', () => {
  it('should return q0 as initial state', () => {
    expect(getInitialState()).toBe('q0');
  });

  it('should correctly identify accept state', () => {
    expect(isAcceptState('qAccept')).toBe(true);
    expect(isAcceptState('q0')).toBe(false);
    expect(isAcceptState('qReject')).toBe(false);
  });

  it('should correctly identify reject state', () => {
    expect(isRejectState('qReject')).toBe(true);
    expect(isRejectState('q0')).toBe(false);
    expect(isRejectState('qAccept')).toBe(false);
  });

  it('should return all states', () => {
    const states = getAllStates();
    expect(states).toHaveLength(7);
    expect(states).toContain('q0');
    expect(states).toContain('qAccept');
    expect(states).toContain('qReject');
  });

  it('should return all symbols', () => {
    const symbols = getAllSymbols();
    expect(symbols).toHaveLength(10);
    expect(symbols).toContain('a');
    expect(symbols).toContain('j');
  });
});

describe('DFA Machine - Valid Inputs', () => {
  it('should return valid inputs for q0', () => {
    const validInputs = getValidInputs('q0');
    expect(validInputs).toEqual(['a']);
  });

  it('should return valid inputs for q1', () => {
    const validInputs = getValidInputs('q1');
    expect(validInputs).toHaveLength(2);
    expect(validInputs).toContain('b');
    expect(validInputs).toContain('c');
  });

  it('should return valid inputs for q2', () => {
    const validInputs = getValidInputs('q2');
    expect(validInputs).toHaveLength(3);
    expect(validInputs).toContain('d');
    expect(validInputs).toContain('e');
    expect(validInputs).toContain('f');
  });

  it('should return valid inputs for q3', () => {
    const validInputs = getValidInputs('q3');
    expect(validInputs).toHaveLength(3);
    expect(validInputs).toContain('g');
    expect(validInputs).toContain('h');
    expect(validInputs).toContain('i');
  });

  it('should return valid inputs for q4', () => {
    const validInputs = getValidInputs('q4');
    expect(validInputs).toEqual(['j']);
  });

  it('should return empty array for terminal states', () => {
    expect(getValidInputs('qAccept')).toEqual([]);
    expect(getValidInputs('qReject')).toEqual([]);
  });
});

describe('DFA Machine - Specific Transitions', () => {
  it('should transition from q0 to q1 with input a', () => {
    const result = transition('q0', 'a');
    expect(result.nextState).toBe('q1');
    expect(result.isValid).toBe(true);
  });

  it('should transition from q1 to q2 with input b', () => {
    const result = transition('q1', 'b');
    expect(result.nextState).toBe('q2');
    expect(result.isValid).toBe(true);
  });

  it('should transition from q1 to q2 with input c', () => {
    const result = transition('q1', 'c');
    expect(result.nextState).toBe('q2');
    expect(result.isValid).toBe(true);
  });

  it('should transition from q2 to q3 with input d', () => {
    const result = transition('q2', 'd');
    expect(result.nextState).toBe('q3');
    expect(result.isValid).toBe(true);
  });

  it('should transition from q2 to q3 with input e', () => {
    const result = transition('q2', 'e');
    expect(result.nextState).toBe('q3');
    expect(result.isValid).toBe(true);
  });

  it('should transition from q2 to q3 with input f', () => {
    const result = transition('q2', 'f');
    expect(result.nextState).toBe('q3');
    expect(result.isValid).toBe(true);
  });

  it('should transition from q3 to q4 with input g', () => {
    const result = transition('q3', 'g');
    expect(result.nextState).toBe('q4');
    expect(result.isValid).toBe(true);
  });

  it('should transition from q3 to q4 with input h', () => {
    const result = transition('q3', 'h');
    expect(result.nextState).toBe('q4');
    expect(result.isValid).toBe(true);
  });

  it('should transition from q3 to q4 with input i', () => {
    const result = transition('q3', 'i');
    expect(result.nextState).toBe('q4');
    expect(result.isValid).toBe(true);
  });

  it('should transition from q4 to qAccept with input j', () => {
    const result = transition('q4', 'j');
    expect(result.nextState).toBe('qAccept');
    expect(result.isValid).toBe(true);
  });
});

describe('DFA Machine - Complete Valid Sequence', () => {
  it('should reach qAccept with valid sequence a-b-d-g-j', () => {
    let state = 'q0';
    
    // a: q0 -> q1
    let result = transition(state, 'a');
    expect(result.isValid).toBe(true);
    state = result.nextState;
    expect(state).toBe('q1');
    
    // b: q1 -> q2
    result = transition(state, 'b');
    expect(result.isValid).toBe(true);
    state = result.nextState;
    expect(state).toBe('q2');
    
    // d: q2 -> q3
    result = transition(state, 'd');
    expect(result.isValid).toBe(true);
    state = result.nextState;
    expect(state).toBe('q3');
    
    // g: q3 -> q4
    result = transition(state, 'g');
    expect(result.isValid).toBe(true);
    state = result.nextState;
    expect(state).toBe('q4');
    
    // j: q4 -> qAccept
    result = transition(state, 'j');
    expect(result.isValid).toBe(true);
    state = result.nextState;
    expect(state).toBe('qAccept');
  });

  it('should reach qAccept with valid sequence a-c-e-h-j', () => {
    let state = 'q0';
    
    state = transition(state, 'a').nextState;
    expect(state).toBe('q1');
    
    state = transition(state, 'c').nextState;
    expect(state).toBe('q2');
    
    state = transition(state, 'e').nextState;
    expect(state).toBe('q3');
    
    state = transition(state, 'h').nextState;
    expect(state).toBe('q4');
    
    state = transition(state, 'j').nextState;
    expect(state).toBe('qAccept');
  });
});

describe('DFA Machine - Invalid Inputs', () => {
  it('should reject invalid input from q0', () => {
    const result = transition('q0', 'b');
    expect(result.nextState).toBe('qReject');
    expect(result.isValid).toBe(false);
  });

  it('should reject invalid input from q1', () => {
    const result = transition('q1', 'a');
    expect(result.nextState).toBe('qReject');
    expect(result.isValid).toBe(false);
  });

  it('should reject invalid input from q2', () => {
    const result = transition('q2', 'b');
    expect(result.nextState).toBe('qReject');
    expect(result.isValid).toBe(false);
  });

  it('should reject unrecognized symbol', () => {
    const result = transition('q0', 'z');
    expect(result.nextState).toBe('qReject');
    expect(result.isValid).toBe(false);
  });

  it('should reject empty input', () => {
    const result = transition('q0', '');
    expect(result.nextState).toBe('qReject');
    expect(result.isValid).toBe(false);
  });

  it('should reject null input', () => {
    const result = transition('q0', null);
    expect(result.nextState).toBe('qReject');
    expect(result.isValid).toBe(false);
  });
});

describe('DFA Machine - Terminal States', () => {
  it('should not allow transitions from qAccept', () => {
    const result = transition('qAccept', 'a');
    expect(result.nextState).toBe('qAccept');
    expect(result.isValid).toBe(false);
    expect(result.message).toContain('sudah selesai');
  });

  it('should not allow transitions from qReject', () => {
    const result = transition('qReject', 'a');
    expect(result.nextState).toBe('qReject');
    expect(result.isValid).toBe(false);
    expect(result.message).toContain('ditolak');
  });
});

describe('DFA Machine - Case Insensitivity', () => {
  it('should handle uppercase input', () => {
    const result = transition('q0', 'A');
    expect(result.nextState).toBe('q1');
    expect(result.isValid).toBe(true);
  });

  it('should handle mixed case input', () => {
    const result = transition('q1', 'B');
    expect(result.nextState).toBe('q2');
    expect(result.isValid).toBe(true);
  });
});
