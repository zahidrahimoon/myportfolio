import { z } from "zod";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BaseForm } from "@/components/form/base-form";
import { FormSchema } from "@/types/form";

export default function ProfileForm() {
  // Mock async function to load countries
  const loadCountries = async () => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    return [
      { label: "United States", value: "us" },
      { label: "Canada", value: "ca" },
      { label: "United Kingdom", value: "uk" },
    ];
  };

  // Mock async function to load cities based on country
  const loadCities = async ({ country }: { country: string }) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    if (country === "us") {
      return [
        { label: "New York", value: "ny" },
        { label: "Los Angeles", value: "la" },
      ];
    } else if (country === "ca") {
      return [
        { label: "Toronto", value: "to" },
        { label: "Vancouver", value: "va" },
      ];
    } else if (country === "uk") {
      return [
        { label: "London", value: "ldn" },
        { label: "Manchester", value: "mcr" },
      ];
    }
    return [];
  };

const profileFormSchema: FormSchema = {
  fields: [
    {
      id: "personal-info",
      name: "personal-info",
      type: "section",
      label: "Personal Information",
      defaultOpen: true,
      collapsible: false,
      grid: {
        columns: { sm: 1, md: 2, lg: 2 },
        gap: 4
      },
      fields: [
        {
          id: "name",
          name: "name",
          type: "text",
          label: "Full Name",
          required: true,
          placeholder: "John Doe",
          validation: z.string().min(2, "Name must be at least 2 characters"),
          span: { sm: 1, md: 1 }
        },
        {
          id: "email",
          name: "email",
          type: "email",
          label: "Email",
          required: true,
          placeholder: "john@example.com",
          validation: z.string().email("Invalid email address"),
          span: { sm: 1, md: 1 }
        },
        {
          id: "password",
          name: "password",
          type: "password",
          label: "Password",
          required: true,
          placeholder: "••••••••",
          validation: z.string().min(8, "Password must be at least 8 characters"),
          span: { sm: 1, md: 1 }
        },
        {
          id: "phone",
          name: "phone",
          type: "text",
          label: "Phone Number",
          placeholder: "+1 (___) ___-____",
          span: { sm: 1, md: 1 }
        },
        {
          id: "bio",
          name: "bio",
          type: "richtext",
          label: "Biography",
          placeholder: "Tell us about yourself...",
          span: 2,
          // rows: 5
        },
        {
          id: "avatar",
          name: "avatar",
          type: "file",
          label: "Profile Picture",
          accept: "image/*",
          description: "Upload a clear photo of yourself",
          span: 2
        }
      ]
    },
    {
      id: "account-settings",
      name: "account-settings",
      type: "section",
      label: "Account Settings",
      grid: {
        columns: { sm: 1, md: 3, lg: 3 },
        gap: 6
      },
      fields: [
        {
          id: "theme",
          name: "theme",
          type: "color",
          label: "Theme Color",
          defaultValue: "#3b82f6",
          span: { sm: 1, md: 1 }
        },
        {
          id: "notifications",
          name: "notifications",
          type: "toggle",
          label: "Enable Notifications",
          defaultValue: true,
          span: { sm: 1, md: 1 }
        },
        {
          id: "font-size",
          name: "fontSize",
          type: "range",
          label: "Font Size",
          min: 12,
          max: 24,
          step: 1,
          defaultValue: 16,
          description: "Adjust the interface font size",
          span: { sm: 1, md: 1 }
        },
        {
          id: "language",
          name: "language",
          type: "select",
          label: "Language",
          options: [
            { label: "English", value: "en" },
            { label: "Spanish", value: "es" },
            { label: "French", value: "fr" }
          ],
          defaultValue: "en",
          span: { sm: 1, md: 1 }
        },
        {
          id: "timezone",
          name: "timezone",
          type: "combobox",
          label: "Timezone",
          placeholder: "Select your timezone",
          options: [
            { label: "GMT (London)", value: "gmt" },
            { label: "EST (New York)", value: "est" },
            { label: "PST (Los Angeles)", value: "pst" }
          ],
          span: { sm: 1, md: 2 }
        }
      ]
    },
    {
      id: "location",
      name: "location",
      type: "section",
      label: "Location Information",
      grid: {
        columns: { sm: 1, md: 2, lg: 3 },
        gap: 4
      },
      fields: [
        {
          id: "country",
          name: "country",
          type: "dynamicselect",
          label: "Country",
          required: true,
          placeholder: "Select country",
          loadOptions: loadCountries,
          span: { sm: 1, md: 1 }
        },
        {
          id: "city",
          name: "city",
          type: "dynamicselect",
          label: "City",
          placeholder: "Select city",
          dependsOn: ["country"],
          loadOptions: loadCities,
          condition: (values) => !!values.country,
          span: { sm: 1, md: 1 }
        },
        {
          id: "address",
          name: "address",
          type: "textarea",
          label: "Street Address",
          placeholder: "123 Main St",
          rows: 2,
          span: { sm: 1, md: 2, lg: 3 }
        },
        {
          id: "postal-code",
          name: "postalCode",
          type: "text",
          label: "Postal Code",
          placeholder: "10001",
          span: { sm: 1, md: 1 }
        },
        {
          id: "move-date",
          name: "moveDate",
          type: "date",
          label: "Move-in Date",
          span: { sm: 1, md: 1 }
        }
      ]
    },
    {
      id: "preferences",
      name: "preferences",
      type: "section",
      label: "Preferences",
      grid: {
        columns: { sm: 1, md: 2, lg: 2 },
        gap: 6
      },
      fields: [
        {
          id: "interests",
          name: "interests",
          type: "multiselect",
          label: "Interests",
          options: [
            { label: "Technology", value: "tech" },
            { label: "Sports", value: "sports" },
            { label: "Music", value: "music" },
            { label: "Travel", value: "travel" },
            { label: "Cooking", value: "cooking" },
            { label: "Reading", value: "reading" }
          ],
          span: { sm: 1, md: 1 }
        },
        {
          id: "skills",
          name: "skills",
          type: "tags",
          label: "Skills",
          placeholder: "Add skills and press enter",
          creatable: true,
          separator: ",",
          description: "Separate skills with commas",
          span: { sm: 1, md: 1 }
        },
        {
          id: "communication",
          name: "communication",
          type: "radio",
          label: "Preferred Communication",
          options: [
            { label: "Email", value: "email" },
            { label: "Phone", value: "phone" },
            { label: "SMS", value: "sms" },
            { label: "WhatsApp", value: "whatsapp" }
          ],
          defaultValue: "email",
          span: { sm: 1, md: 1 }
        },
        {
          id: "availability",
          name: "availability",
          type: "checkbox",
          label: "Available for",
          options: [
            { label: "Full-time", value: "fulltime" },
            { label: "Part-time", value: "parttime" },
            { label: "Freelance", value: "freelance" }
          ],
          span: { sm: 1, md: 1 }
        },
        {
          id: "working-hours",
          name: "workingHours",
          type: "time",
          label: "Preferred Start Time",
          defaultValue: "09:00",
          span: { sm: 1, md: 1 }
        },
        {
          id: "salary-expectation",
          name: "salaryExpectation",
          type: "range",
          label: "Salary Expectation (k$)",
          min: 30,
          max: 200,
          step: 5,
          defaultValue: 80,
          span: { sm: 1, md: 1 }
        }
      ]
    },
    {
      id: "additional-info",
      name: "additional-info",
      type: "section",
      label: "Additional Information",
      defaultOpen: false,
      fields: [
        {
          id: "resume",
          name: "resume",
          type: "file",
          label: "Upload Resume",
          accept: ".pdf,.doc,.docx",
          description: "PDF or Word documents only",
          span: { sm: 1, md: 2 }
        },
        {
          id: "portfolio",
          name: "portfolio",
          type: "text",
          label: "Portfolio URL",
          placeholder: "https://yourportfolio.com",
          validation: z.string().url("Invalid URL"),
          span: { sm: 1, md: 2 }
        },
        {
          id: "terms",
          name: "terms",
          type: "checkbox",
          label: "I agree to the terms and conditions",
          required: true,
          validation: z.literal(true, {
            errorMap: () => ({ message: "You must accept the terms" })
          }),
          span: { sm: 1, md: 2 }
        }
      ]
    }
  ],
  onSubmit: async (data) => {
    console.log("Form submitted:", data);
    await new Promise(resolve => setTimeout(resolve, 1000));
    alert("Profile saved successfully!");
  }
};

  return (
    <div className="max-w-3xl px-4 py-8 mx-auto">
      <h1 className="mb-2 text-3xl font-bold">User Profile</h1>
      <p className="mb-8 text-muted-foreground">
        Update your profile information and preferences
      </p>
      
      <BaseForm
        schema={profileFormSchema}
        submitText="Save Profile"
        renderSubmitButton={({ isLoading }) => (
          <div className="flex justify-end gap-4 mt-8">
            <Button
              type="button"
              variant="outline"
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                "Save Profile"
              )}
            </Button>
          </div>
        )}
      />
    </div>
  );
}