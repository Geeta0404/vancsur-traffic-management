import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center", className)}>
      <span className="flex items-center rounded-lg bg-white px-3 py-2 shadow-sm">
        <Image
          src="/images/logo.png"
          alt="Vancsur Traffic Management"
          width={556}
          height={449}
          priority
          className="h-20 w-auto object-contain"
        />
      </span>
    </Link>
  );
}
