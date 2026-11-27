import Icon from "@/components/ui/Icon";

const STEPS = ["Basket", "Your details", "Secure payment", "Confirmed"];

/** Progress indicator for the ordering flow (current = 0-based index). */
export default function CheckoutSteps({ current = 0 }) {
  return (
    <ol className="flex items-center gap-2 text-[12px] font-medium sm:gap-3 sm:text-[13px]" aria-label="Checkout progress">
      {STEPS.map((label, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <li key={label} className="flex items-center gap-2 sm:gap-3" aria-current={active ? "step" : undefined}>
            <span
              className={`inline-flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                done ? "bg-charcoal text-ivory dark:bg-ivory dark:text-charcoal" : active ? "bg-vermilion text-ivory" : "border border-line/20 text-muted"
              }`}
            >
              {done ? <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.2} /> : i + 1}
            </span>
            <span className={`${active ? "text-fg" : "text-muted"} ${active ? "" : "hidden md:inline"}`}>{label}</span>
            {i < STEPS.length - 1 && <span className="h-px w-4 bg-line/20 sm:w-8" aria-hidden="true" />}
          </li>
        );
      })}
    </ol>
  );
}
