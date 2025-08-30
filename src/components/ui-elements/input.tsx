import React from 'react';
import { cn } from '@/lib/utils'; // Assuming you're using `cn` utility for class merging

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && <label className="block mb-1 text-sm font-medium text-gray-700 dark:text-white">{label}</label>}
        <input
          ref={ref}
          className={cn(
            'w-full rounded-md border border-gray-300 px-4 py-2 text-sm text-gray-900 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary dark:border-dark-3 dark:bg-dark dark:text-white',
            className
          )}
          {...props}
        />
      </div>
    );
  }
);

Input.displayName = 'Input';
