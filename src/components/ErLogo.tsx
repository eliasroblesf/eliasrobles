import Image from "next/image";

export function ErLogo({ className = "h-14 w-14" }: { className?: string }) {
  return (
    <Image
      src="/images/brand/er-logo-metal-168.png"
      alt="ER Regenerative Architecture Logo"
      width={168}
      height={168}
      unoptimized
      priority
      className={className}
    />
  );
}
