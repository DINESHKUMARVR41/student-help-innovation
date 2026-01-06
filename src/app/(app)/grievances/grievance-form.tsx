"use client";

import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { summarizeGrievance } from "@/ai/flows/summarize-grievance";
import { Loader2 } from "lucide-react";

const formSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters."),
  grievanceText: z.string().min(20, "Please provide a detailed description of at least 20 characters."),
});

export function GrievanceForm() {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      grievanceText: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    startTransition(async () => {
      try {
        // In a real app, you would save the full grievance and summary to a database.
        const summaryResult = await summarizeGrievance({
          grievanceText: values.grievanceText,
        });

        console.log("Grievance Submitted:", values);
        console.log("AI Summary:", summaryResult.summary);

        toast({
          title: "Grievance Submitted",
          description: "Your grievance has been successfully submitted and categorized.",
        });
        form.reset();
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to submit grievance. Please try again.",
          variant: "destructive",
        });
        console.error(error);
      }
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Grievance Title</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Leaky faucet in Room 201" {...field} />
              </FormControl>
              <FormDescription>
                A short, descriptive title for your grievance.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="grievanceText"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Detailed Description</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Please provide all relevant details about the issue..."
                  className="min-h-[120px]"
                  {...field}
                />
              </FormControl>
               <FormDescription>
                The more detail you provide, the faster we can resolve it. Our AI will summarize this for administrators.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" disabled={isPending}>
          {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Submit Grievance
        </Button>
      </form>
    </Form>
  );
}
