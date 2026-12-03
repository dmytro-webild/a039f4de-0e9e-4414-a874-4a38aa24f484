import { useRef } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import { useImageReady, useKitMotion } from "@/components/kit/kitMotion";
import { MotionMedia } from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Step = { title: string; description?: string | string[]; imageSrc?: string; imageAlt?: string };

type ProcessDottedStepsProps = {
  tag?: string;
  title?: string;
  description?: string;
  items?: Step[];
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_ITEMS: Step[] = [
  { title: "Assess", description: ["We meter your site for two weeks, read your load profile and map where power is lost.", "You get a short report with the savings we expect and what they depend on."] },
  { title: "Design", description: "Our engineers size the solar, wind and storage mix around your demand, then fix the price before any work starts." },
  { title: "Build", description: ["One crew delivers grid connection, installation and commissioning.", "Your site keeps running while we work, and you get a weekly update from one contact."] },
  { title: "Operate", description: "We run, monitor and maintain the assets for the full contract term, and report output to you every month." },
];

const pad = (value: number) => String(value).padStart(2, "0");
const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

const StepItem = ({ step, index, last, reduce }: { step: Step; index: number; last: boolean; reduce: boolean }) => {
  const kit = useKitMotion();
  const rowRef = useRef<HTMLLIElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const photoIn = useInView(photoRef, { once: true, margin: "0px 0px -12% 0px" });
  const photoReady = useImageReady(photoRef, photoIn);
  const { scrollYProgress } = useScroll({ target: rowRef, offset: ["start 0.62", "start 0.5"] });
  const on = useTransform(scrollYProgress, (p) => (reduce ? 1 : clamp01(p)));
  const pop = useTransform(on, (v) => 0.5 + 0.5 * v);
  const flip = index % 2 === 1;
  const paragraphs = (Array.isArray(step.description) ? step.description : [step.description]).filter((text): text is string => Boolean(text));

  return (
    <li
      ref={rowRef}
      className={cn(
        "relative grid grid-cols-[2.5rem_1fr] gap-x-[1.25rem] lg:grid-cols-[1fr_2.5rem_1fr] lg:gap-x-[clamp(2rem,4vw,4rem)]",
        !last && "pb-[clamp(2.5rem,5vw,4.5rem)]"
      )}
    >
      <div className="relative z-10 col-start-1 row-start-1 size-[2.5rem] lg:col-start-2">
        <p aria-hidden="true" className="flex size-full items-center justify-center rounded-full border border-border bg-background text-[length:var(--text-label)] leading-none text-muted-foreground [font-family:var(--font-label)]">
          {pad(index + 1)}
        </p>
        <motion.p
          aria-hidden="true"
          style={{ opacity: on, scale: pop }}
          className="absolute inset-0 flex items-center justify-center rounded-full bg-deep text-[length:var(--text-label)] leading-none text-accent [font-family:var(--font-label)]"
        >
          {pad(index + 1)}
        </motion.p>
      </div>
      <motion.div
        initial={reduce ? false : { opacity: 0, y: kit.distance }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -12% 0px" }}
        transition={{ duration: kit.base, ease: kit.ease }}
        className={cn(
          "col-start-2 row-start-1 flex min-w-0 flex-col pt-[0.35rem] lg:w-full lg:max-w-[28rem]",
          flip ? "lg:col-start-3" : "lg:col-start-1 lg:justify-self-end"
        )}
      >
        <h3 className="text-balance text-[length:var(--text-h3)] leading-[1.15] tracking-[-0.03em] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]">
          {step.title}
        </h3>
        {paragraphs.length > 0 && (
          <div className="mt-[1rem] flex flex-col gap-[0.625rem] border-t border-border pt-[1rem]">
            {paragraphs.map((text, i) => (
              <p key={i} className="text-balance text-[length:var(--text-body)] leading-[1.35] text-muted-foreground">
                {text}
              </p>
            ))}
          </div>
        )}
      </motion.div>
      {step.imageSrc && (
        <motion.div
          ref={photoRef}
          initial={reduce ? false : "hidden"}
          animate={reduce || (photoIn && photoReady) ? "shown" : "hidden"}
          className={cn(
            "col-start-2 row-start-2 mt-[1.25rem] w-full lg:row-start-1 lg:mt-0 lg:max-w-[28rem]",
            flip ? "lg:col-start-1 lg:justify-self-end" : "lg:col-start-3"
          )}
        >
          <motion.div
            variants={{ hidden: { clipPath: "inset(0% 0% 100% 0%)" }, shown: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: kit.slow, ease: kit.easeInOut } } }}
            className="aspect-[4/3] w-full overflow-hidden"
          >
            <MotionMedia
              src={step.imageSrc}
              alt={step.imageAlt || ""}
              aria-hidden={!step.imageAlt}
              loading="lazy"
              decoding="async"
              draggable={false}
              variants={{ hidden: { scale: 1.15 }, shown: { scale: 1, transition: { duration: kit.slow, ease: kit.ease } } }}
              className="size-full object-cover"
            />
          </motion.div>
        </motion.div>
      )}
    </li>
  );
};

