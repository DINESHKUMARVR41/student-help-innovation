import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Bus,
  FileWarning,
  GraduationCap,
  ShieldAlert,
} from "lucide-react";
import Link from "next/link";
import { RiskChart } from "./risk-chart";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShieldAlert className="text-accent" />
              Academic Risk
            </CardTitle>
            <CardDescription>
              Your predicted academic risk level.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-grow flex-col justify-center">
            <div className="text-5xl font-bold text-accent">Medium</div>
            <p className="text-xs text-muted-foreground mt-2">
              Based on recent performance and engagement.
            </p>
          </CardContent>
          <CardFooter>
            <Link href="/academics" className="w-full">
              <Button className="w-full" variant="secondary">
                View Details <ArrowRight className="ml-2" />
              </Button>
            </Link>
          </CardFooter>
        </Card>
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileWarning className="text-primary" />
              Active Grievances
            </CardTitle>
            <CardDescription>
              Issues you have reported on campus.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-grow flex-col justify-center">
            <div className="text-5xl font-bold">3</div>
            <p className="text-xs text-muted-foreground mt-2">
              1 pending, 2 in progress.
            </p>
          </CardContent>
          <CardFooter>
            <Link href="/grievances" className="w-full">
              <Button className="w-full" variant="secondary">
                Manage Grievances <ArrowRight className="ml-2" />
              </Button>
            </Link>
          </CardFooter>
        </Card>
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bus className="text-primary" />
              Transport Status
            </CardTitle>
            <CardDescription>Live updates on campus shuttles.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-grow flex-col justify-center">
            <div className="text-5xl font-bold text-primary">On Time</div>
            <p className="text-xs text-muted-foreground mt-2">
              All routes are operating normally.
            </p>
          </CardContent>
          <CardFooter>
            <Link href="/transport" className="w-full">
              <Button className="w-full" variant="secondary">
                Check Transport <ArrowRight className="ml-2" />
              </Button>
            </Link>
          </CardFooter>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Risk Trend Over Time</CardTitle>
            <CardDescription>
              Monthly academic risk score trend for the current semester.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <RiskChart />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Recent Recommendations</CardTitle>
            <CardDescription>
              Personalized tips to improve your academic performance.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              <li className="flex items-start gap-4">
                <GraduationCap className="mt-1 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <h4 className="font-semibold">Focus on Calculus II</h4>
                  <p className="text-sm text-muted-foreground">
                    Review lecture notes from Week 3 and attempt the practice
                    problems.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <GraduationCap className="mt-1 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <h4 className="font-semibold">Join a Study Group</h4>
                  <p className="text-sm text-muted-foreground">
                    Collaborating on 'Data Structures' can help clarify complex
                    topics.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <GraduationCap className="mt-1 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <h4 className="font-semibold">Consult with Professor Smith</h4>
                  <p className="text-sm text-muted-foreground">
                    Schedule a meeting to discuss your progress in 'Physics
                    101'.
                  </p>
                </div>
              </li>
            </ul>
          </CardContent>
          <CardFooter>
            <Link href="/academics" className="w-full">
              <Button variant="secondary" className="w-full">
                Get More Recommendations
              </Button>
            </Link>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
