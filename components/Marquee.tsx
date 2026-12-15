import { marquee } from "@/lib/content";
import { SparkIcon } from "./Icons";

function Track({ items }: { items: string[] }) {
  const doubled = [...items, ...items];
  return (
    <div className="marquee-track">
      {doubled.map((item, index) => (
        <span className="m-item" key={`${item}-${index}`} aria-hidden={index >= items.length}>
          <span>{item}</span>
          <SparkIcon size={20} className="m-star" />
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="marquee-zone" aria-hidden="true">
      <div className="marquee">
        <Track items={marquee} />
      </div>
      <div className="marquee marquee-violet reverse">
        <Track items={[...marquee].reverse()} />
      </div>
    </div>
  );
}
