import type { Ad } from "./adData";

/** Pass 1: a still of the first frame in the phone frame. The playing version replaces this in pass 3. */
export function AdPhone({ ad }: { ad: Ad }) {
  const f = ad.frames[0];
  return (
    <div className="sc-phone" role="img" aria-label={`${ad.label}, concept mockup`}>
      <div className="sc-phone-screen">
        {f.img && (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="sc-phone-img" src={f.img} alt="" />
        )}
        <div className="sc-phone-shade" />
        <p className="sc-phone-text">{f.lines?.[0]}</p>
      </div>
    </div>
  );
}
