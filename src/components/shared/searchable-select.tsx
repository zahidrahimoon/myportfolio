import { useState } from "react";
import {
  Command,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandItem,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Loader2, Search, X } from "lucide-react";
import {
  Controller,
  FieldValues,
  useController,
  UseControllerProps,
  Path,
} from "react-hook-form";
import { cn } from "@/lib/utils";

type Props<T extends FieldValues> = {
  placeholder: string;
  values: { [key: string]: any }[] | string[] | undefined;
  outputField?: string;
  displayField?: string | string[];
  className?: string;
  isString?: boolean;
  label: string;
  allowClear?: boolean;
  isLoading?: boolean;
  name?: Path<T>;
  control?: UseControllerProps<T>["control"];
  rules?: UseControllerProps<T>["rules"];
  value?: any;
  onChange?: (value: any) => void;
};

const SearchableSelect = <T extends FieldValues>({
  placeholder,
  name,
  control,
  isString = true,
  className,
  values = [],
  outputField = "id",
  displayField = "name",
  rules,
  allowClear = false,
  isLoading = false,
  value: externalValue,
  onChange: externalOnChange,
}: Props<T>) => {
  const [internalValue, setInternalValue] = useState<any>(externalValue);
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);

// Use controller only if name and control are provided
const controller = name && control
  ? useController({
      name: name as Path<T>,
      control,
      rules,
    })
  : null;

const value = externalValue !== undefined 
  ? externalValue 
  : controller 
    ? controller.field.value 
    : internalValue;

const onChange = (newValue: any) => {
  if (controller) {
    controller.field.onChange(newValue);
  } else if (externalOnChange) {
    externalOnChange(newValue);
  } else {
    setInternalValue(newValue);
  }
};

const invalid = controller ? controller.fieldState.invalid : false;
const error = controller ? controller.fieldState.error : undefined;

  const formattedValues = (values || []).map((v) =>
    typeof v === "object" ? v : { [outputField]: v, [displayField.toString()]: v }
  );

  const filteredValues = formattedValues?.filter((v: any) => {
    const displayText = Array.isArray(displayField)
      ? displayField.map((field) => v[field]).join(" ")
      : v[displayField];
    return displayText?.toString().toLowerCase().includes(search.toLowerCase());
  });

  const handleSelect = (selectedValue: any) => {
    const newValue = isString ? selectedValue?.toString() : Number(selectedValue);
    onChange(newValue);
    setOpen(false);
    setSearch("");
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange(undefined);
  };

  const selectedItem = formattedValues?.find(
    (v) => v[outputField]?.toString() === value?.toString()
  );

  const displayText = selectedItem
    ? Array.isArray(displayField)
      ? displayField.map((field) => selectedItem[field]).join(" ")
      : selectedItem[displayField]
    : placeholder;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger className={cn("w-full", className)} asChild>
        <div
          className={cn(
            "relative w-full border p-2 rounded-sm cursor-pointer flex items-center justify-between bg-white dark:bg-gray-800 min-h-[36px]",
            invalid && "border-red-500"
          )}
        >
          <span className="pr-8 text-gray-700 truncate dark:text-gray-300">
            {displayText}
          </span>
          <div className="absolute flex items-center gap-2 right-2">
            {allowClear && value && (
              <X
                size={16}
                className="text-gray-400 cursor-pointer hover:text-red-500"
                onClick={handleClear}
              />
            )}
            <Search size={16} className="text-gray-400" />
          </div>
        </div>
      </PopoverTrigger>
      <PopoverContent 
        className="w-[var(--radix-popover-trigger-width)] p-0 bg-white border rounded-lg shadow-md dark:bg-gray-900 dark:border-gray-700"
        align="start"
      >
        <Command className="w-full">
          <div className="flex items-center border-b dark:border-gray-700">
            <Search size={16} className="ml-2 text-gray-400" />
            <CommandInput
              placeholder="Search..."
              value={search}
              onValueChange={setSearch}
              className="p-2"
            />
          </div>
          <CommandList className="overflow-y-auto max-h-60">
            {isLoading && (
              <div className="flex items-center justify-center p-4 text-gray-500 dark:text-gray-400">
                <Loader2 className="animate-spin" />
              </div>
            )}

            {!isLoading && (
              <>
                <CommandEmpty className="p-2 text-gray-500 dark:text-gray-400">
                  No results found.
                </CommandEmpty>

                {filteredValues.map((e: any) => {
                  const displayText = Array.isArray(displayField)
                    ? displayField.map((field) => e[field]).join(" ")
                    : e[displayField];

                  return (
                    <CommandItem
                      key={e[outputField]}
                      value={e[outputField]?.toString()}
                      onSelect={() => handleSelect(e[outputField])}
                      className="p-2 rounded-md !cursor-pointer"
                    >
                      {displayText}
                    </CommandItem>
                  );
                })}
              </>
            )}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};

export default SearchableSelect;