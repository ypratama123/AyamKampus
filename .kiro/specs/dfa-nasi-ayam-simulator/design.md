# Design Document

## Overview

The DFA Nasi Ayam Kampus Simulator is a single-page Next.js application that provides an interactive visualization of a Deterministic Finite Automaton modeling a food ordering process. The application consists of three main visual components (Input Panel, State Visualizer, and Log Viewer) orchestrated by a central DFA state machine. The architecture emphasizes separation of concerns with the DFA logic isolated from UI components, enabling easy testing and maintenance.

The application uses React hooks for state management, SVG for DFA visualization, and CSS modules for styling. The design prioritizes educational clarity while maintaining a modern, professional aesthetic suitable for both learning and demonstration purposes.

## Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────┐
│                   Next.js App                        │
│                                                      │
│  ┌────────────────────────────────────────────┐    │
│  │         /dfa Page Component                 │    │
│  │                                              │    │
│  │  ┌──────────────┐  ┌──────────────────┐   │    │
│  │  │ Input Panel  │  │ State Visualizer │   │    │
│  │  └──────────────┘  └──────────────────┘   │    │
│  │                                              │    │
│  │  ┌──────────────────────────────────────┐  │    │
│  │  │         Log Viewer                    │  │    │
│  │  └──────────────────────────────────────┘  │    │
│  │                                              │    │
│  │         React State (currentState, log)     │    │
│  └────────────────────────────────────────────┘    │
│                        │                             │
│                        ▼                             │
│              ┌──────────────────┐                   │
│              │   dfaMachine.js  │                   │
│              │  (Pure Logic)    │                   │
│              └──────────────────┘                   │
└─────────────────────────────────────────────────────┘
```

### Component Hierarchy

- **App Router Structure**: Uses Next.js 13+ App Router with pages at `/` (landing) and `/dfa` (simulator)
- **Page Component** (`/dfa/page.js`): Container managing application state and coordinating child components
- **Input Panel**: Renders input buttons and handles user interactions
- **State Visualizer**: Renders SVG-based DFA diagram with dynamic highlighting
- **Log Viewer**: Displays chronological list of state transitions
- **DFA Machine**: Pure JavaScript module providing transition logic and validation

### Data Flow

1. User clicks input button in Input Panel
2. Page component calls dfaMachine.transition() with current state and input symbol
3. DFA Machine returns new state and validation result
4. Page component updates React state (currentState, log)
5. State Visualizer re-renders with new highlighted state
6. Log Viewer appends new transition entry

## Components and Interfaces

### DFA Machine Module (`lib/dfaMachine.js`)

**Purpose**: Encapsulates all DFA transition logic as pure functions

**Exports**:
```javascript
{
  STATES: {
    Q0: 'q0',
    Q1: 'q1',
    Q2: 'q2',
    Q3: 'q3',
    Q4: 'q4',
    ACCEPT: 'qAccept',
    REJECT: 'qReject'
  },
  
  SYMBOLS: {
    A: 'a', // uang valid
    B: 'b', // ayam goreng
    C: 'c', // ayam bakar
    D: 'd', // sambal merah
    E: 'e', // sambal hijau
    F: 'f', // sambal rawit
    G: 'g', // es teh
    H: 'h', // air mineral
    I: 'i', // es jeruk
    J: 'j'  // konfirmasi
  },
  
  SYMBOL_LABELS: {
    'a': 'Uang Valid',
    'b': 'Ayam Goreng',
    // ... etc
  },
  
  transition(currentState, inputSymbol): {
    nextState: string,
    isValid: boolean,
    message: string
  },
  
  getValidInputs(currentState): string[],
  
  isAcceptState(state): boolean,
  
  isRejectState(state): boolean,
  
  getInitialState(): string
}
```

**Transition Table Implementation**:
```javascript
const TRANSITIONS = {
  'q0': { 'a': 'q1' },
  'q1': { 'b': 'q2', 'c': 'q2' },
  'q2': { 'd': 'q3', 'e': 'q3', 'f': 'q3' },
  'q3': { 'g': 'q4', 'h': 'q4', 'i': 'q4' },
  'q4': { 'j': 'qAccept' }
};
```

### Input Panel Component (`components/InputPanel.jsx`)

**Props**:
```javascript
{
  currentState: string,
  onInput: (symbol: string) => void,
  onReset: () => void,
  disabled: boolean
}
```

**Responsibilities**:
- Render 10 input buttons (a-j) with Indonesian labels
- Display symbol meaning below each button
- Disable buttons when in accept/reject state
- Provide reset button
- Apply hover and active states for user feedback

**Layout**: Grid layout with 2-3 columns, responsive to screen size

### State Visualizer Component (`components/StateVisualizer.jsx`)

**Props**:
```javascript
{
  currentState: string,
  transitionHistory: Array<{from: string, to: string, symbol: string}>
}
```

**Responsibilities**:
- Render SVG diagram showing all 7 states as circles
- Draw directed arrows representing valid transitions
- Label arrows with input symbols
- Highlight current state with distinct color/border
- Position states in logical flow (left to right: q0 → q1 → q2 → q3 → q4 → qAccept, with qReject below)

**Visual Design**:
- States: Circles with 60px diameter
- Accept state: Double circle border
- Reject state: Red color
- Current state: Glowing effect with scale animation
- Arrows: Curved paths with arrowheads
- Labels: Positioned along arrow paths

### Log Viewer Component (`components/LogViewer.jsx`)

**Props**:
```javascript
{
  log: Array<{
    sequence: number,
    symbol: string,
    symbolLabel: string,
    fromState: string,
    toState: string,
    timestamp: string,
    isValid: boolean
  }>
}
```

**Responsibilities**:
- Display scrollable list of transition entries
- Format each entry showing: sequence number, symbol, state transition, timestamp
- Highlight invalid transitions in red
- Auto-scroll to latest entry
- Show empty state message when log is empty

### Page Component (`app/dfa/page.js`)

**State**:
```javascript
{
  currentState: string,
  log: Array<LogEntry>,
  sequenceNumber: number
}
```

**Methods**:
- `handleInput(symbol)`: Process input through DFA machine, update state and log
- `handleReset()`: Reset to initial state and clear log
- `addLogEntry(symbol, fromState, toState, isValid)`: Append to log with timestamp

## Data Models

### State Type
```javascript
type State = 'q0' | 'q1' | 'q2' | 'q3' | 'q4' | 'qAccept' | 'qReject';
```

### Symbol Type
```javascript
type Symbol = 'a' | 'b' | 'c' | 'd' | 'e' | 'f' | 'g' | 'h' | 'i' | 'j';
```

### Transition Result
```javascript
interface TransitionResult {
  nextState: State;
  isValid: boolean;
  message: string;
}
```

### Log Entry
```javascript
interface LogEntry {
  sequence: number;
  symbol: Symbol;
  symbolLabel: string;
  fromState: State;
  toState: State;
  timestamp: string;
  isValid: boolean;
}
```

### DFA Configuration
```javascript
interface DFAConfig {
  states: State[];
  alphabet: Symbol[];
  transitions: Map<State, Map<Symbol, State>>;
  initialState: State;
  acceptStates: State[];
  rejectStates: State[];
}
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*


