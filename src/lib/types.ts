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

export type SubmissionResult = {
  formData: FormSchema;
  apiResponse: {
    message: string;
    prediction: string;
  };
};
