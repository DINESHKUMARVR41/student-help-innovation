import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { GuidanceForm } from "./guidance-form";
import { ShieldAlert } from "lucide-react";

export default function AcademicsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-headline font-bold">Academics</h1>
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShieldAlert className="text-accent" />
              Your Academic Risk
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-7xl font-bold text-accent">Medium</div>
            <p className="mt-2 text-muted-foreground">
              Our analysis indicates a moderate risk of falling behind in some
              subjects. Proactive measures are recommended.
            </p>
          </CardContent>
        </Card>
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Personalized Academic Guidance</CardTitle>
            <CardDescription>
              Fill out the form below to get AI-powered recommendations to
              improve your grades and study habits.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <GuidanceForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
