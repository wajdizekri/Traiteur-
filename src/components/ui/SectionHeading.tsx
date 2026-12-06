import { Reveal } from "./Reveal";

type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  light?: boolean;
  className?: string;
};

export function SectionHeading({ eyebrow, title, subtitle, align = "center", light = false, className = "" }: Props) {
  const center = align === "center";
  return (
    <Reveal className={`mb-12 max-w-2xl ${center ? "mx-auto text-center" : ""} ${className}`}>
      {eyebrow && (
        <p className={`eyebrow mb-4 ${center ? "justify-center" : ""}`}>
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-gold" />
          {eyebrow}
          {center && <span className="h-px w-8 bg-gradient-to-l from-transparent to-gold" />}
        </p>
      )}
      <h2 className={`text-4xl leading-[1.05] font-semibold sm:text-5xl ${light ? "text-ivory" : ""}`}>{title}</h2>
      {subtitle && (
        <p className={`mt-4 text-base leading-relaxed sm:text-lg ${light ? "text-ivory/75" : "text-muted"}`}>{subtitle}</p>
      )}
    </Reveal>
  );
}
