
type InputProps = {
  label: string
  id: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  error?: string
}

function Input({
  label,
  id,
  value,
  onChange,
  placeholder,
  error,
}: InputProps) {
  return (
    <div className="w-full space-y-1">
      {/* Label identifies the input for the user. */}
      <label
        htmlFor={id}
        className="block text-sm font-medium text-gray-700"
      >
        {label}
      </label>

      <input
        id={id}
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500
        focus-visible:ring-offset-2"
      />

      {/* Display an associated error only when one exists. */}
      {error && (
        <p id={`${id}-error`} className="text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  )
}

export default Input
