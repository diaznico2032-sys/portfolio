import Image from "next/image";
import { IMG } from "./ui";

/** Static promo card for "The Kitchen Detour Live". Deliberately generic so it can't pass for a real event. */
export function LivePromo() {
  return (
    <figure className="sc-mock-fig" data-reveal>
      <div className="sc-promo" role="group" aria-label="Promo card for The Kitchen Detour Live. Concept mockup.">
        <Image src={IMG.sweep} alt="A knife sweeping scraps off a cutting board into the Scraps bin clipped to the counter edge" fill sizes="(max-width: 960px) 92vw, 420px" />
        <div className="sc-promo-shade" />
        <div className="sc-promo-top">
          <span className="sc-live-badge">
            <i aria-hidden /> LIVE
          </span>
          <p className="sc-promo-title">The Kitchen Detour Live</p>
          <p className="sc-promo-sub">One-Board Dinner</p>
        </div>
        <div className="sc-promo-bottom">
          <p className="sc-promo-when">Launch week · 7 PM ET · hosted by a Scraps creator</p>
          <p className="sc-promo-cart">
            Pinned in the cart: Scraps · $24.99
          </p>
        </div>
      </div>
      <figcaption className="sc-concept">Concept mockup. Not a real event.</figcaption>
    </figure>
  );
}

/** Day-45 spare-basin email, copy as written in the case study. */
export function EmailMockup() {
  return (
    <figure className="sc-mock-fig" data-reveal>
      <div className="sc-email" role="group" aria-label="Day-45 spare-basin email. Concept mockup.">
        <div className="sc-email-bar">
          <p>
            <span>Subject</span> 45 days of skipped trips
          </p>
          <p>
            <span>Preview</span> Keep it flipping like day one.
          </p>
        </div>
        <div className="sc-email-body">
          <div className="sc-email-head">
            <Image src={IMG.hero} alt="Scraps food-scrap bin clipped to a butcher-block counter" fill sizes="(max-width: 960px) 92vw, 460px" />
          </div>
          <div className="sc-email-copy">
            <p>Hi {"{first_name}"},</p>
            <p>Your Scraps has been on the counter for about six weeks. Three things keep it working like day one:</p>
            <ol>
              <li>Run the basin through the dishwasher.</li>
              <li>Flip it fully inside out to rinse the seams.</li>
              <li>Check that the clip sits flat on the counter edge.</li>
            </ol>
            <div className="sc-email-flip">
              <Image src={IMG.flip} alt="The Scraps basin flipped inside out over a trash can" fill sizes="(max-width: 960px) 92vw, 460px" />
            </div>
            <p>Want one basin in the dishwasher and one on the counter? Spare basins are $14.99 and ship free.</p>
            <p>
              <span className="sc-email-btn">Get a spare basin</span>
            </p>
            <p className="sc-email-fine">Something not working right? Reply to this email and we&apos;ll replace it or refund you.</p>
            <p className="sc-email-sign">Keep Cooking. Skip the Trip.</p>
          </div>
        </div>
      </div>
      <figcaption className="sc-concept">Concept mockup. Not an email that was sent.</figcaption>
    </figure>
  );
}
