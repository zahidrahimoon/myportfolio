// src/hooks/use-base-form.ts
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z, ZodArray, ZodNumber, ZodString } from "zod";
import { FormField, FormSchema } from "@/types/form";
import { useEffect, useMemo } from "react";

export const useBaseForm = (schema: FormSchema) => {
  // Flatten fields to handle nested structures (sections/grids)
  const flattenFields = (fields: FormField[]): FormField[] => {
    return fields.flatMap((field) =>
      field.type === "section" && Array.isArray(field.fields)
        ? flattenFields(field.fields)
        : field
    );
  };

  const allFields = flattenFields(schema.fields);

  // Create Zod schema
  const zodSchema = allFields.reduce((acc, field) => {
    let fieldSchema = field.validation || z.any();
    
    if (field.required && field.type !== "checkbox") {
      if (
        fieldSchema instanceof ZodString ||
        fieldSchema instanceof ZodArray ||
        fieldSchema instanceof ZodNumber
      ) {
        fieldSchema = fieldSchema.min(1, `${field.label} is required`);
      }
    }
    
    if (field.type === "email") {
      fieldSchema = z.string().email("Invalid email address");
    }
    
    if (field.type === "number") {
      fieldSchema = z.coerce.number();
    }
    
    return { ...acc, [field.name]: fieldSchema };
  }, {} as Record<string, z.ZodTypeAny>);

  // Get default values from field definitions
  const getFieldDefaults = () => {
    return allFields.reduce((acc, field) => {
      return { 
        ...acc, 
        [field.name]: field.defaultValue ?? 
          (field.type === "checkbox" ? false : 
           field.type === "number" ? 0 : "")
      };
    }, {});
  };

const defaultValues = useMemo(() => ({
  ...getFieldDefaults(),
  ...schema.defaultValues
}), [schema]);


  const form = useForm({
    resolver: zodResolver(z.object(zodSchema)),
    defaultValues,
  });

    useEffect(() => {
    if (defaultValues) {
      form.reset(defaultValues);
    }
  }, [defaultValues]);

  const allValues = form.watch();

  return {
    form,
    fields: schema.fields,
    onSubmit: schema.onSubmit,
    values: allValues,
    isSubmitting: form.formState.isSubmitting,
    isLoading: form.formState.isLoading || form.formState.isValidating
  };
};