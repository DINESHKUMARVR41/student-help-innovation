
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Sparkles, Wand2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { predictTransportDelays } from "@/ai/flows/predict-transport-delays";
import type { PredictTransportDelaysOutput } from "@/ai/flows/predict-transport-delays";

const formSchema = z.object({
  route: z.string().min(1, "Please select a route."),
});

const routes = [
  "Campus Shuttle",
  "KK Nagar to CIT",
  "Ashok Nagar to CIT",
  "Kancheepuram to CIT",
  "Tambaram to CIT",
  "Guindy to CIT",
  "Porur to CIT",
];

export function DelayPredictor() {
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<PredictTransportDelaysOutput | null>(
    null
  );
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      route: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    startTransition(async () => {
      setResult(null);
      try {
        const res = await predictTransportDelays({
          ...values,
          currentTime: new Date().toISOString(),
          historicalData: "Mock historical data including past delays, weather, and campus events at Chennai Institute of Technology.",
        });
        setResult(res);
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to predict delay. Please try again.",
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
          <FormField
            control={form.control}
            name="route"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Campus Route</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a transport route" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {routes.map((route) => (
                      <SelectItem key={route} value={route}>
                        {route}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isPending}>
            {isPending ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Wand2 className="mr-2 h-4 w-4" />
            )}
            Predict Delay
          </Button>
        </form>
      </Form>

      {(isPending || result) && (
        <Card className="mt-6 animate-in fade-in">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="text-primary" />
              Prediction Result
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isPending && <div className="space-y-2">
                <div className="h-4 w-3/4 animate-pulse rounded bg-muted"></div>
                <div className="h-4 w-full animate-pulse rounded bg-muted"></div>
              </div>
            }
            {result && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground">
                    Predicted Delay
                  </h3>
                  <p className="text-2xl font-bold">{result.predictedDelay}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground">
                    Recommendations
                  </h3>
                   <div className="prose prose-sm max-w-none text-foreground">
                    {result.recommendations.split('\n').map((line, index) => (
                      <p key={index}>{line}</p>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
