import Attractor from "./Attractor";

export default function PageHero({
  index,
  kicker,
  title,
  lede,
}: {
  index: string;
  kicker: string;
  title: [string, string?];
  lede: string;
}) {
  return (
    <>
      <Attractor mode="page" />
      <section className="page-hero section">
        <p className="mono kicker reveal">
          <span className="accent">{index}</span> / {kicker}
        </p>
        <h1 className="display page-title reveal">
          {title[0]}
          {title[1] && (
            <>
              <br />
              <span className="indent">{title[1]}</span>
            </>
          )}
        </h1>
        <p className="mono lede reveal">{lede}</p>
      </section>
    </>
  );
}
