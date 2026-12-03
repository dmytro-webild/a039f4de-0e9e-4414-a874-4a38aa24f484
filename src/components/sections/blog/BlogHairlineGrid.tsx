import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import ImageScrollParallax from "@/components/animation/ImageScrollParallax";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Post = { title: string; date?: string; imageSrc: string; imageAlt?: string; href?: string };

type BlogHairlineGridProps = {
  title?: string;
  items?: Post[];
  ariaLabel?: string;
  className?: string;
};

const defaults: Post[] = [
  { title: "Cutting site emissions with on-site solar", date: "05.06.2026", imageSrc: "https://images.pexels.com/photos/4254166/pexels-photo-4254166.jpeg?auto=compress&cs=tinysrgb&w=1200" },
  { title: "Our latest partnerships in offshore wind", date: "21.05.2026", imageSrc: "https://images.pexels.com/photos/1108814/pexels-photo-1108814.jpeg?auto=compress&cs=tinysrgb&w=1200" },
];

const BlogHairlineGrid = ({ title = "Recent news", items = defaults, ariaLabel, className }: BlogHairlineGridProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const strips = [0, 1, 2, 3];

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <MaskedLineReveal tag="h2" text={title} className="text-balance text-[length:var(--text-h2)] leading-[1.1]" />
        <motion.div
          initial={reduce ? false : "hidden"}
          whileInView="shown"
          viewport={{ once: true, amount: 0.05 }}
          className="relative mt-[clamp(1.5rem,3vw,3rem)] grid grid-cols-1 lg:grid-cols-2"
        >
          <motion.div
            aria-hidden="true"
            variants={{ hidden: { scaleX: 0 }, shown: { scaleX: 1, transition: { duration: kit.slow, ease: kit.easeInOut } } }}
            className="absolute inset-x-0 top-0 h-px origin-left bg-border"
          />
          <motion.div
            aria-hidden="true"
            variants={{ hidden: { scaleY: 0 }, shown: { scaleY: 1, transition: { duration: kit.slow, ease: kit.easeInOut } } }}
            className="absolute inset-y-0 left-0 w-px origin-top bg-border"
          />
          {items.map((item, index) => (
            <motion.article
              key={index}
              initial={reduce ? false : "hidden"}
              whileInView="shown"
              viewport={{ once: true, amount: 0.2 }}
              className="relative p-[clamp(1rem,4.5vw,4rem)] lg:p-[clamp(2rem,4.5vw,4rem)]"
            >
              <motion.div
                aria-hidden="true"
                variants={{ hidden: { scaleX: 0 }, shown: { scaleX: 1, transition: { duration: kit.slow, ease: kit.easeInOut } } }}
                className="absolute inset-x-0 bottom-0 h-px origin-left bg-border"
              />
              <motion.div
                aria-hidden="true"
                variants={{ hidden: { scaleY: 0 }, shown: { scaleY: 1, transition: { duration: kit.slow, ease: kit.easeInOut } } }}
                className="absolute inset-y-0 right-0 w-px origin-top bg-border"
              />
              <a href={item.href ?? "#"} className="relative block aspect-[576/394] overflow-hidden rounded-[var(--radius-image)]">
                <motion.div
                  variants={{ hidden: { scale: 1.08 }, shown: { scale: 1, transition: { duration: kit.slow, ease: kit.ease } } }}
                  className="absolute inset-0"
                >
                  <ImageScrollParallax imageSrc={item.imageSrc} imageAlt={item.imageAlt ?? item.title} strength={0.12} className="aspect-auto size-full rounded-none" />
                </motion.div>
                <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-black/70 to-transparent" />
                <motion.div
                  variants={{ hidden: { opacity: 0, y: 16 }, shown: { opacity: 1, y: 0, transition: { duration: kit.base, ease: kit.ease, delay: 0.35 } } }}
                  className="absolute inset-x-0 bottom-0 flex max-w-[28rem] flex-col gap-2 p-4 text-white"
                >
                  <h3 className="text-balance font-sans text-[length:var(--text-small)] leading-[1.35] tracking-[-0.03em] [overflow-wrap:anywhere]">{item.title}</h3>
                  {item.date && <p className="whitespace-nowrap font-mono text-[length:var(--text-label)] uppercase leading-[1.2]">{item.date}</p>}
                </motion.div>
                {!reduce &&
                  strips.map((strip) => (
                    <motion.div
                      key={strip}
                      aria-hidden="true"
                      variants={{ hidden: { scaleY: 1 }, shown: { scaleY: 0, transition: { duration: kit.base, ease: kit.easeInOut, delay: strip * 0.05 } } }}
                      style={{ left: `${strip * 25}%` }}
                      className="absolute top-0 h-full w-[25.2%] origin-top bg-background"
                    />
                  ))}
              </a>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default BlogHairlineGrid;
