import Link from "next/link";
import { ArrowUpRight, Coffee, Landmark, Mountain, Waves } from "lucide-react";
import { interests } from "@/lib/guide-interests";

const interestIcons = [Mountain, Waves, Coffee, Landmark];

export function HomeInterests() {
  return (
    <section className="interest-explorer" aria-labelledby="interest-explorer-title">
      <div className="interest-heading">
        <div>
          <p className="guide-kicker">Explore at your own pace</p>
          <h2 id="interest-explorer-title">What would you like to find?</h2>
        </div>
        <Link className="text-link" href="/app/discover">
          All places <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </div>
      <nav className="interest-grid" aria-label="Browse places by interest">
        {interests.map((interest, index) => {
          const Icon = interestIcons[index];
          return (
            <Link
              className="interest-tile"
              href={`/app/discover?interest=${interest.key}`}
              key={interest.key}
            >
              <span className="interest-index" aria-hidden="true">
                0{index + 1}
              </span>
              <span className="interest-icon" aria-hidden="true">
                <Icon size={18} strokeWidth={1.7} />
              </span>
              <span className="interest-copy">
                <strong>{interest.label}</strong>
                <small>{interest.note}</small>
              </span>
              <ArrowUpRight className="interest-arrow" size={16} aria-hidden="true" />
            </Link>
          );
        })}
      </nav>
    </section>
  );
}
