import { Headline } from "@/components/ui/Heading";

type Row = { title: string; body: string };

type RowsProps = {
  items: readonly Row[];
  /** Show 1, 2, 3 in front of each title: for steps. */
  numbered?: boolean;
  className?: string;
};

/** A list of short rows: title on the left, one plain sentence on the right, 3px lines between. */
export function Rows({ items, numbered = false, className = "" }: RowsProps) {
  return (
    <ul className={`rows ${className}`}>
      {items.map((item, index) => (
        <li key={item.title} className="grid gap-2 py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-12">
          <Headline level={3}>
            {numbered ? <span className="mr-4">{index + 1}</span> : null}
            {item.title}
          </Headline>
          <p className="self-baseline">{item.body}</p>
        </li>
      ))}
    </ul>
  );
}
