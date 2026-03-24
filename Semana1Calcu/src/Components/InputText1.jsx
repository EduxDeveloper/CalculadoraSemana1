import React from "react";

const InputText = ({ label, placeholder,
     value, onChange, type }) => {
  return (
    <div className="input-container">
      <h1>{label}</h1>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
       className="input form-control"/>
    </div>
  );
};
 
export default InputText;