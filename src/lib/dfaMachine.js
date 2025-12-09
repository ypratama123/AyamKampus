// DFA Machine - Core logic untuk Nasi Ayam Kampus Simulator
// Implements Deterministic Finite Automaton transition rules

// State constants
export const STATES = {
  Q0: 'q0',
  Q1: 'q1',
  Q2: 'q2',
  Q3: 'q3',
  Q4: 'q4',
  ACCEPT: 'qAccept',
  REJECT: 'qReject',
};

// Input symbol constants
export const SYMBOLS = {
  A: 'a', // uang valid
  B: 'b', // ayam goreng
  C: 'c', // ayam bakar
  D: 'd', // sambal merah
  E: 'e', // sambal hijau
  F: 'f', // sambal rawit
  G: 'g', // es teh
  H: 'h', // air mineral
  I: 'i', // es jeruk
  J: 'j', // konfirmasi
};

// Indonesian labels for each symbol
export const SYMBOL_LABELS = {
  a: 'Uang Valid',
  b: 'Ayam Goreng',
  c: 'Ayam Bakar',
  d: 'Sambal Merah',
  e: 'Sambal Hijau',
  f: 'Sambal Rawit',
  g: 'Es Teh',
  h: 'Air Mineral',
  i: 'Es Jeruk',
  j: 'Konfirmasi',
};

// Transition table - defines valid state transitions
// Format: { currentState: { inputSymbol: nextState } }
const TRANSITIONS = {
  q0: { a: 'q1' },
  q1: { b: 'q2', c: 'q2' },
  q2: { d: 'q3', e: 'q3', f: 'q3' },
  q3: { g: 'q4', h: 'q4', i: 'q4' },
  q4: { j: 'qAccept' },
};

/**
 * Get the initial state of the DFA
 * @returns {string} Initial state (q0)
 */
export function getInitialState() {
  return STATES.Q0;
}

/**
 * Check if a state is an accept state
 * @param {string} state - State to check
 * @returns {boolean} True if state is accept state
 */
export function isAcceptState(state) {
  return state === STATES.ACCEPT;
}

/**
 * Check if a state is a reject state
 * @param {string} state - State to check
 * @returns {boolean} True if state is reject state
 */
export function isRejectState(state) {
  return state === STATES.REJECT;
}

/**
 * Get valid input symbols for a given state
 * @param {string} currentState - Current state
 * @returns {string[]} Array of valid input symbols
 */
export function getValidInputs(currentState) {
  // Terminal states have no valid inputs
  if (isAcceptState(currentState) || isRejectState(currentState)) {
    return [];
  }

  // Return valid inputs from transition table
  const validInputs = TRANSITIONS[currentState];
  return validInputs ? Object.keys(validInputs) : [];
}

/**
 * Process a state transition based on current state and input symbol
 * @param {string} currentState - Current state of the DFA
 * @param {string} inputSymbol - Input symbol to process
 * @returns {Object} Transition result with nextState, isValid, and message
 */
export function transition(currentState, inputSymbol) {
  // Validate input symbol
  if (!inputSymbol || typeof inputSymbol !== 'string') {
    return {
      nextState: STATES.REJECT,
      isValid: false,
      message: 'Input tidak valid',
    };
  }

  // Normalize input to lowercase
  const symbol = inputSymbol.toLowerCase();

  // Check if symbol is in alphabet
  const validSymbols = Object.values(SYMBOLS);
  if (!validSymbols.includes(symbol)) {
    return {
      nextState: STATES.REJECT,
      isValid: false,
      message: `Simbol '${symbol}' tidak dikenali`,
    };
  }

  // Terminal states cannot transition
  if (isAcceptState(currentState)) {
    return {
      nextState: currentState,
      isValid: false,
      message: 'Pesanan sudah selesai. Silakan reset untuk memulai lagi.',
    };
  }

  if (isRejectState(currentState)) {
    return {
      nextState: currentState,
      isValid: false,
      message: 'Input ditolak. Silakan reset untuk memulai lagi.',
    };
  }

  // Check if transition exists for current state and symbol
  const stateTransitions = TRANSITIONS[currentState];
  if (!stateTransitions || !stateTransitions[symbol]) {
    return {
      nextState: STATES.REJECT,
      isValid: false,
      message: `Input '${SYMBOL_LABELS[symbol]}' tidak valid untuk state saat ini`,
    };
  }

  // Valid transition found
  const nextState = stateTransitions[symbol];
  const symbolLabel = SYMBOL_LABELS[symbol];

  let message = `Transisi: ${currentState} → ${nextState} (${symbolLabel})`;
  
  if (isAcceptState(nextState)) {
    message = '✅ Pesanan berhasil! Selamat menikmati Nasi Ayam Kampus Anda!';
  }

  return {
    nextState,
    isValid: true,
    message,
  };
}

/**
 * Get all states in the DFA
 * @returns {string[]} Array of all states
 */
export function getAllStates() {
  return Object.values(STATES);
}

/**
 * Get all symbols in the alphabet
 * @returns {string[]} Array of all symbols
 */
export function getAllSymbols() {
  return Object.values(SYMBOLS);
}

/**
 * Get the complete transition table
 * @returns {Object} Transition table
 */
export function getTransitionTable() {
  return { ...TRANSITIONS };
}
