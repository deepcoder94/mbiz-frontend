'use client';

import { Popover, Transition } from '@headlessui/react';
import { Fragment, useEffect, useState } from 'react';
import { CalendarIcon } from '@heroicons/react/24/outline';

type Props = {
  label: string;
  value: string;
  onChange: (date: string) => void;
};

export default function DatePicker({ label, value, onChange }: Props) {
  const [internalDate, setInternalDate] = useState(value);

  // Sync internal state when `value` prop changes
  useEffect(() => {
    setInternalDate(value);
  }, [value]);

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInternalDate(e.target.value);
    onChange(e.target.value);
  };

  return (
    <div className="w-full">
      <label className="block mb-1 text-sm font-medium text-gray-700 dark:text-gray-300">
        {label}
      </label>
      <Popover className="relative">
        <Popover.Button className="flex items-center justify-between w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-800 text-sm text-left focus:outline-none focus:ring-2 focus:ring-indigo-500">
          <span>{internalDate || 'Select a date'}</span>
          <CalendarIcon className="w-5 h-5 ml-2 text-gray-500" />
        </Popover.Button>

        <Transition
          as={Fragment}
          enter="transition ease-out duration-100"
          enterFrom="opacity-0 scale-95"
          enterTo="opacity-100 scale-100"
          leave="transition ease-in duration-75"
          leaveFrom="opacity-100 scale-100"
          leaveTo="opacity-0 scale-95"
        >
          <Popover.Panel className="absolute z-10 mt-2 w-full rounded-md bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 p-4 shadow-lg">
            <input
              type="date"
              value={internalDate}
              onChange={handleDateChange}
              className="w-full border rounded px-2 py-1 text-sm dark:bg-gray-800 dark:text-white"
            />
          </Popover.Panel>
        </Transition>
      </Popover>
    </div>
  );
}
