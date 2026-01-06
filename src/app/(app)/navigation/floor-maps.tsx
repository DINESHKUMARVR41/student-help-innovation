
"use client";

import { cn } from "@/lib/utils";

function Room({
  label,
  className,
  gridArea,
  variant = "default",
}: {
  label: string;
  className?: string;
  gridArea: string;
  variant?: "default" | "lab" | "office" | "utility" | "hall";
}) {
  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-md border p-2 text-center text-xs font-semibold",
        {
          "bg-secondary/50 text-secondary-foreground": variant === "default",
          "bg-blue-100 dark:bg-blue-900/50 border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-200":
            variant === "lab",
          "bg-green-100 dark:bg-green-900/50 border-green-200 dark:border-green-800 text-green-800 dark:text-green-200":
            variant === "office",
          "bg-yellow-100 dark:bg-yellow-900/50 border-yellow-200 dark:border-yellow-800 text-yellow-800 dark:text-yellow-200":
            variant === "utility",
          "bg-muted/30 border-dashed": variant === "hall",
        },
        className
      )}
      style={{ gridArea }}
    >
      {label}
    </div>
  );
}

export function GroundFloorMap() {
  return (
    <div className="h-[450px] w-full rounded-lg border bg-muted/20 p-4">
      <div
        className="grid h-full w-full gap-2"
        style={{
          gridTemplateAreas: `
            "entrance entrance entrance entrance"
            "hall1    hall1    hall1    hall1"
            "office1  room101  room102  library"
            "office1  hall2    hall2    library"
            "lab101   lab102   lab103   stairs"
          `,
          gridTemplateRows: "1fr 0.5fr 2fr 0.5fr 2fr",
          gridTemplateColumns: "1fr 1fr 1fr 1.5fr",
        }}
      >
        <Room
          label="Main Entrance"
          gridArea="entrance"
          variant="utility"
          className="bg-primary/20 text-primary-foreground"
        />
        <Room label="Main Hallway" gridArea="hall1" variant="hall" />
        <Room
          label="Admin Office"
          gridArea="office1"
          variant="office"
        />
        <Room label="Classroom G01" gridArea="room101" />
        <Room label="Classroom G02" gridArea="room102" />
        <Room label="Central Library" gridArea="library" variant="lab" />
        <Room label="Connecting Hall" gridArea="hall2" variant="hall" />
        <Room label="Physics Lab" gridArea="lab101" variant="lab" />
        <Room label="Chemistry Lab" gridArea="lab102" variant="lab" />
        <Room label="Workshop" gridArea="lab103" variant="lab" />
        <Room label="Stairs / Lift" gridArea="stairs" variant="utility" />
      </div>
    </div>
  );
}

export function FirstFloorMap() {
  return (
    <div className="h-[450px] w-full rounded-lg border bg-muted/20 p-4">
      <div
        className="grid h-full w-full gap-2"
        style={{
          gridTemplateAreas: `
            "dept-cse dept-cse hall1    hall1"
            "room201  room202  hall1    hall1"
            "room203  room204  hall2    lab201"
            "lab202   lab203   hall2    lab201"
            "office2  office3  stairs   stairs"
          `,
          gridTemplateRows: "1fr 1.5fr 1.5fr 1.5fr 1fr",
          gridTemplateColumns: "1fr 1fr 0.5fr 1.5fr",
        }}
      >
        <Room
          label="CSE Department"
          gridArea="dept-cse"
          variant="office"
        />
        <Room label="Classroom F01" gridArea="room201" />
        <Room label="Classroom F02" gridArea="room202" />
        <Room label="Main Hallway" gridArea="hall1" variant="hall" />
        <Room label="Classroom F03" gridArea="room203" />
        <Room label="Classroom F04" gridArea="room204" />
        <Room label="Side Hall" gridArea="hall2" variant="hall" />
        <Room label="Computer Lab 1" gridArea="lab201" variant="lab" />
        <Room label="Computer Lab 2" gridArea="lab202" variant="lab" />
        <Room label="Computer Lab 3" gridArea="lab203" variant="lab" />
        <Room label="HOD Office (CSE)" gridArea="office2" variant="office" />
        <Room label="Faculty Room (CSE)" gridArea="office3" variant="office" />
        <Room label="Stairs / Lift" gridArea="stairs" variant="utility" />
      </div>
    </div>
  );
}

export function SecondFloorMap() {
  return (
    <div className="h-[450px] w-full rounded-lg border bg-muted/20 p-4">
      <div
        className="grid h-full w-full gap-2"
        style={{
          gridTemplateAreas: `
            "dept-ece dept-ece hall1    auditorium"
            "room301  room302  hall1    auditorium"
            "room303  room304  hall2    lab301"
            "lab302   lab303   hall2    lab301"
            "office4  office5  stairs   stairs"
          `,
          gridTemplateRows: "1fr 1.5fr 1.5fr 1.5fr 1fr",
          gridTemplateColumns: "1fr 1fr 0.5fr 1.5fr",
        }}
      >
        <Room
          label="ECE Department"
          gridArea="dept-ece"
          variant="office"
        />
        <Room label="Mini Auditorium" gridArea="auditorium" variant="lab" />
        <Room label="Classroom S01" gridArea="room301" />
        <Room label="Classroom S02" gridArea="room302" />
        <Room label="Main Hallway" gridArea="hall1" variant="hall" />
        <Room label="Classroom S03" gridArea="room303" />
        <Room label="Classroom S04" gridArea="room304" />
        <Room label="Side Hall" gridArea="hall2" variant="hall" />
        <Room label="Electronics Lab" gridArea="lab301" variant="lab" />
        <Room label="VLSI Lab" gridArea="lab302" variant="lab" />
        <Room label="DSP Lab" gridArea="lab303" variant="lab" />
        <Room label="HOD Office (ECE)" gridArea="office4" variant="office" />
        <Room label="Faculty Room (ECE)" gridArea="office5" variant="office" />
        <Room label="Stairs / Lift" gridArea="stairs" variant="utility" />
      </div>
    </div>
  );
}
