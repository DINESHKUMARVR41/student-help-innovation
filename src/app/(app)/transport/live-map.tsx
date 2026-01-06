
'use client';

import { useEffect, useState } from 'react';
import { Bus, Clock, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';

// Define routes as a series of points for the buses to follow
const routesData = {
  'Campus Shuttle': {
    path: [
      { x: '10%', y: '50%' }, { x: '30%', y: '30%' },
      { x: '50%', y: '50%' }, { x: '70%', y: '70%' }, { x: '90%', y: '50%' }
    ],
    landmarks: [
      { name: 'Hostel', x: '10%', y: '50%' },
      { name: 'Library', x: '30%', y: '30%' },
      { name: 'Acad Block', x: '50%', y: '50%' },
      { name: 'Sports Cmplx', x: '70%', y: '70%' },
      { name: 'Main Gate', x: '90%', y: '50%' },
    ]
  },
  'KK Nagar to CIT': {
    path: [
      { x: '10%', y: '15%' }, { x: '20%', y: '30%' }, { x: '30%', y: '20%' }, { x: '40%', y: '40%' },
      { x: '50%', y: '60%' }, { x: '65%', y: '50%' }, { x: '75%', y: '70%' }, { x: '90%', y: '60%' }
    ],
    landmarks: [
       { name: 'KK Nagar', x: '10%', y: '15%' },
       { name: 'Ashok Pillar', x: '30%', y: '20%' },
       { name: 'Guindy', x: '40%', y: '40%' },
       { name: 'Tambaram', x: '50%', y: '60%' },
       { name: 'Kundrathur', x: '75%', y: '70%' },
       { name: 'CIT Campus', x: '90%', y: '60%' }
    ]
  },
  'Ashok Nagar to CIT': {
    path: [
      { x: '95%', y: '80%' }, { x: '75%', y: '85%' }, { x: '55%', y: '90%' },
      { x: '35%', y: '80%' }, { x: '15%', y: '85%' }
    ],
    landmarks: [
       { name: 'Ashok Nagar', x: '95%', y: '80%' },
       { name: 'Guindy', x: '55%', y: '90%' },
       { name: 'CIT Campus', x: '15%', y: '85%' }
    ]
  },
   'Kancheepuram to CIT': {
    path: [
      { x: '10%', y: '5%' }, { x: '30%', y: '10%' }, { x: '50%', y: '15%' }, { x: '70%', y: '10%' },
      { x: '90%', y: '20%' }
    ],
    landmarks: [
      { name: 'Kancheepuram', x: '10%', y: '5%' },
      { name: 'Walajabad', x: '30%', y: '10%' },
      { name: 'Sriperumbudur', x: '50%', y: '15%' },
      { name: 'Kundrathur', x: '70%', y: '10%' },
      { name: 'CIT Campus', x: '90%', y: '20%' }
    ]
  },
  'Tambaram to CIT': {
    path: [
      { x: '80%', y: '95%' }, { x: '60%', y: '90%' }, { x: '40%', y: '95%' },
      { x: '20%', y: '90%' }
    ],
     landmarks: [
      { name: 'Tambaram', x: '80%', y: '95%' },
       { name: 'MEPZ', x: '60%', y: '90%' },
      { name: 'CIT Campus', x: '20%', y: '90%' }
    ]
  },
   'Guindy to CIT': {
    path: [
      { x: '10%', y: '40%' }, { x: '25%', y: '55%' }, { x: '45%', y: '45%' }, { x: '60%', y: '60%' },
      { x: '75%', y: '50%' }, { x: '90%', y: '65%' }
    ],
     landmarks: [
      { name: 'Guindy', x: '10%', y: '40%' },
      { name: 'Pallavaram', x: '25%', y: '55%' },
      { name: 'Tambaram', x: '45%', y: '45%' },
      { name: 'Kundrathur', x: '75%', y: '50%' },
      { name: 'CIT Campus', x: '90%', y: '65%' }
    ]
  },
  'Porur to CIT': {
    path: [
      { x: '10%', y: '75%' }, { x: '30%', y: '65%' }, { x: '50%', y: '78%' },
      { x: '70%', y: '68%' }, { x: '90%', y: '80%' }
    ],
     landmarks: [
      { name: 'Porur', x: '10%', y: '75%' },
      { name: 'Iyyapanthangal', x: '50%', y: '78%' },
      { name: 'CIT Campus', x: '90%', y: '80%' }
    ]
  },
};

export type RouteName = keyof typeof routesData;

const initialBuses: { id: string; route: RouteName; status: 'On Time' | 'Delayed'; routeIndex: number }[] = [
  { id: 'BUS-01', route: 'Campus Shuttle', status: 'On Time', routeIndex: 0 },
  { id: 'BUS-02', route: 'KK Nagar to CIT', status: 'On Time', routeIndex: 0 },
  { id: 'BUS-03', route: 'Ashok Nagar to CIT', status: 'Delayed', routeIndex: 0 },
  { id: 'BUS-04', route: 'Kancheepuram to CIT', status: 'On Time', routeIndex: 0 },
  { id: 'BUS-05', route: 'Tambaram to CIT', status: 'On Time', routeIndex: 0 },
  { id: 'BUS-06', route: 'Guindy to CIT', status: 'On Time', routeIndex: 0 },
  { id: 'BUS-07', route: 'Porur to CIT', status: 'Delayed', routeIndex: 0 },
];

type Bus = typeof initialBuses[0];

type LiveMapProps = {
  selectedRoute: RouteName | null;
}

export function LiveMap({ selectedRoute }: LiveMapProps) {
  const [buses, setBuses] = useState<Bus[]>(initialBuses);

  useEffect(() => {
    const interval = setInterval(() => {
      setBuses((currentBuses) =>
        currentBuses.map((bus) => {
          const route = routesData[bus.route as RouteName];
          if (!route) return bus;
          const nextIndex = (bus.routeIndex + 1) % route.path.length;
          return { ...bus, routeIndex: nextIndex };
        })
      );
    }, 3000); // Update every 3 seconds

    return () => clearInterval(interval);
  }, []);

  const routeData = selectedRoute ? routesData[selectedRoute] : null;
  const landmarks = routeData ? routeData.landmarks : [];
  const activeBus = selectedRoute ? buses.find(bus => bus.route === selectedRoute) : null;

  return (
    <div className="relative aspect-video w-full rounded-lg overflow-hidden border bg-muted/30 p-4 flex items-center justify-center">
      <div className="relative w-full h-full">
        {!selectedRoute && (
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="text-muted-foreground">Select a route to view its path</p>
          </div>
        )}
        
        {routeData && (
           <svg className="absolute top-0 left-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path
              d={`M ${routeData.path.map(p => `${p.x.replace('%','')},${p.y.replace('%','')}`).join(' L ')}`}
              fill="none"
              stroke={'hsl(var(--primary))'}
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        )}

        {landmarks.map(loc => (
          <div key={loc.name} className="absolute flex flex-col items-center" style={{ left: loc.x, top: loc.y, transform: 'translate(-50%, -50%)', zIndex: 2 }}>
            <MapPin className="text-foreground" size={16} />
            <span className="text-xs text-foreground font-medium bg-background/80 px-1 rounded-sm">{loc.name}</span>
          </div>
        ))}

        {activeBus && routeData && (() => {
          const position = routeData.path[activeBus.routeIndex];
          return (
            <div
              key={activeBus.id}
              className="absolute flex flex-col items-center transition-all duration-1000 ease-linear"
              style={{ top: position.y, left: position.x, transform: 'translate(-50%, -50%)', zIndex: 10 }}
            >
              <div
                className={cn(
                  'flex items-center gap-1 rounded-full p-1.5 text-white shadow-lg',
                  activeBus.status === 'Delayed' ? 'bg-accent animate-pulse' : 'bg-primary'
                )}
              >
                {activeBus.status === 'Delayed' ? <Clock size={16} /> : <Bus size={16} />}
              </div>
              <div className="mt-1 rounded-md bg-card/80 px-2 py-0.5 text-xs font-semibold text-card-foreground shadow-sm backdrop-blur-sm">
                {activeBus.id}
              </div>
            </div>
          );
        })()}
      </div>
    </div>
  );
}
