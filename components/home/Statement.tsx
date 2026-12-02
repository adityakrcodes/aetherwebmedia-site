import Image from "next/image";
import {
  IconBrandAws,
  IconBrandNodejs,
  IconBrandFigma,
  IconBrandFlutter,
  IconBrandGithub,
  IconBrandNextjs,
  IconBrandOpenai,
  IconBrandReact,
  IconShoppingBag,
  IconBrandStripe,
  IconBrandVercel,
  IconBrandWebflow,
  IconBrandWordpress,
} from "@tabler/icons-react";
import { Label } from "@/components/ui/Section";

type Segment = string | React.ReactElement;

const roles = [
  "Strategy",
  "UI/UX",
  "Front-end",
  "Back-end",
  "Mobile",
  "Brand",
  "SEO & growth",
  "QA",
];

/** Splits text segments into words that light up in sequence as the block scrolls past. */
function LitText({ segments }: { segments: Segment[] }) {
  const total = segments.reduce((n, s) => n + (typeof s === "string" ? s.trim().split(/\s+/).length : 1), 0);
  let i = 0;
  return (
    <>
      {segments.map((seg, s) => {
        if (typeof seg !== "string") {
          i++;
          return <span key={s}>{seg} </span>;
        }
        return seg
          .trim()
          .split(/\s+/)
          .map((word, w) => (
            <span key={`${s}-${w}`} className="w" style={{ "--p": (i++ / total) * 100 } as React.CSSProperties}>
              {word}{" "}
            </span>
          ));
      })}
    </>
  );
}

const stack = [
  { Icon: IconBrandNextjs, label: "Next.js" },
  { Icon: IconBrandReact, label: "React" },
  { Icon: IconShoppingBag, label: "Shopify" },
  { Icon: IconBrandStripe, label: "Stripe" },
  { Icon: IconBrandFigma, label: "Figma" },
  { Icon: IconBrandWebflow, label: "Webflow" },
  { Icon: IconBrandWordpress, label: "WordPress" },
  { Icon: IconBrandVercel, label: "Vercel" },
  { Icon: IconBrandOpenai, label: "OpenAI" },
  { Icon: IconBrandFlutter, label: "Flutter" },
  { Icon: IconBrandAws, label: "AWS" },
  { Icon: IconBrandNodejs, label: "Node.js" },
  { Icon: IconBrandGithub, label: "GitHub" },
];

/** About, Novasite-style: a label on the left, one statement that lights up word by word, then the stack. */
export default function Statement() {
  return (
    <section aria-labelledby="studio-heading" className="section">
      <div className="container-x grid gap-y-8 lg:grid-cols-12 lg:gap-x-10">
        <div className="lg:col-span-3">
          <Label>
            <span id="studio-heading">About the studio</span>
          </Label>
        </div>
        <div className="lg:col-span-9">
          <p className="lit-words font-display max-w-[26ch] text-[clamp(1.777rem,1.15rem+2.3vw,3.157rem)] font-light leading-[1.12] tracking-[-0.02em]">
            <LitText
              segments={[
                "A design and engineering team building websites and software for businesses that want more customers.",
                <span key="img" className="img-pill" aria-hidden>
                  <Image src="/images/work/imperial.webp" alt="" fill sizes="120px" className="object-cover" />
                </span>,
                "Fast, findable, and made to convert.",
              ]}
            />
          </p>
          <p className="t-label mt-10 max-w-xl leading-6 text-ink-3">{roles.join("  /  ")}</p>
        </div>
      </div>

      <div data-anim className="marquee mt-20 overflow-hidden md:mt-28" aria-label="Tools we build with">
        <ul className="marquee-track flex w-max">
          {[...stack, ...stack].map(({ Icon, label }, i) => (
            <li
              key={i}
              aria-hidden={i >= stack.length || undefined}
              className="flex items-center gap-3 px-7 font-wide text-xs uppercase tracking-[0.22em] text-ink-3 transition-colors hover:text-accent sm:px-10"
            >
              <Icon size={26} stroke={1.5} aria-hidden />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
