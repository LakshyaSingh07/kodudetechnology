import { useEffect, useState } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const stats = [
  { value: 15, suffix: "+", label: "Projects completed" },
  { value: 12, suffix: "+", label: "Happy clients" },
  { value: 2, suffix: "+", label: "Years of experience" },
  { value: 98, suffix: "%", label: "On-time delivery" },
];

const useCountUp = (end: number, start: boolean, duration = 1800) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startTime: number | undefined;
    let frame: number;

    const animate = (timestamp: number) => {
      startTime ??= timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor((1 - Math.pow(1 - progress, 4)) * end));
      if (progress < 1) frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [end, duration, start]);

  // Before the animation starts (and for crawlers), show the real number.
  return start ? count : end;
};

const Stat = ({ stat, start }: { stat: (typeof stats)[number]; start: boolean }) => {
  const count = useCountUp(stat.value, start);
  return (
    <div className="flex flex-col px-4 py-8 text-center lg:py-10">
      <dt className="order-last mt-2 text-sm font-medium text-muted-foreground">{stat.label}</dt>
      <dd className="font-display text-5xl font-extrabold tracking-tight lg:text-6xl">
        <span className="text-gradient">
          {count}
          {stat.suffix}
        </span>
      </dd>
    </div>
  );
};

const StatsSection = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.3 });

  return (
    <section ref={ref as React.RefObject<HTMLElement>} className="relative py-16 lg:py-20" aria-label="KoDude in numbers">
      <div className="container mx-auto px-4 lg:px-8">
        <dl className="card-modern grid grid-cols-2 gap-px overflow-hidden bg-white/[0.06] p-0 lg:grid-cols-4 [&>*]:bg-card">
          {stats.map((stat) => (
            <Stat key={stat.label} stat={stat} start={isVisible} />
          ))}
        </dl>
      </div>
    </section>
  );
};

export default StatsSection;
