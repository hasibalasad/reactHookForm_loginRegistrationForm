export default function InputNumber({ value, onChange, ...props }) {
  function handleChange(e) {
    const newValue = e.target.valueAsNumber || 0;
    onChange(newValue);
  }
  return (
    <input
      {...props}
      type="number"
      min={0}
      value={value || ""}
      onChange={handleChange}
      placeholder="Age"
    />
  );
}
