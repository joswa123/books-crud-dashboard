
interface DropdownProps<T extends string | number> {
  label?: string;
  value: T | "";
  onChange: (value: T | "") => void;
  options: { value: T; label: string }[];
  placeholder?: string;
  className?: string;
}

export function Dropdown<T extends string | number>({
  label,
  value,
  onChange,
  options,
  placeholder = "Select an option",
  className = "",
}: DropdownProps<T>) {
  return (
    <div className="flex flex-col w-full">
      {/* Label */}
      {label && (
        <label className="mb-1 text-sm font-medium text-gray-700">
          {label}
        </label>
      )}

      {/* Select */}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as T | "")}
        className={`w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm bg-white 
          text-gray-700 text-sm sm:text-base
          focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 
          hover:border-indigo-400 transition ${className}`}
      >
        <option value="">{placeholder}</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

