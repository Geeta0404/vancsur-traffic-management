import { cn } from "@/lib/utils";

type SectionDividerProps = {
  flip?: boolean;
  className?: string;
  fill?: "background" | "card" | "secondary";
};

const fillVar: Record<NonNullable<SectionDividerProps["fill"]>, string> = {
  background: "var(--background)",
  card: "var(--card)",
  secondary: "var(--secondary)",
};

/** Organic wave divider used to smooth transitions between sections. */
export function SectionDivider({ flip = false, fill = "background", className }: SectionDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none relative h-12 w-full overflow-hidden md:h-20", flip && "rotate-180", className)}
    >
      <svg
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <path
          d="M0,40 C240,100 480,0 720,30 C960,60 1200,100 1440,40 L1440,100 L0,100 Z"
          fill={fillVar[fill]}
        />
      </svg>
    </div>
  );
}