### Property 1: Valid transitions update state correctly
*For any* valid state-symbol pair defined in the transition table, processing that symbol should result in the DFA transitioning to the correct next state as specified in the transition rules.
**Validates: Requirements 1.2, 1.3**

### Property 2: Invalid inputs lead to rejection
*For any* state and any input symbol that does not have a valid transition defined, the DFA should transition to the qReject state.
**Validates: Requirements 1.4, 6.6**

### Property 3: State visualization updates on state change
*For any* state transition, the State Visualizer should update to highlight the new current state with distinct visual styling.
**Validates: Requirements 2.3, 2.5**

### Property 4: Input processing triggers DFA logic
*For any* input button click, the system should process that symbol through the DFA Machine and update the current state accordingly.
**Validates: Requirements 3.3**

### Property 5: Log entries are created for all inputs
*For any* input symbol processed, the Log Viewer should append a new entry containing the symbol, previous state, new state, and sequence information in chronological order.
**Validates: Requirements 4.1, 4.2, 4.5**

### Property 6: Reset restores complete initial state
*For any* current state and log history, triggering reset should return the DFA to q0, clear all log entries, update the State Visualizer to highlight q0, and restore all UI components to their initial state.
**Validates: Requirements 8.1, 8.2, 8.3, 8.4**

