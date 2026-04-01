import React from 'react';
import '../stylesheet/components/InputField.css';

interface InputFieldProps {
  id: string;
  name?: string;
  label?: string;
  type: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  placeholder: string;
  className?: string;
}

const InputField: React.FC<InputFieldProps> = ({
  id,
  name,
  label,
  type,
  value,
  onChange,
  required = false,
  placeholder,
  className = 'classform-control input-field',
}) => (
  <div className="mb-3">
    {label && <label htmlFor={id} className="form-label">{label}</label>}
    <input
      placeholder={placeholder}
      type={type}
      className={className}
      id={id}
      name={name || id}
      value={value}
      onChange={onChange}
      required={required}
    />
  </div>
);

export default InputField;
