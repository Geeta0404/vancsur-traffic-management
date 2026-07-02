"use client";

import type { ReactNode } from "react";
import { Palette as PaletteIcon, Check, Sun, Moon } from "lucide-react";
import { usePalette } from "@/context/PaletteContext";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

/** Fixed bottom-left theme switcher: 5 light + 5 dark professionally-designed palettes. */
export function PaletteSwitcher() {
  const { palette, palettes, setPaletteId } = usePalette();
  const light = palettes.filter((p) => p.mode === "light");
  const dark = palettes.filter((p) => p.mode === "dark");

  return (
    <div className="fixed bottom-5 left-5 z-50">
      <Popover>
        <PopoverTrigger asChild>
          <button
            type="button"
            aria-label="Change color theme"
            className="flex h-14 w-14 items-center justify-center rounded-full border border-border bg-card text-card-foreground shadow-lg shadow-black/10 transition-transform hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:h-16 md:w-16"
          >
            <PaletteIcon className="h-6 w-6" />
          </button>
        </PopoverTrigger>
        <PopoverContent side="top" align="start" className="w-80">
          <p className="mb-3 text-sm font-semibold">Choose a theme</p>

          <PaletteGroup
            label="Light"
            icon={<Sun className="size-3.5" />}
            items={light}
            activeId={palette.id}
            onSelect={setPaletteId}
          />
          <PaletteGroup
            label="Dark"
            icon={<Moon className="size-3.5" />}
            items={dark}
            activeId={palette.id}
            onSelect={setPaletteId}
            className="mt-3"
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}

function PaletteGroup({
  label,
  icon,
  items,
  activeId,
  onSelect,
  className,
}: {
  label: string;
  icon: ReactNode;
  items: ReturnType<typeof usePalette>["palettes"];
  activeId: string;
  onSelect: (id: string) => void;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
        {icon}
        {label}
      </div>
      <div className="grid grid-cols-5 gap-2">
        {items.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => onSelect(p.id)}
            aria-label={p.name}
            aria-pressed={activeId === p.id}
            title={p.name}
            className={cn(
              "relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border-2 transition-transform hover:scale-110",
              activeId === p.id ? "border-ring" : "border-border"
            )}
            style={{
              background: `linear-gradient(135deg, ${p.swatch[0]} 33%, ${p.swatch[1]} 66%, ${p.swatch[2]} 100%)`,
            }}
          >
            {activeId === p.id && (
              <Check className="size-4 drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]" color="white" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
