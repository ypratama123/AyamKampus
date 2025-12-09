'use client';

import styles from './StateVisualizer.module.css';

/**
 * StateVisualizer Component
 * Renders SVG diagram of DFA with states and transitions
 * 
 * @param {Object} props
 * @param {string} props.currentState - Current active state
 */
export default function StateVisualizer({ currentState }) {
  // State positions (x, y) in SVG coordinate system
  const statePositions = {
    q0: { x: 100, y: 150 },
    q1: { x: 250, y: 150 },
    q2: { x: 400, y: 150 },
    q3: { x: 550, y: 150 },
    q4: { x: 700, y: 150 },
    qAccept: { x: 850, y: 150 },
    qReject: { x: 400, y: 280 },
  };

  const stateRadius = 35;

  // Check if state is active
  const isActive = (state) => state === currentState;

  // Get state color based on type and active status
  const getStateColor = (state) => {
    if (state === 'qAccept') return '#10b981'; // green
    if (state === 'qReject') return '#ef4444'; // red
    return '#3b82f6'; // blue
  };

  // Render a state circle
  const renderState = (state, label) => {
    const pos = statePositions[state];
    const active = isActive(state);
    const color = getStateColor(state);
    const isAccept = state === 'qAccept';

    return (
      <g key={state} className={active ? styles.activeState : ''}>
        {/* Glow effect for active state */}
        {active && (
          <circle
            cx={pos.x}
            cy={pos.y}
            r={stateRadius + 8}
            fill={color}
            opacity="0.2"
            className={styles.glow}
          />
        )}
        
        {/* Main circle */}
        <circle
          cx={pos.x}
          cy={pos.y}
          r={stateRadius}
          fill={active ? color : 'white'}
          stroke={color}
          strokeWidth={active ? 3 : 2}
          className={styles.stateCircle}
        />
        
        {/* Double circle for accept state */}
        {isAccept && (
          <circle
            cx={pos.x}
            cy={pos.y}
            r={stateRadius - 6}
            fill="none"
            stroke={color}
            strokeWidth={2}
          />
        )}
        
        {/* State label */}
        <text
          x={pos.x}
          y={pos.y}
          textAnchor="middle"
          dominantBaseline="middle"
          className={styles.stateLabel}
          fill={active ? 'white' : color}
          fontWeight={active ? 'bold' : 'normal'}
        >
          {label}
        </text>
      </g>
    );
  };

  // Render arrow between two states
  const renderArrow = (from, to, label, curve = 0) => {
    const fromPos = statePositions[from];
    const toPos = statePositions[to];
    
    // Calculate arrow points
    const dx = toPos.x - fromPos.x;
    const dy = toPos.y - fromPos.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    const angle = Math.atan2(dy, dx);
    
    // Start and end points (adjusted for circle radius)
    const startX = fromPos.x + Math.cos(angle) * stateRadius;
    const startY = fromPos.y + Math.sin(angle) * stateRadius;
    const endX = toPos.x - Math.cos(angle) * stateRadius;
    const endY = toPos.y - Math.sin(angle) * stateRadius;
    
    // Control point for curve
    const midX = (startX + endX) / 2;
    const midY = (startY + endY) / 2;
    const controlX = midX - curve * Math.sin(angle);
    const controlY = midY + curve * Math.cos(angle);
    
    // Path for arrow
    const path = curve === 0
      ? `M ${startX} ${startY} L ${endX} ${endY}`
      : `M ${startX} ${startY} Q ${controlX} ${controlY} ${endX} ${endY}`;
    
    // Arrowhead
    const arrowSize = 8;
    const arrowAngle = Math.atan2(endY - controlY, endX - controlX);
    const arrowX1 = endX - arrowSize * Math.cos(arrowAngle - Math.PI / 6);
    const arrowY1 = endY - arrowSize * Math.sin(arrowAngle - Math.PI / 6);
    const arrowX2 = endX - arrowSize * Math.cos(arrowAngle + Math.PI / 6);
    const arrowY2 = endY - arrowSize * Math.sin(arrowAngle + Math.PI / 6);
    
    // Label position
    const labelX = curve === 0 ? midX : controlX;
    const labelY = curve === 0 ? midY - 10 : controlY - 10;
    
    return (
      <g key={`${from}-${to}-${label}`} className={styles.transition}>
        {/* Arrow line */}
        <path
          d={path}
          fill="none"
          stroke="#6b7280"
          strokeWidth="2"
          markerEnd="url(#arrowhead)"
        />
        
        {/* Arrowhead */}
        <polygon
          points={`${endX},${endY} ${arrowX1},${arrowY1} ${arrowX2},${arrowY2}`}
          fill="#6b7280"
        />
        
        {/* Label */}
        <text
          x={labelX}
          y={labelY}
          textAnchor="middle"
          className={styles.transitionLabel}
          fill="#6b7280"
        >
          {label}
        </text>
      </g>
    );
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>Diagram DFA</h2>
        <p className={styles.subtitle}>
          Visualisasi state dan transisi
        </p>
      </div>

      <div className={styles.svgContainer}>
        <svg
          viewBox="0 0 950 350"
          className={styles.svg}
          role="img"
          aria-label="Diagram DFA Nasi Ayam Kampus"
        >
          {/* Define arrowhead marker */}
          <defs>
            <marker
              id="arrowhead"
              markerWidth="10"
              markerHeight="10"
              refX="5"
              refY="5"
              orient="auto"
            >
              <polygon points="0 0, 10 5, 0 10" fill="#6b7280" />
            </marker>
          </defs>

          {/* Transitions */}
          {renderArrow('q0', 'q1', 'a')}
          {renderArrow('q1', 'q2', 'b, c')}
          {renderArrow('q2', 'q3', 'd, e, f')}
          {renderArrow('q3', 'q4', 'g, h, i')}
          {renderArrow('q4', 'qAccept', 'j')}
          
          {/* Transitions to reject state (curved) */}
          {renderArrow('q0', 'qReject', 'lainnya', 50)}
          {renderArrow('q1', 'qReject', 'lainnya', 40)}
          {renderArrow('q2', 'qReject', 'lainnya', 0)}
          {renderArrow('q3', 'qReject', 'lainnya', -40)}
          {renderArrow('q4', 'qReject', 'lainnya', -50)}

          {/* States */}
          {renderState('q0', 'q0')}
          {renderState('q1', 'q1')}
          {renderState('q2', 'q2')}
          {renderState('q3', 'q3')}
          {renderState('q4', 'q4')}
          {renderState('qAccept', 'Accept')}
          {renderState('qReject', 'Reject')}

          {/* Start arrow for q0 */}
          <g>
            <path
              d="M 50 150 L 65 150"
              stroke="#6b7280"
              strokeWidth="2"
              markerEnd="url(#arrowhead)"
            />
            <text x="30" y="145" fontSize="12" fill="#6b7280">Start</text>
          </g>
        </svg>
      </div>

      <div className={styles.legend}>
        <div className={styles.legendItem}>
          <div className={`${styles.legendCircle} ${styles.normal}`}></div>
          <span>State Normal</span>
        </div>
        <div className={styles.legendItem}>
          <div className={`${styles.legendCircle} ${styles.accept}`}></div>
          <span>Accept State</span>
        </div>
        <div className={styles.legendItem}>
          <div className={`${styles.legendCircle} ${styles.reject}`}></div>
          <span>Reject State</span>
        </div>
        <div className={styles.legendItem}>
          <div className={`${styles.legendCircle} ${styles.active}`}></div>
          <span>State Aktif</span>
        </div>
      </div>
    </div>
  );
}
