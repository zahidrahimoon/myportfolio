import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { FormField } from "@/types/form";
import { useBaseForm } from "@/hooks/use-base-form";
import { InputField } from "./fields/input";
import { SelectField } from "./fields/select";
import { MultiSelectField } from "./fields/multi-select";
import { CheckboxField } from "./fields/checkbox";
import { FileField } from "./fields/file-upload";
import { DateField } from "./fields/date-input";
import { TagsInputField } from "./fields/tag-input";
import { DynamicSelectField } from "./fields/dynamic-select";
import { RichTextField } from "./fields/text-editor";
import { FormWrapper } from "./form-wrapper";
import { Loader2 } from "lucide-react";
import { TextareaField } from "./fields/textarea";
import { ToggleField } from "./fields/toggle";
import { ColorField } from "./fields/color-picker";
import { RadioGroupField } from "./fields/radio-group";
import { RangeField } from "./fields/range-field";

const FieldComponents = {
  // Basic fields
  text: InputField,
  email: InputField,
  password: InputField,
  number: InputField,
  textarea: TextareaField,
  
  // Selection fields
  select: SelectField,
  multiselect: MultiSelectField,
  radio: RadioGroupField,
  checkbox: CheckboxField,
  toggle: ToggleField,
  // combobox: ComboboxField,
  
  // Special inputs
  file: FileField,
  date: DateField,
  range: RangeField,
  color: ColorField,
  tags: TagsInputField,
  
  // Rich content
  richtext: RichTextField,
  
  // Dynamic fields
  dynamicselect: DynamicSelectField,
};

interface BaseFormProps {
  schema: {
    fields: FormField[];
    onSubmit: (data: any) => void;
  };
  submitText?: string;
  className?: string;
  submitButtonProps?: React.ComponentProps<typeof Button>;
  renderSubmitButton?: (props: { isLoading: boolean, isSubmitting: boolean }) => React.ReactNode;
  loading?: boolean;
  isEditMode?:boolean;
}

export const BaseForm: React.FC<BaseFormProps> = ({
  schema,
  submitText = "Submit",
  className = "",
  submitButtonProps = {},
  renderSubmitButton,
  loading = false,
}) => {
    const { 
    form, 
    fields, 
    onSubmit, 
    isSubmitting,
    isLoading 
  } = useBaseForm(schema);

  // Combined loading state
  const isFormLoading = loading || isLoading;

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className={`space-y-6 ${className}`}
      >
        {isFormLoading ? (
          <div className="flex items-center justify-center h-64">
            <Loader2 className="w-8 h-8 animate-spin" />
          </div>
        ) : (
          <>
            {fields.map((field) => {
              if (field.type === 'section') {
                return (
                  <FormWrapper key={field.id} field={field}>
                    {field.fields?.map((nestedField) => {
                      const FieldComponent = FieldComponents[nestedField.type] || FieldComponents.text;
                      return <FieldComponent key={nestedField.id} field={nestedField} />;
                    })}
                  </FormWrapper>
                );
              }

              const FieldComponent = FieldComponents[field.type] || FieldComponents.text;
              return <FieldComponent key={field.id} field={field} />;
            })}

            {renderSubmitButton ? (
              renderSubmitButton({ 
                isLoading: isFormLoading, 
                isSubmitting 
              })
            ) : (
              <Button
                type="submit"
                className="w-full"
                disabled={isFormLoading || isSubmitting}
                {...submitButtonProps}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  submitText
                )}
              </Button>
            )}
          </>
        )}
      </form>
    </Form>
  );
};