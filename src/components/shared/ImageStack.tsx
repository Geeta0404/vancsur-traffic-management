import Image from "next/image";
import { cn } from "@/lib/utils";

type ImageStackProps = {
  mainSrc: string;
  mainAlt: string;
  secondarySrc?: string;
  secondaryAlt?: string;
  className?: string;
  priority?: boolean;
};

/** Modern layered-image treatment: a rounded hero image with a color accent block behind it and a smaller overlapping photo up front. */
export function ImageStack({
  mainSrc,
  mainAlt,
  secondarySrc,
  secondaryAlt,
  className,
  priority,
}: ImageStackProps) {
  return (
    <div className={cn("relative mx-auto w-full max-w-md", className)}>
      <div
        aria-hidden="true"
        className="absolute -top-5 -right-5 -z-10 h-[85%] w-[85%] rounded-2xl bg-primary"
      />
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-xl">
        <Image
          src={mainSrc}
          alt={mainAlt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 480px, 90vw"
          className="object-cover"
        />
      </div>
      {secondarySrc && (
        <div className="absolute -bottom-8 -left-8 hidden aspect-[4/3] w-2/5 overflow-hidden rounded-xl border-4 border-background shadow-xl sm:block">
          <Image
            src={secondarySrc}
            alt={secondaryAlt ?? ""}
            fill
            sizes="200px"
            className="object-cover"
          />
        </div>
      )}
    </div>
  );
}