const ProcessDottedSteps = ({
  tag = "Our process",
  title = "From first audit to a running plant",
  description = "One team takes your site from energy audit to a plant that runs itself, with a fixed price and one point of contact.",
  items = DEFAULT_ITEMS,
  ariaLabel,
  className,
}: ProcessDottedStepsProps) => {
  const listRef = useRef<HTMLOListElement>(null);
  const reduce = Boolean(useReducedMotion());
  const kit = useKitMotion();
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 0.62", "end 0.62"] });
  const fill = useTransform(scrollYProgress, (p) => (reduce ? 1 : clamp01(p)));
  const tip = useTransform(fill, (v) => `${(v - 1) * 100}%`);

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="flex flex-col items-center gap-[1rem] text-center">
          {tag && (
            <motion.div initial={reduce ? false : "hidden"} whileInView="shown" viewport={{ once: true }} className="relative">
              <motion.div
                aria-hidden="true"
                variants={{ hidden: { scaleX: 0 }, shown: { scaleX: 1, transition: { duration: kit.base, ease: kit.easeInOut } } }}
                className="absolute inset-0 origin-center bg-accent"
              />
              <motion.p
                variants={{ hidden: { opacity: 0 }, shown: { opacity: 1, transition: { duration: kit.fast, delay: kit.base * 0.6 } } }}
                className="relative px-[0.5rem] py-[0.25rem] text-[length:var(--text-label)] uppercase leading-[1.2] text-accent-foreground [font-family:var(--font-label)]"
              >
                {tag}
              </motion.p>
            </motion.div>
          )}
          <MaskedLineReveal
            text={title}
            tag="h2"
            stagger={0.04}
            duration={kit.base}
            delay={0.1}
            className="mx-auto max-w-[16em] text-balance text-[length:var(--text-h2)] leading-[1.1] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
          />
          {description && (
            <motion.p
              initial={reduce ? false : { opacity: 0, y: "1rem" }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: kit.base, ease: kit.ease, delay: 0.2 }}
              className="mx-auto max-w-[34rem] text-balance text-[length:var(--text-body)] leading-[1.35] text-muted-foreground"
            >
              {description}
            </motion.p>
          )}
        </div>
        <ol ref={listRef} className="relative mt-[clamp(1.5rem,3vw,3rem)] flex flex-col">
          <div aria-hidden="true" className="pointer-events-none absolute top-[1.25rem] bottom-0 left-[calc(1.25rem-0.5px)] w-px bg-border lg:left-[calc(50%-0.5px)]">
            <motion.div style={{ scaleY: fill }} className="absolute inset-y-0 left-[-0.5px] w-[2px] origin-top bg-deep" />
            <motion.div style={{ y: tip }} className="absolute inset-0">
              <div className="absolute bottom-[-0.3125rem] left-[-0.3125rem] size-[0.6875rem] rounded-full border-2 border-deep bg-accent" />
            </motion.div>
          </div>
          {items.map((step, index) => (
            <StepItem key={index} step={step} index={index} last={index === items.length - 1} reduce={reduce} />
          ))}
        </ol>
      </div>
    </section>
  );
};

export default ProcessDottedSteps;
