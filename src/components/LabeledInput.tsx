import { useState, ChangeEvent, FC, useEffect } from 'react';

interface LabeledInputProps {
  label: string;
  value: number;
  inputChangeHandler: (newValue: number) => void;
  type?: string;
  minValue?: number;
  id?: string;
}

const LabeledInput: FC<LabeledInputProps> = ({
  label,
  value = 0,
  inputChangeHandler,
  type = 'number',
  minValue = 0,
  id,
}) => {
  const [text, setText] = useState<string>(value?.toString());

  // Sync local state when the parent's value changes (e.g., via scrolling)
  useEffect(() => {
    setText(value.toString());
  }, [value]);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const inputValue = event.target.value;
    setText(inputValue);
  };

  const handleBlur = () => {
    // Convert text to number (removes leading zeros) or fallback to minValue
    const newValue =
      isNaN(Number(text)) || text.trim() === ''
        ? minValue
        : Math.max(Number(text), minValue);
    inputChangeHandler(newValue);
    setText(newValue.toString());
  };

  return (
    <div className="grid grid-cols-2 gap-2 mb-2 items-center">
      <label htmlFor={id} className="text-right font-semibold">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={text}
        onChange={handleChange}
        onBlur={handleBlur}
        className="border rounded px-2 py-1 w-full"
      />
    </div>
  );
};

export default LabeledInput;
