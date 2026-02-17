import React from "react";

type MaskedSSNInputProps = {
  value: string; 
  onChange: (value: string) => void;
};

const MaskedSSNInput: React.FC<MaskedSSNInputProps> = ({
  value,
  onChange,
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.target.value;

    // add
    if (input.length > value.length) {
      const newChar = input[input.length - 1];
      if (/\d/.test(newChar) && value.length < 10) {
        onChange(value + newChar);
      }
    } else {
      // delete
      onChange(value.slice(0, -1));
    }
  };

  const maskedValue =
    value.length <= 3
      ? "x".repeat(value.length)
      : "x".repeat(value.length - 3) + value.slice(-3);

  return (
    <input
      type="text"
      value={maskedValue}
      onChange={handleChange}
      placeholder="Enter 10-digit SSN"
      inputMode="numeric"
      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  );
};

export default MaskedSSNInput;
