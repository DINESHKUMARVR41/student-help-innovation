
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { DirectionsForm } from "./directions-form";
import { Navigation } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GroundFloorMap, FirstFloorMap, SecondFloorMap } from "./floor-maps";

export default function NavigationPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Navigation className="h-8 w-8" />
        <h1 className="text-3xl font-headline font-bold">Campus Navigation</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Floor Plans</CardTitle>
            <CardDescription>
              View maps for different floors of the main academic block.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="ground" className="h-full flex flex-col">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="ground">Ground Floor</TabsTrigger>
                <TabsTrigger value="first">First Floor</TabsTrigger>
                <TabsTrigger value="second">Second Floor</TabsTrigger>
              </TabsList>
              <TabsContent value="ground" className="flex-grow relative mt-4">
                <GroundFloorMap />
              </TabsContent>
              <TabsContent value="first" className="flex-grow relative mt-4">
                <FirstFloorMap />
              </TabsContent>
              <TabsContent value="second" className="flex-grow relative mt-4">
                <SecondFloorMap />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Get Directions</CardTitle>
            <CardDescription>
              Select your start and end points to get AI-powered directions
              across the campus.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <DirectionsForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
