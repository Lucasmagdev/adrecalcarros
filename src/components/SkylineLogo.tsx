interface SkylineLogoProps {
  className?: string;
  showWordmark?: boolean;
}

export function SkylineLogo({ className = "", showWordmark = true }: SkylineLogoProps) {
  return (
    <div className={`flex items-center ${className}`}>
      <img
        src="/logorental.png"
        alt="AD Rental Car LLC"
        className={showWordmark ? "h-20 w-auto" : "h-14 w-auto"}
      />
    </div>
  );
}
