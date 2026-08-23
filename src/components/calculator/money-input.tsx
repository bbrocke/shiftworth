type MoneyInputProps = {
  id: string;
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  step?: number;
  onChange: (value: number) => void;
};

export function MoneyInput({
  id,
  label,
  value,
  prefix,
  suffix,
  step = 1,
  onChange,
}: MoneyInputProps) {
  return (
    <label className="block" htmlFor={id}>
      <span className="mb-2 block text-sm font-medium text-slate-700">
        {label}
      </span>
      <span className="flex items-center rounded-xl border border-slate-300 bg-white px-3 shadow-sm focus-within:border-emerald-500">
        {prefix ? (
          <span className="text-slate-500" aria-hidden="true">
            {prefix}
          </span>
        ) : null}
        <input
          id={id}
          className="min-w-0 flex-1 bg-transparent px-2 py-3 text-slate-950 outline-none"
          type="number"
          min="0"
          step={step}
          value={value}
          onChange={(event) => onChange(Math.max(0, Number(event.target.value)))}
        />
        {suffix ? (
          <span className="text-sm text-slate-500" aria-hidden="true">
            {suffix}
          </span>
        ) : null}
      </span>
    </label>
  );
}
