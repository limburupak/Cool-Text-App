import React from 'react';
 
function Alert(props) {
  if (!props.alert) return null;
 
  const type = props.alert.type
    ? props.alert.type.toLowerCase()
    : 'success';
 
  return (
    <div className={`alert-banner alert-banner--${type}`} role="alert">
      <span className="alert-banner__dot" />
      <span>{props.alert.msg}</span>
    </div>
  );
}
 
export default Alert;