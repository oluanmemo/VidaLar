import Image from "next/image";

import { cn } from "@/lib/utils";

type SiteBrandProps = {
  className?: string;
  priority?: boolean;
  variant?: "default" | "light";
};

export function SiteBrand({ className, priority = false, variant = "default" }: SiteBrandProps) {
  return (
    <span className={cn("block w-[10.25rem] sm:w-[11.5rem]", className)}>
      <Image
        src={variant === "light" ? "/logo_vidalar_clara.png" : "/logo_vidalar_transparente.png"}
        alt="VidaLar Saúde"
        width={1571}
        height={656}
        priority={priority}
        sizes="(min-width: 640px) 184px, 164px"
        className="h-auto w-full"
      />
    </span>
  );
}