### Property 7: Reset is always available
*For any* state (including qAccept and qReject), the reset button should remain accessible and functional.
**Validates: Requirements 8.5**

## Error Handling

### Invalid Input Handling
- **Detection**: DFA Machine checks if input symbol exists in transition table for current state
- **Response**: Transition to qReject state with error message
- **User Feedback**: Log entry marked as invalid, State Visualizer highlights qReject in red
- **Recovery**: User must click reset button to return to q0

### Terminal State Handling
- **Accept State**: Disable input buttons except reset, display success message
- **Reject State**: Disable input buttons except reset, display error message with last invalid input
- **Visual Indication**: Accept state shows green glow, Reject state shows red glow

### Edge Cases
- **Rapid Input**: Debounce button clicks to prevent race conditions
- **Empty Log**: Display placeholder message "Belum ada input" when log is empty
- **Long Log**: Implement scrolling with auto-scroll to latest entry
- **State Persistence**: No persistence - state resets on page refresh (intentional for educational clarity)

### Validation
- **Input Validation**: Only accept single-character symbols a-j
- **State Validation**: Verify state exists in STATES enum before transitions
- **Transition Validation**: Check transition exists before applying

## Testing Strategy

### Unit Testing

The application will use **Vitest** as the testing framework for unit tests, chosen for its speed, native ESM support, and excellent integration with Next.js.

**Unit Test Coverage**:

1. **DFA Machine Logic** (`dfaMachine.test.js`):
   - Test specific transition examples (q0 + 'a' → q1, q1 + 'b' → q2, etc.)
   - Test initial state is q0
   - Test accept state reached with valid sequence 'a-b-d-g-j'
   - Test reject state reached with invalid input
   - Test getValidInputs returns correct symbols for each state
   - Test helper functions (isAcceptState, isRejectState)

2. **Component Rendering** (`InputPanel.test.jsx`, `StateVisualizer.test.jsx`, `LogViewer.test.jsx`):
   - Test InputPanel renders 10 buttons with correct labels
   - Test StateVisualizer renders all 7 states
   - Test LogViewer displays log entries correctly
   - Test reset button is present and clickable

3. **Integration Tests** (`dfa-page.test.jsx`):
   - Test complete valid ordering sequence
   - Test invalid input handling
   - Test reset functionality clears state and log

### Property-Based Testing

The application will use **fast-check** as the property-based testing library for JavaScript/TypeScript, chosen for its comprehensive generator library and excellent TypeScript support.

**Property-Based Test Configuration**:
- Minimum 100 iterations per property test
- Each property test tagged with format: `**Feature: dfa-nasi-ayam-simulator, Property {number}: {property_text}**`
- Each correctness property implemented by a single property-based test

**Property Test Coverage**:

1. **Property 1: Valid transitions** (`dfaMachine.property.test.js`):
   - Generate random valid state-symbol pairs from transition table
   - Verify transition produces expected next state
   - Tag: `**Feature: dfa-nasi-ayam-simulator, Property 1: Valid transitions update state correctly**`

2. **Property 2: Invalid inputs** (`dfaMachine.property.test.js`):
   - Generate random state and invalid symbol combinations
   - Verify all lead to qReject
   - Tag: `**Feature: dfa-nasi-ayam-simulator, Property 2: Invalid inputs lead to rejection**`

