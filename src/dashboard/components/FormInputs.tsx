import React, { InputHTMLAttributes, SelectHTMLAttributes, ReactNode } from "react";
import { TERMINAL_STYLES } from "../core/constants";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  style?: React.CSSProperties;
}

export const TextInput: React.FC<InputProps> = ({ style, ...props }) => {
  return (
    <input
      type="text"
      style={{
        fontSize: TERMINAL_STYLES.fontSize,
        fontFamily: TERMINAL_STYLES.fontFamily,
        backgroundColor: TERMINAL_STYLES.bg,
        color: TERMINAL_STYLES.text,
        border: `1px solid ${TERMINAL_STYLES.border}`,
        outline: "none",
        padding: "4px 0",
        ...style,
      }}
      {...props}
    />
  );
};

interface NumberInputProps extends InputProps {
  min?: number | string;
  max?: number | string;
}

export const NumberInput: React.FC<NumberInputProps> = ({ style, min, max, ...props }) => {
  return (
    <input
      type="number"
      min={min}
      max={max}
      style={{
        fontSize: TERMINAL_STYLES.fontSize,
        fontFamily: TERMINAL_STYLES.fontFamily,
        border: `1px solid ${TERMINAL_STYLES.border}`,
        backgroundColor: TERMINAL_STYLES.bg,
        color: TERMINAL_STYLES.text,
        width: "64px",
        outline: "none",
        padding: "2px 0",
        ...style,
      }}
      {...props}
    />
  );
};

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  style?: React.CSSProperties;
  children?: ReactNode;
}

export const Select: React.FC<SelectProps> = ({ style, children, ...props }) => {
  return (
    <select
      style={{
        fontSize: TERMINAL_STYLES.fontSize,
        fontFamily: TERMINAL_STYLES.fontFamily,
        border: `1px solid ${TERMINAL_STYLES.border}`,
        backgroundColor: TERMINAL_STYLES.bg,
        color: TERMINAL_STYLES.text,
        outline: "none",
        padding: "2px 0",
        ...style,
      }}
      {...props}
    >
      {children}
    </select>
  );
};

export const Checkbox: React.FC<InputProps> = ({ style, checked, defaultChecked, ...props }) => {
  return (
    <input
      type="checkbox"
      style={{
        appearance: "none",
        WebkitAppearance: "none",
        MozAppearance: "none",
        cursor: "pointer",
        width: "14px",
        height: "14px",
        border: `1px solid ${TERMINAL_STYLES.borderLight}`,
        backgroundColor: "transparent",
        borderRadius: "2px",
        position: "relative",
        outline: "none",
        flexShrink: 0,
        ...style,
      }}
      checked={checked}
      defaultChecked={defaultChecked}
      {...props}
    />
  );
};

export const RadioButton: React.FC<InputProps> = ({ style, ...props }) => {
  return (
    <input
      type="radio"
      style={{
        appearance: "none",
        WebkitAppearance: "none",
        MozAppearance: "none",
        marginRight: "8px",
        cursor: "pointer",
        width: "14px",
        height: "14px",
        border: `1px solid ${TERMINAL_STYLES.borderLight}`,
        backgroundColor: "transparent",
        borderRadius: "50%",
        position: "relative",
        outline: "none",
        flexShrink: 0,
        ...style,
      }}
      {...props}
    />
  );
};

export const ColorInput: React.FC<InputProps> = ({ style, ...props }) => {
  return (
    <input
      type="color"
      style={{
        width: "48px",
        height: "24px",
        padding: 0,
        border: `1px solid ${TERMINAL_STYLES.border}`,
        cursor: "pointer",
        ...style,
      }}
      {...props}
    />
  );
};

export const FileInput: React.FC<InputProps> = ({ style, ...props }) => {
  return (
    <input
      type="file"
      style={{
        fontSize: TERMINAL_STYLES.fontSize,
        fontFamily: TERMINAL_STYLES.fontFamily,
        color: TERMINAL_STYLES.text,
        backgroundColor: TERMINAL_STYLES.bg,
        border: "none",
        outline: "none",
        padding: "2px 0",
        ...style,
      }}
      {...props}
    />
  );
};

interface LabelProps extends React.HTMLAttributes<HTMLDivElement> {
  style?: React.CSSProperties;
  children?: ReactNode;
}

export const Label: React.FC<LabelProps> = ({ style, children, ...props }) => {
  return (
    <div
      style={{
        marginBottom: "4px",
        color: TERMINAL_STYLES.text,
        fontSize: TERMINAL_STYLES.fontSize,
        fontFamily: TERMINAL_STYLES.fontFamily,
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
};

interface ValidationErrorProps {
  value: string;
  validation: {
    isValid: boolean;
    errorMessage?: string | null;
  };
}

export const ValidationError: React.FC<ValidationErrorProps> = ({ value, validation }) => {
  if (value.trim().length === 0 || validation.isValid) return null;
  
  return (
    <div className="text-red-400 text-[11px] mt-1 font-mono">
      {validation.errorMessage}
    </div>
  );
};