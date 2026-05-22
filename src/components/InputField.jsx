import ErrorText from "./ErrorText";

function InputField({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  error,
  inputMode,
}) {
  return (
    <div className="field">
      <label>{label}</label>

      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        inputMode={inputMode}
      />

      <ErrorText message={error} />
    </div>
  );
}

export default InputField;