import React from 'react';

const Button = ({ children, onClick, type = 'button', variant = 'primary', className = '', style = {}, ...rest }) => {
  const cn = `btn ${variant === 'ghost' ? 'btn-ghost' : 'btn-primary'} ${className}`.trim();
  return (
    <button type={type} onClick={onClick} className={cn} style={style} {...rest}>
      {children}
    </button>
  );
};

export default Button;
