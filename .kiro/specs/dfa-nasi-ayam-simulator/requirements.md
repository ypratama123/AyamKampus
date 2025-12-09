# Requirements Document

## Introduction

The DFA Nasi Ayam Kampus Simulator is a web-based educational application that demonstrates Deterministic Finite Automata (DFA) concepts through an interactive food ordering simulation. Users input symbols representing ordering steps (payment, chicken selection, chili selection, drink selection, and confirmation), and the system visualizes state transitions according to formal DFA rules. The application serves as both an educational tool for understanding DFA theory and a practical demonstration of state machine implementation.

## Glossary

- **DFA**: Deterministic Finite Automaton - a computational model with defined states, transitions, and acceptance conditions
- **State**: A specific condition in the DFA representing progress in the ordering process
- **Transition**: Movement from one state to another based on input symbols
- **Input Symbol**: Single-character codes (a-j) representing ordering actions
- **Accept State**: Final state (qAccept) indicating a valid, complete order
- **Reject State**: Error state (qReject) indicating invalid input sequence
- **State Visualizer**: Visual component displaying the DFA diagram with current state highlighted
- **Input Panel**: User interface component containing input symbol buttons
- **Log Viewer**: Component displaying history of inputs and state transitions
- **DFA Machine**: Core logic module implementing state transition rules

## Requirements

### Requirement 1

**User Story:** As a user, I want to input ordering symbols sequentially, so that I can simulate the food ordering process through the DFA.

#### Acceptance Criteria

1. WHEN the application starts THEN the DFA Machine SHALL initialize to state q0
2. WHEN a user clicks an input button (a-j) THEN the DFA Machine SHALL process the symbol and transition to the appropriate next state
3. WHEN an input symbol is valid for the current state THEN the DFA Machine SHALL update the current state according to the transition rules
4. WHEN an input symbol is invalid for the current state THEN the DFA Machine SHALL transition to qReject state
5. WHEN the DFA Machine reaches qAccept state THEN the system SHALL indicate successful order completion

### Requirement 2

**User Story:** As a user, I want to see a visual representation of the DFA states and transitions, so that I can understand the automaton structure and current position.

#### Acceptance Criteria

1. WHEN the State Visualizer renders THEN the system SHALL display all seven states (q0, q1, q2, q3, q4, qAccept, qReject) as visual nodes
2. WHEN the State Visualizer renders THEN the system SHALL display all valid transitions as directed edges between states
3. WHEN the current state changes THEN the State Visualizer SHALL highlight the active state with distinct visual styling
4. WHEN displaying transitions THEN the system SHALL label each edge with its corresponding input symbol
5. WHILE the user interacts with the system THEN the State Visualizer SHALL update the highlighted state in real-time

### Requirement 3

**User Story:** As a user, I want to see which input symbols are available at each step, so that I can make valid ordering choices.

#### Acceptance Criteria

1. WHEN the Input Panel renders THEN the system SHALL display buttons for all ten input symbols (a through j)
2. WHEN the Input Panel renders THEN the system SHALL display descriptive labels for each symbol showing its meaning
3. WHEN a user clicks an input button THEN the system SHALL process that symbol through the DFA Machine
4. WHEN the DFA reaches qAccept or qReject state THEN the system SHALL provide a reset option to return to q0
5. WHILE displaying input buttons THEN the system SHALL use clear, readable labels in Indonesian language

### Requirement 4

**User Story:** As a user, I want to see a history of my inputs and state changes, so that I can track the ordering process and understand what happened.

#### Acceptance Criteria

1. WHEN a user inputs a symbol THEN the Log Viewer SHALL append an entry showing the symbol, previous state, and new state
2. WHEN the log updates THEN the system SHALL display entries in chronological order with the most recent at the bottom
3. WHEN the DFA transitions to qReject THEN the Log Viewer SHALL indicate which input caused the rejection
4. WHEN the user resets the simulation THEN the Log Viewer SHALL clear all previous entries
5. WHILE displaying log entries THEN the system SHALL format each entry with timestamp or sequence number

### Requirement 5

**User Story:** As a user, I want the application to have a modern, clean interface, so that the learning experience is pleasant and professional.

#### Acceptance Criteria

1. WHEN the application renders THEN the system SHALL apply a modern, responsive layout that works on desktop and mobile devices
2. WHEN displaying UI components THEN the system SHALL use soft color palette with white, light gray, and blue or green accents
3. WHEN rendering interactive elements THEN the system SHALL apply rounded corners, shadows, and smooth transition animations
4. WHEN the user interacts with buttons THEN the system SHALL provide visual feedback through hover and active states
5. WHILE displaying text content THEN the system SHALL use modern sans-serif fonts such as Inter or Poppins

### Requirement 6

**User Story:** As a user, I want the DFA transition logic to be correctly implemented, so that the simulation accurately represents the defined automaton.

#### Acceptance Criteria

1. WHEN in state q0 and input 'a' is received THEN the DFA Machine SHALL transition to state q1
2. WHEN in state q1 and input 'b' or 'c' is received THEN the DFA Machine SHALL transition to state q2
3. WHEN in state q2 and input 'd', 'e', or 'f' is received THEN the DFA Machine SHALL transition to state q3
4. WHEN in state q3 and input 'g', 'h', or 'i' is received THEN the DFA Machine SHALL transition to state q4
5. WHEN in state q4 and input 'j' is received THEN the DFA Machine SHALL transition to qAccept
6. WHEN any invalid input is received for the current state THEN the DFA Machine SHALL transition to qReject

### Requirement 7

**User Story:** As a developer, I want the application built with Next.js using the App Router, so that it follows modern React patterns and is maintainable.

#### Acceptance Criteria

1. WHEN the project is initialized THEN the system SHALL use Next.js framework with App Router architecture
2. WHEN organizing code THEN the system SHALL separate components into reusable React components in the components directory
3. WHEN implementing DFA logic THEN the system SHALL isolate state machine logic in a dedicated module (dfaMachine.js)
4. WHEN structuring the application THEN the system SHALL place the main simulation interface at the /dfa route
5. WHEN managing styles THEN the system SHALL use CSS modules or global styles organized in a styles directory

### Requirement 8

**User Story:** As a user, I want to reset the simulation at any time, so that I can start a new ordering process without refreshing the page.

#### Acceptance Criteria

1. WHEN the user clicks a reset button THEN the DFA Machine SHALL return to state q0
2. WHEN the simulation resets THEN the Log Viewer SHALL clear all history entries
3. WHEN the simulation resets THEN the State Visualizer SHALL highlight q0 as the active state
4. WHEN the simulation resets THEN the system SHALL maintain all UI components in their initial state
5. WHILE in any state THEN the reset button SHALL remain accessible and functional
