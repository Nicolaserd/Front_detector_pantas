import React from 'react';

interface CyberButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'error' | 'outline';
  glow?: boolean;
}

export const CyberButton: React.FC<CyberButtonProps> = ({ 
  children, 
  variant = 'outline', 
  glow = false, 
  className = '', 
  ...props 
}) => {
  const getVariantClass = () => {
    switch (variant) {
      case 'primary': return 'btn-primary';
      case 'secondary': return 'btn-secondary';
      case 'error': return 'btn-error';
      default: return 'btn-outline';
    }
  };

  return (
    <button 
      className={`cyber-button ${getVariantClass()} ${glow ? 'glow' : ''} ${className}`}
      {...props}
    >
      <span className="button-content">{children}</span>
    </button>
  );
};

export const CyberCard: React.FC<{ children: React.ReactNode; title?: string; idCode?: string; className?: string }> = ({ 
  children, 
  title, 
  idCode, 
  className = '' 
}) => (
  <div className={`cyber-card hud-border ${className}`}>
    <div className="hud-corner top-left"></div>
    <div className="hud-corner top-right"></div>
    <div className="hud-corner bottom-left"></div>
    <div className="hud-corner bottom-right"></div>
    
    {title && (
      <div className="card-header">
        <h3 className="font-header uppercase tracking-widest">{title}</h3>
        {idCode && <span className="id-code">{idCode}</span>}
      </div>
    )}
    
    <div className="card-body">
      {children}
    </div>

    <style>{`
      .cyber-card {
        background: rgba(20, 20, 25, 0.7);
        backdrop-filter: blur(10px);
        padding: var(--gutter);
        display: flex;
        flex-direction: column;
      }
      .card-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        border-bottom: 1px solid var(--color-outline);
        padding-bottom: var(--unit);
        margin-bottom: var(--gutter);
      }
      .card-header h3 {
        font-size: 12px;
        color: var(--color-on-surface-variant);
      }
      .id-code {
        font-size: 10px;
        font-family: var(--font-mono);
        color: var(--color-primary-dim);
      }
      .card-body {
        flex: 1;
      }
    `}</style>
  </div>
);

export const NeonBadge: React.FC<{ children: React.ReactNode; color?: 'primary' | 'secondary' | 'tertiary' | 'error'; variant?: 'solid' | 'outline' }> = ({ 
  children, 
  color = 'primary', 
  variant = 'outline' 
}) => (
  <span className={`neon-badge badge-${color} badge-${variant}`}>
    {children}
    <style>{`
      .neon-badge {
        padding: 2px 8px;
        font-size: 10px;
        font-weight: 700;
        text-transform: uppercase;
        border-radius: 2px;
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
      .badge-primary.badge-outline { border: 1px solid var(--color-primary); color: var(--color-primary); }
      .badge-secondary.badge-outline { border: 1px solid var(--color-secondary); color: var(--color-secondary); }
      .badge-tertiary.badge-outline { border: 1px solid var(--color-tertiary); color: var(--color-tertiary); }
      .badge-error.badge-outline { border: 1px solid var(--color-error); color: var(--color-error); }
    `}</style>
  </span>
);

export const SectionTitle: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <h2 className={`font-header uppercase tracking-tighter glow-text-primary ${className}`}>
    {children}
    <style>{`
      h2 {
        font-size: 1.2rem;
        font-weight: 700;
        color: var(--color-primary-bright);
      }
    `}</style>
  </h2>
);
