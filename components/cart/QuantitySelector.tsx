"use client";

interface QuantitySelectorProps {
  quantity: number;
  onChange: (quantity: number) => void;
}

const QuantitySelector = ({
  quantity,
  onChange,
}: QuantitySelectorProps) => {
  return (
    <div className="flex items-center border rounded-lg w-fit">

      <button
        onClick={() => onChange(Math.max(1, quantity - 1))}
        className="px-5 py-3 hover:bg-gray-100"
        aria-label="Decrease quantity"
      >
        -
      </button>

      <span className="px-5 font-semibold">
        {quantity}
      </span>

      <button
        onClick={() => onChange(quantity + 1)}
        className="px-5 py-3 hover:bg-gray-100"
        aria-label="Increase quantity"
      >
        +
      </button>

    </div>
  );
};

export default QuantitySelector;