import { useState } from 'react';

interface DropdownOption<T extends string> {
  value: T;
  label: string;
}

interface DropdownProps<T extends string> {
  value: T | null;
  options: DropdownOption<T>[];
  onChange: (value: T) => void;
  name?: string | null;
  placeholder?: string;
  /** 메뉴를 버튼의 어느 쪽 끝에 맞출지. 화면 오른쪽 끝에 붙은 드롭다운은 right로 */
  align?: 'left' | 'right';
}

export const Dropdown = <T extends string>({
  value,
  options,
  onChange,
  name,
  placeholder = '선택',
  align = 'left',
}: DropdownProps<T>) => {
  const [open, setOpen] = useState(false);

  const selectedLabel = options.find((option) => option.value === value)?.label;

  return (
    <div className="relative inline-block whitespace-nowrap">
      <button className="cursor-pointer" onClick={() => setOpen((o) => !o)}>
        <span>{selectedLabel ?? placeholder}</span>
        <span>▾</span>
      </button>
      {open && (
        <ul
          className={`absolute top-full ${align === 'right' ? 'right-0' : 'left-0'} mt-1 z-10 bg-white border border-gray-200 rounded-md shadow-sm`}
        >
          {options.map((option) => (
            <li
              className="px-4 py-2 cursor-pointer hover:bg-gray-50"
              key={option.value}
              onClick={() => {
                onChange(option.value);
                setOpen(false);
              }}
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}
      {name && <input type="hidden" name={name} value={value ?? ''} />}
    </div>
  );
};