3. **Property 3: State visualization** (`StateVisualizer.property.test.jsx`):
   - Generate random state transitions
   - Verify highlighted state updates correctly
   - Tag: `**Feature: dfa-nasi-ayam-simulator, Property 3: State visualization updates on state change**`

4. **Property 4: Input processing** (`dfa-page.property.test.jsx`):
   - Generate random valid input sequences
   - Verify each input triggers state update
   - Tag: `**Feature: dfa-nasi-ayam-simulator, Property 4: Input processing triggers DFA logic**`

5. **Property 5: Log entries** (`LogViewer.property.test.jsx`):
   - Generate random input sequences
   - Verify log contains all transitions in order with correct information
   - Tag: `**Feature: dfa-nasi-ayam-simulator, Property 5: Log entries are created for all inputs**`

6. **Property 6: Reset completeness** (`dfa-page.property.test.jsx`):
   - Generate random state and log combinations
   - Verify reset returns everything to initial state
   - Tag: `**Feature: dfa-nasi-ayam-simulator, Property 6: Reset restores complete initial state**`

7. **Property 7: Reset availability** (`dfa-page.property.test.jsx`):
   - Generate random states
   - Verify reset button is always functional
   - Tag: `**Feature: dfa-nasi-ayam-simulator, Property 7: Reset is always available**`

### Test Execution
- Run tests with: `npm run test`
- Run tests in watch mode during development: `npm run test:watch`
- Generate coverage report: `npm run test:coverage`
- Target: 80%+ code coverage for core logic (DFA Machine)

## Implementation Notes

### Technology Stack
- **Framework**: Next.js 14+ with App Router
- **Language**: JavaScript (ES6+) / TypeScript optional
- **Styling**: CSS Modules + Global CSS
- **State Management**: React useState hooks
- **Testing**: Vitest + fast-check
- **Fonts**: Inter or Poppins from Google Fonts

### File Structure
```
src/
├── app/
│   ├── page.js                 # Landing page
│   ├── layout.js               # Root layout
│   ├── globals.css             # Global styles
│   └── dfa/
│       ├── page.js             # Main simulator page
│       └── dfa.module.css      # DFA page styles
├── components/
│   ├── InputPanel.jsx
│   ├── InputPanel.module.css
│   ├── StateVisualizer.jsx
│   ├── StateVisualizer.module.css
│   ├── LogViewer.jsx
│   └── LogViewer.module.css
└── lib/
    └── dfaMachine.js           # Pure DFA logic
```

### Styling Guidelines
- **Color Palette**:
  - Background: #FAFAFA (light gray)
  - Card background: #FFFFFF
  - Primary accent: #3B82F6 (blue)
  - Success: #10B981 (green)
  - Error: #EF4444 (red)
  - Text: #1F2937 (dark gray)
  - Border: #E5E7EB (light gray)

- **Typography**:
  - Font family: 'Inter', sans-serif
  - Headings: 600 weight
  - Body: 400 weight
  - Button labels: 500 weight

- **Spacing**:
  - Container padding: 2rem
  - Component gap: 1.5rem
  - Button padding: 0.75rem 1.5rem
  - Border radius: 0.5rem (8px)

- **Animations**:
  - Transition duration: 200ms
  - Easing: ease-in-out
  - Hover scale: 1.02
  - Active state highlight: glow effect

### Performance Considerations
- SVG rendering optimized with viewBox and minimal path complexity
- Log viewer implements virtual scrolling if entries exceed 100
- Memoize StateVisualizer to prevent unnecessary re-renders
- Debounce input buttons with 100ms delay

### Accessibility
- All buttons have aria-labels in Indonesian
- State visualizer includes aria-live region for screen readers
- Keyboard navigation support (Tab, Enter, Space)
- Color contrast meets WCAG AA standards
- Focus indicators visible on all interactive elements

### Browser Support
- Modern browsers (Chrome, Firefox, Safari, Edge)
- ES6+ features used (no IE11 support needed)
- Responsive design: 320px - 1920px viewport width
