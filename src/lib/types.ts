import { z } from "zod";

export const formSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  age: z.coerce.number().min(1, {
    message: "Age must be a positive number.",
  }),
  message: z.string().min(10, {
    message: "Message must be at least 10 characters.",
  }),
});

export type FormSchema = z.infer<typeof formSchema>;


// Types for the AI flow
export const SubmitFormInputSchema = formSchema;
export type SubmitFormInput = z.infer<typeof SubmitFormInputSchema>;

export const SubmitFormOutputSchema = z.object({
    message: z.string().describe("A confirmation message for the user."),
    prediction: z.string().describe("A prediction or analysis based on the user's message."),
});
export type SubmitFormOutput = z.infer<typeof SubmitFormOutputSchema>;


// Type for the combined result passed to the results component
export type SubmissionResult = {
  formData: FormSchema;
  apiResponse: SubmitFormOutput;
};
