import { Input } from "@/components/ui/input";
import { BaseField } from "../base-field";
import { FormField } from "@/types/form";

export const InputField = ({ field }: { field: FormField }) => {
  return (
    <BaseField
      field={field}
      renderInput={({ onChange, value, ...props }: any) => (
        <Input
          type={field.type}
          placeholder={field.placeholder}
          onChange={onChange}
          value={value}
          {...props}
        />
      )}
    />
  );
};