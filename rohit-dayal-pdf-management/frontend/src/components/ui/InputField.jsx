export const InputField = ({
  label,
  id,
  type = "text",
  placeholder = "",
  value,
  onChange,
  icon,
  children,
  accept,
  required,
}) => (
  <div>
    {label && (
      <label
        htmlFor={id}
        className="text-xs font-medium text-gray-600 dark:text-gray-400"
      >
        {label}
      </label>
    )}
    <div className="relative mt-1">
      {icon && (
        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
          {icon}
        </span>
      )}
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={type === "file" ? undefined : value}
        onChange={onChange}
        accept={accept}
        required={required}
        className={`w-full py-2 ${
          icon ? "pl-10" : "pl-3"
        } pr-10 text-sm text-foreground-light dark:text-foreground-dark bg-background-light dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-primary-dark`}
      />
      {children}
    </div>
  </div>
);
