
"use client";

import { useRef, useState, useTransition } from "react";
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
import { Loader2, Sparkles, Navigation, Volume2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { getDirections } from "@/ai/flows/get-directions";
import type { GetDirectionsOutput } from "@/ai/flows/get-directions";
import { textToSpeech } from "@/ai/flows/text-to-speech";

const formSchema = z.object({
  from: z.string().min(1, "Please select a starting location."),
  to: z.string().min(1, "Please enter a destination."),
});

const locations = [
  // General
  "Main Entrance",
  "Stairs / Lift",
  // Ground Floor
  "Admin Office",
  "Classroom G01",
  "Classroom G02",
  "Central Library",
  "Physics Lab",
  "Chemistry Lab",
  "Workshop",
  // First Floor
  "CSE Department",
  "Classroom F01",
  "Classroom F02",
  "Classroom F03",
  "Classroom F04",
  "Computer Lab 1",
  "Computer Lab 2",
  "Computer Lab 3",
  "HOD Office (CSE)",
  "Faculty Room (CSE)",
  // Second Floor
  "ECE Department",
  "Mini Auditorium",
  "Classroom S01",
  "Classroom S02",
  "Classroom S03",
  "Classroom S04",
  "Electronics Lab",
  "VLSI Lab",
  "DSP Lab",
  "HOD Office (ECE)",
  "Faculty Room (ECE)",
];


export function DirectionsForm() {
  const [isGettingDirections, startDirectionsTransition] = useTransition();
  const [isGettingAudio, startAudioTransition] = useTransition();
  const [result, setResult] = useState<GetDirectionsOutput | null>(null);
  const [audioDataUri, setAudioDataUri] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      from: "",
      to: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    startDirectionsTransition(async () => {
      setResult(null);
      setAudioDataUri(null);
      try {
        const res = await getDirections(values);
        setResult(res);
        startAudioTransition(async () => {
          try {
            const audioRes = await textToSpeech({ text: res.directions });
            setAudioDataUri(audioRes.audio);
          } catch (audioError) {
             console.error("Failed to generate audio.", audioError);
          }
        });

      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to get directions. Please try again.",
          variant: "destructive",
        });
        console.error(error);
      }
    });
  }

  const playAudio = () => {
    if (audioRef.current) {
      audioRef.current.play();
    }
  };
  
  const isPending = isGettingDirections || isGettingAudio;

  return (
    <div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <FormField
              control={form.control}
              name="from"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>From</FormLabel>
                   <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a starting point" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {locations.map((loc) => (
                        <SelectItem key={`from-${loc}`} value={loc}>
                          {loc}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="to"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>To</FormLabel>
                   <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a destination" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {locations.map((loc) => (
                        <SelectItem key={`to-${loc}`} value={loc}>
                          {loc}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <Button type="submit" disabled={isGettingDirections}>
            {isGettingDirections ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Navigation className="mr-2 h-4 w-4" />
            )}
            Get Directions
          </Button>
        </form>
      </Form>

      {(isGettingDirections || result) && (
        <Card className="mt-6 animate-in fade-in">
          <CardHeader>
            <CardTitle className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Sparkles className="text-primary" />
                Your Directions
              </div>
              {audioDataUri && (
                <>
                  <Button variant="ghost" size="icon" onClick={playAudio} disabled={isGettingAudio}>
                    {isGettingAudio ? <Loader2 className="h-5 w-5 animate-spin" /> : <Volume2 className="h-5 w-5" />}
                  </Button>
                  <audio ref={audioRef} src={audioDataUri} className="hidden" />
                </>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isGettingDirections && !result && <div className="space-y-2">
              <div className="h-4 w-3/4 animate-pulse rounded bg-muted"></div>
              <div className="h-4 w-full animate-pulse rounded bg-muted"></div>
              <div className="h-4 w-1/2 animate-pulse rounded bg-muted"></div>
            </div>}
            {result && (
              <div className="prose prose-sm max-w-none text-foreground">
                {result.directions.split('\n').filter(line => line.trim() !== '').map((line, index) => (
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
