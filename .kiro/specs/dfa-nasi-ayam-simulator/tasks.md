# Implementation Plan

- [x] 1. Initialize Next.js project and setup dependencies



  - Create Next.js 14+ project with App Router
  - Install dependencies: Vitest, fast-check, and testing utilities
  - Configure Vitest for Next.js environment
  - Setup Google Fonts (Inter) in layout
  - Create basic folder structure (app, components, lib)
  - _Requirements: 7.1, 7.2, 7.5_

- [x] 2. Implement DFA Machine core logic



  - Create `lib/dfaMachine.js` with STATES and SYMBOLS constants
  - Implement transition table with all valid state transitions
  - Implement `transition(currentState, inputSymbol)` function
  - Implement `getValidInputs(currentState)` helper function
  - Implement `isAcceptState()` and `isRejectState()` helper functions
  - Implement `getInitialState()` function
  - Create SYMBOL_LABELS object with Indonesian labels
  - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5, 1.1_

- [x] 2.1 Write unit tests for DFA Machine


  - Test initial state is q0
  - Test specific transitions (q0+'a'→q1, q1+'b'→q2, etc.)
  - Test valid sequence 'a-b-d-g-j' reaches qAccept
  - Test invalid inputs lead to qReject
  - Test getValidInputs returns correct symbols
  - Test helper functions
  - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5, 1.4_

- [x] 2.2 Write property test for valid transitions


  - **Property 1: Valid transitions update state correctly**
  - **Validates: Requirements 1.2, 1.3**
  - Generate random valid state-symbol pairs from transition table
  - Verify each transition produces the expected next state
  - Configure to run 100+ iterations

- [x] 2.3 Write property test for invalid inputs

  - **Property 2: Invalid inputs lead to rejection**
  - **Validates: Requirements 1.4, 6.6**
  - Generate random states and invalid symbol combinations
  - Verify all invalid inputs lead to qReject state
  - Configure to run 100+ iterations

- [x] 3. Create Input Panel component





  - Create `components/InputPanel.jsx` with props interface
  - Render 10 input buttons (a-j) in grid layout
  - Display Indonesian labels for each symbol using SYMBOL_LABELS
  - Implement onClick handler to call onInput prop
  - Add reset button with onReset handler
  - Disable buttons when disabled prop is true
  - Create `components/InputPanel.module.css` with modern styling
  - Apply hover and active states with smooth transitions
  - _Requirements: 3.1, 3.2, 3.3, 3.4, 5.3, 5.4_

- [x] 3.1 Write unit tests for Input Panel


  - Test renders 10 input buttons
  - Test buttons have correct labels
  - Test reset button is present
  - Test onClick handlers are called

  - _Requirements: 3.1, 3.2_

- [x] 4. Create State Visualizer component


  - Create `components/StateVisualizer.jsx` with props interface
  - Design SVG layout with 7 state circles positioned logically
  - Implement state circles with labels (q0-q4, qAccept, qReject)
  - Draw qAccept with double circle border
  - Draw directed arrows for all valid transitions
  - Label arrows with input symbols
  - Implement highlighting logic for current state
  - Add glow effect and scale animation for active state
  - Style qReject in red, qAccept in green

  - Create `components/StateVisualizer.module.css`
  - _Requirements: 2.1, 2.2, 2.3, 2.4, 5.3_

- [x] 4.1 Write unit tests for State Visualizer

  - Test renders all 7 states
  - Test renders transition arrows
  - Test current state is highlighted
  - _Requirements: 2.1, 2.2_

- [x] 4.2 Write property test for state visualization updates



  - **Property 3: State visualization updates on state change**
  - **Validates: Requirements 2.3, 2.5**
  - Generate random state transitions
  - Verify highlighted state updates correctly in rendered output
  - Configure to run 100+ iterations

- [x] 5. Create Log Viewer component



  - Create `components/LogViewer.jsx` with props interface
  - Render scrollable list of log entries
  - Format each entry: sequence number, symbol, state transition, timestamp
  - Highlight invalid transitions in red
  - Implement auto-scroll to latest entry
  - Display empty state message when log is empty
  - Create `components/LogViewer.module.css` with styling
  - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5_

- [x] 5.1 Write unit tests for Log Viewer


  - Test displays log entries correctly
  - Test shows empty state message
  - Test invalid entries are highlighted
  - _Requirements: 4.1, 4.3_

- [x] 5.2 Write property test for log entry creation

  - **Property 5: Log entries are created for all inputs**
  - **Validates: Requirements 4.1, 4.2, 4.5**
  - Generate random input sequences
  - Verify log contains all transitions in chronological order
  - Verify each entry has correct symbol, states, and sequence info
  - Configure to run 100+ iterations

- [ ] 6. Implement main DFA page



  - Create `app/dfa/page.js` as main simulator page
  - Initialize React state: currentState, log, sequenceNumber
  - Implement handleInput function to process symbols through DFA Machine
  - Implement handleReset function to reset state and clear log
  - Implement addLogEntry function with timestamp generation
  - Render InputPanel, StateVisualizer, and LogViewer components
  - Pass appropriate props to each component
  - Disable input buttons when in qAccept or qReject state
  - Create `app/dfa/dfa.module.css` for page layout
  - _Requirements: 1.2, 1.4, 1.5, 3.3, 7.4, 8.1, 8.2, 8.3_

- [x] 6.1 Write integration tests for DFA page

  - Test complete valid ordering sequence
  - Test invalid input handling
  - Test reset functionality
  - _Requirements: 1.2, 1.4, 8.1_

- [x] 6.2 Write property test for input processing

  - **Property 4: Input processing triggers DFA logic**
  - **Validates: Requirements 3.3**
  - Generate random valid input sequences
  - Verify each input triggers state update correctly
  - Configure to run 100+ iterations

- [x] 6.3 Write property test for reset completeness

  - **Property 6: Reset restores complete initial state**
  - **Validates: Requirements 8.1, 8.2, 8.3, 8.4**
  - Generate random states and log histories
  - Verify reset returns DFA to q0, clears log, and resets UI
  - Configure to run 100+ iterations

- [x] 6.4 Write property test for reset availability

  - **Property 7: Reset is always available**
  - **Validates: Requirements 8.5**
  - Generate random states including terminal states
  - Verify reset button is always functional
  - Configure to run 100+ iterations

- [x] 7. Create landing page and global styles

  - Create `app/page.js` as landing page with link to /dfa
  - Add welcome message and brief explanation in Indonesian
  - Create `app/layout.js` with Inter font from Google Fonts
  - Create `app/globals.css` with color palette and base styles
  - Apply modern, soft color scheme (white, light gray, blue accents)
  - Set up responsive layout styles
  - Add CSS reset and normalize styles
  - _Requirements: 5.1, 5.2, 5.5, 7.1_

- [x] 8. Polish UI and add final touches


  - Review all components for consistent styling
  - Ensure rounded corners, shadows, and transitions are applied
  - Verify color contrast meets accessibility standards
  - Add aria-labels to buttons in Indonesian
  - Implement keyboard navigation support
  - Add focus indicators to interactive elements
  - Test responsive layout on mobile and desktop
  - Add success/error messages for terminal states
  - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5_

- [x] 9. Final checkpoint - Ensure all tests pass


  - Ensure all tests pass, ask the user if questions arise.
