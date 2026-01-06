"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Sparkles } from "lucide-react";
import { generatePersonalizedGuidance } from "@/ai/flows/personalized-academic-guidance";
import type { PersonalizedGuidanceOutput } from "@/ai/flows/personalized-academic-guidance";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  studentName: z.string().min(2, "Name must be at least 2 characters."),
  weakSubjects: z.string().min(1, "Please list at least one subject."),
  currentGrade: z.string().min(1, "Please enter your current grade or GPA."),
  studyHabits: z.string().min(10, "Describe your study habits in at least 10 characters."),
});

export function GuidanceForm() {
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<PersonalizedGuidanceOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      studentName: "Jane Doe",
      weakSubjects: "Calculus II, Data Structures",
      currentGrade: "B-",
      studyHabits: "I tend to cram a few days before exams and get easily distracted by my phone.",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    startTransition(async () => {
      setResult(null);
      try {
        const res = await generatePersonalizedGuidance(values);
        setResult(res);
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to generate guidance. Please try again.",
          variant: "destructive",
        });
        console.error(error);
      }
    });
  }

  return (
    <div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <FormField
              control={form.control}
              name="studentName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Student Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Jane Doe" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="currentGrade"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Current Average Grade / GPA</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., B- or 2.7" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <FormField
            control={form.control}
            name="weakSubjects"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Weak Subjects</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., Calculus II, Physics" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="studyHabits"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Study Habits</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Describe how you currently study..."
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isPending}>
            {isPending ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="mr-2 h-4 w-4" />
            )}
            Generate Guidance
          </Button>
        </form>
      </Form>

      {(isPending || result) && (
        <Card className="mt-6 animate-in fade-in">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="text-primary" />
              Your Personalized Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isPending && <div className="space-y-2">
              <div className="h-4 w-3/4 animate-pulse rounded bg-muted"></div>
              <div className="h-4 w-full animate-pulse rounded bg-muted"></div>
              <div className="h-4 w-1/2 animate-pulse rounded bg-muted"></div>
            </div>}
            {result && (
              <div className="prose prose-sm max-w-none text-foreground">
                {result.recommendations.split('\n').map((line, index) => (
                  <p key={index}>{line}</p>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
