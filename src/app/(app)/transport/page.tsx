
'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { DelayPredictor } from "./delay-predictor";
import { Bus, Clock } from "lucide-react";
import { LiveMap, type RouteName } from "./live-map";
import { cn } from '@/lib/utils';

const routeStatuses: { name: RouteName, status: 'On Time' | 'Delayed', delay?: string }[] = [
  { name: "Campus Shuttle", status: "On Time" },
  { name: "KK Nagar to CIT", status: "On Time" },
  { name: "Ashok Nagar to CIT", status: "Delayed", delay: "10 min delay" },
  { name: "Kancheepuram to CIT", status: "On Time" },
  { name: "Tambaram to CIT", status: "On Time" },
  { name: "Guindy to CIT", status: "On Time" },
  { name: "Porur to CIT", status: "Delayed", delay: "5 min delay" },
];

export default function TransportPage() {
  const [selectedRoute, setSelectedRoute] = useState<RouteName | null>(null);

  const handleRouteSelect = (routeName: RouteName) => {
    setSelectedRoute(prev => prev === routeName ? null : routeName);
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-headline font-bold">Campus Transport</h1>

      <Card>
        <CardHeader>
          <CardTitle>Live Route Map</CardTitle>
          <CardDescription>
            {selectedRoute ? `Showing route: ${selectedRoute}` : 'View live bus locations on campus routes. Click a route below to focus.'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <LiveMap selectedRoute={selectedRoute} />
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Transport Delay Prediction</CardTitle>
              <CardDescription>
                Our AI forecasts delays and peak demand using historical and real-time data to help you plan your travel.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <DelayPredictor />
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Live Status</CardTitle>
              <CardDescription>Click a route to view on map</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {routeStatuses.map(route => (
                <div 
                  key={route.name} 
                  className={cn(
                    "flex items-center p-2 rounded-md cursor-pointer transition-colors hover:bg-muted",
                    selectedRoute === route.name && "bg-muted"
                  )}
                  onClick={() => handleRouteSelect(route.name)}
                >
                  {route.status === 'Delayed' ? (
                     <Clock className="mr-4 h-6 w-6 text-accent flex-shrink-0" />
                  ) : (
                     <Bus className="mr-4 h-6 w-6 text-primary flex-shrink-0" />
                  )}
                  <div>
                    <p className="font-semibold">{route.name}</p>
                    <p className={cn(
                      "text-sm font-medium",
                      route.status === 'Delayed' ? 'text-accent' : 'text-primary'
                    )}>
                      {route.delay || route.status}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Peak Hour Forecast</CardTitle>
              <CardDescription>Predicted high-demand times based on historical data.</CardDescription>
            </CardHeader>
            <CardContent>
               <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex justify-between"><span>Morning Peak:</span> <span className="font-medium text-foreground">8:30 AM - 9:15 AM</span></li>
                  <li className="flex justify-between"><span>Afternoon Peak:</span> <span className="font-medium text-foreground">12:45 PM - 1:30 PM</span></li>
                  <li className="flex justify-between"><span>Evening Peak:</span> <span className="font-medium text-foreground">4:50 PM - 5:45 PM</span></li>
               </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
