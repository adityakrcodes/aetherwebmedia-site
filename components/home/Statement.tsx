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

/** Plain text, or a phrase marked with a hand-drawn maroon scribble: underlined or circled. */
type Segment = string | { text: string; mark: "underline" | "circle" };

/** Hand-drawn marks, drawn on a stretched canvas; the stroke keeps its width (non-scaling-stroke). */
function Scribble({ mark }: { mark: "underline" | "circle" }) {
  return mark === "underline" ? (
    <svg aria-hidden viewBox="0 0 300 24" preserveAspectRatio="none" className="scribble scribble-underline">
      <path d="M3 13 C 45 6, 85 17, 128 10 S 212 5, 252 12 S 288 11, 297 7" />
      <path d="M18 19 C 92 13, 176 18, 282 14" />
    </svg>
  ) : (
    <svg aria-hidden viewBox="0 0 300 100" preserveAspectRatio="none" className="scribble scribble-circle">
      <path
        d="M262 16 C 205 1, 70 2, 24 28 C -10 50, 26 90, 142 93 C 252 96, 302 72, 291 42 C 282 16, 214 6, 132 9"
      />
    </svg>
  );
}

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

/**
 * Splits text segments into words that light up in sequence as the block scrolls past. Marked phrases keep
 * their words lighting up the same way, wrapped together with their scribble. Text that starts with
 * punctuation joins the word before it without a space.
 */
function LitText({ segments }: { segments: Segment[] }) {
  const words = (t: string) => t.trim().split(/\s+/);
  const total = segments.reduce((n, s) => n + words(typeof s === "string" ? s : s.text).length, 0);
  let i = 0;
  let m = 0;
  const lit = (word: string, key: string, space: boolean) => (
    <span key={key} className="w" style={{ "--p": (i++ / total) * 100 } as React.CSSProperties}>
      {word}
      {space && " "}
    </span>
  );
  return (
    <>
      {segments.map((seg, s) => {
        const next = segments[s + 1];
        const nextText = next === undefined ? "" : typeof next === "string" ? next : next.text;
        const gap = next !== undefined && !/^[.,;:!?]/.test(nextText.trim());
        if (typeof seg === "string") {
          const ws = words(seg);
          return ws.map((word, w) => lit(word, `${s}-${w}`, w < ws.length - 1 || gap));
        }
        const ws = words(seg.text);
        return (
          <span key={s}>
            <span className="scrib" style={{ "--m": m++ } as React.CSSProperties}>
              {ws.map((word, w) => lit(word, `${s}-${w}`, w < ws.length - 1))}
              <Scribble mark={seg.mark} />
            </span>
            {gap && " "}
          </span>
        );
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

/**
 * About, Novasite-style: a label on the left, one statement that lights up word by word with its key phrases
 * underlined and circled in maroon scribbles, then the stack.
 */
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
          <p data-play className="lit-words font-display max-w-[26ch] text-[clamp(1.777rem,1.15rem+2.3vw,3.157rem)] font-light leading-[1.12] tracking-[-0.02em]">
            <LitText
              segments={[
                "A design and engineering team building",
                { text: "websites and software", mark: "underline" },
                "for businesses that want",
                { text: "more customers", mark: "underline" },
                ".",
                { text: "Fast, findable", mark: "underline" },
                ", and",
                { text: "made to convert", mark: "circle" },
                ".",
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
