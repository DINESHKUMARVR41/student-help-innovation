import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GrievanceForm } from "./grievance-form";
import { GrievanceList } from "./grievance-list";

export default function GrievancesPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-headline font-bold">Grievances</h1>
      <Tabs defaultValue="list" className="space-y-4">
        <TabsList>
          <TabsTrigger value="list">My Grievances</TabsTrigger>
          <TabsTrigger value="new">Submit New Grievance</TabsTrigger>
        </TabsList>
        <TabsContent value="list">
          <Card>
            <CardHeader>
              <CardTitle>My Grievances</CardTitle>
              <CardDescription>
                Here is a list of grievances you have submitted.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <GrievanceList />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="new">
          <Card>
            <CardHeader>
              <CardTitle>Submit a New Grievance</CardTitle>
              <CardDescription>
                Report an issue related to maintenance, safety, or other campus
                facilities.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <GrievanceForm />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
