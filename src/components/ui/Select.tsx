"use client";

import * as React from "react";
import {
  DropdownSelect,
  type DropdownOption,
} from "@/components/ui/DropdownSelect";

export interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  hasError?: boolean;
  options?: DropdownOption[];
  onValueChange?: (value: string) => void;
  minMenuWidth?: number;
  align?: "left" | "right";
}

function extractOptionText(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(extractOptionText).join("");
  }
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) {
    return extractOptionText(node.props.children);
  }
  return "";
}

function parseOptionChildren(children: React.ReactNode): DropdownOption[] {
  const result: DropdownOption[] = [];

  React.Children.forEach(children, (child) => {
    if (!React.isValidElement(child)) return;

    if (child.type === React.Fragment) {
      const fragmentProps = child.props as { children?: React.ReactNode };
      result.push(...parseOptionChildren(fragmentProps.children));
      return;
    }

    if (child.type === "option") {
      const optProps =
        child.props as React.OptionHTMLAttributes<HTMLOptionElement>;
      const label = extractOptionText(optProps.children).trim();
      const val =
        optProps.value !== undefined ? String(optProps.value) : label;
      result.push({
        value: val,
        label,
        disabled: Boolean(optProps.disabled),
      });
    }
  });

  return result;
}

export const Select = React.forwardRef<HTMLButtonElement, SelectProps>(
  (
    {
      className,
      hasError = false,
      children,
      value,
      defaultValue,
      onChange,
      onValueChange,
      options: explicitOptions,
      minMenuWidth,
      align = "left",
      id,
      name,
      disabled,
      "aria-label": ariaLabel,
    },
    ref
  ) => {
    const parsedOptions = React.useMemo(
      () => explicitOptions ?? parseOptionChildren(children),
      [children, explicitOptions]
    );

    const normalizedValue =
      value !== undefined
        ? String(value)
        : defaultValue !== undefined
        ? String(defaultValue)
        : parsedOptions[0]?.value ?? "";

    const handleValueChange = (nextValue: string) => {
      onValueChange?.(nextValue);
      if (onChange) {
        const syntheticEvent = {
          target: { value: nextValue, name: name ?? "", id: id ?? "" },
          currentTarget: { value: nextValue, name: name ?? "", id: id ?? "" },
        } as React.ChangeEvent<HTMLSelectElement>;
        onChange(syntheticEvent);
      }
    };

    return (
      <DropdownSelect
        ref={ref}
        id={id}
        name={name}
        value={normalizedValue}
        onValueChange={handleValueChange}
        options={parsedOptions}
        ariaLabel={ariaLabel}
        ariaInvalid={hasError}
        disabled={disabled}
        align={align}
        minMenuWidth={minMenuWidth}
        className={className}
      />
    );
  }
);

Select.displayName = "Select";
