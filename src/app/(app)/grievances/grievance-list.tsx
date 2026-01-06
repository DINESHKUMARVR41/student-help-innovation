"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

type Grievance = {
  id: string;
  summary: string;
  status: "Pending" | "In Progress" | "Resolved" | "Escalated";
  date: string;
};

const mockGrievances: Grievance[] = [
  {
    id: "GRV-001",
    summary: "Broken window in library study area",
    status: "In Progress",
    date: "2024-07-20",
  },
  {
    id: "GRV-002",
    summary: "Unreliable Wi-Fi in the engineering block",
    status: "Escalated",
    date: "2024-07-18",
  },
  {
    id: "GRV-003",
    summary: "Water cooler on 3rd floor is not working",
    status: "Pending",
    date: "2024-07-21",
  },
  {
    id: "GRV-004",
    summary: "Request for more vegan options in the cafeteria",
    status: "Resolved",
    date: "2024-06-15",
  },
];

const statusVariant: { [key in Grievance["status"]]: "default" | "secondary" | "destructive" | "outline" } = {
  Pending: "default",
  "In Progress": "outline",
  Resolved: "secondary",
  Escalated: "destructive",
};


export function GrievanceList() {
  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">ID</TableHead>
            <TableHead>Summary</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Date</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {mockGrievances.map((grievance) => (
            <TableRow key={grievance.id}>
              <TableCell className="font-medium">{grievance.id}</TableCell>
              <TableCell>{grievance.summary}</TableCell>
              <TableCell>
                <Badge variant={statusVariant[grievance.status]}>{grievance.status}</Badge>
              </TableCell>
              <TableCell className="text-right">{grievance.date}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
