import Image from "next/image";

const assets = {
  header: {
    src: "/brand/forescore-logo-lockup.png",
    width: 601,
    height: 160,
    className: "h-9 w-auto sm:h-10",
  },
  footer: {
    src: "/brand/forescore-logo.png",
    width: 732,
    height: 578,
    className: "h-[5.5rem] w-auto sm:h-28",
  },
} as const;

export function SiteLogo({
  variant = "header",
  className = "",
  preload = false,
}: {
  variant?: keyof typeof assets;
  className?: string;
  preload?: boolean;
}) {
  const asset = assets[variant];
  return (
    <Image
      src={asset.src}
      alt="ForeScore"
      width={asset.width}
      height={asset.height}
      className={`${asset.className} ${className}`.trim()}
      preload={preload}
    />
  );
}
