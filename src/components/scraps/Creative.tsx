import { Code, Note, Section, Sub, Table } from "./ui";
import { AdPhone } from "./ads";
import { AD1, AD2, SMALL_KITCHEN } from "./adData";
import { LivePromo, EmailMockup } from "./mockups";

function AdBlock({
  title,
  audience,
  format,
  ad,
  rows,
  caption,
  extra,
}: {
  title: string;
  audience: React.ReactNode;
  format: string;
  ad: typeof AD1;
  rows: [string, string, string][];
  caption: string;
  extra?: React.ReactNode;
}) {
  return (
    <div className="sc-ad" data-reveal>
      <AdPhone ad={ad} />
      <div className="sc-ad-notes">
        <h4 className="sc-card-title">{title}</h4>
        <p className="sc-concept">Concept mockup. Not an ad that ran.</p>
        <p className="sc-body">{audience}</p>
        <p className="sc-body">
          <strong>Format:</strong> {format}
        </p>
        <Table className="sc-compact" rowHeaders={false} head={["Time", "Picture", "On-screen text / audio"]} rows={rows} />
        <p className="sc-body">
          <strong>Caption:</strong> {caption}
        </p>
        {extra}
      </div>
    </div>
  );
}

export default function Creative() {
  return (
    <Section
      id="creative"
      tone="linen"
      kicker="05 · Launch creative"
      title="Go-to-market launch creative & KPIs"
      lede="The creative follows the original plan's two campaigns as written: their names, slogans, target segments and message for each segment. My revision changes who carries them (creators first, paid ads only after they pass the gate) and how much is spent. It doesn't change what the campaigns say."
    >
      <Table
        head={["", "Campaign 1: “The Kitchen Detour”", "Campaign 2: “Reclaim Your Counter”"]}
        rows={[
          ["Years", "2027–2028", "2029 on"],
          ["Line", "Keep Cooking. Skip the Trip. (the brand line)", "A Little Less Clutter. A Lot More Counter. (the hook), signed off with the brand line"],
          ["Benefit", "Workflow efficiency: fewer interruptions during food prep", "Prep-space efficiency: keeping usable prep space"],
          [
            "Segments and message",
            <>
              Young families <Code>F22</Code>: convenient meal prep · Small-kitchen renters <Code>K37</Code>: compact-kitchen efficiency
            </>,
            <>
              <Code>A05</Code> kitchen organization · <Code>B09</Code> practical value · <Code>G25</Code> space-saving convenience
            </>,
          ],
          [
            "Plan's formats",
            "TikTok videos, Instagram Reels, YouTube demos, influencers, samples, virtual events, email, SEO, search",
            "Before-and-after demos, product comparisons, influencers, virtual events, email, SEO, search",
          ],
        ]}
      />
      <p className="sc-body" data-reveal>
        Why creators carry it: the plan already called for influencer partnerships and product demonstrations, and the remodeled numbers favor them.
        Screened creators win a customer for $2.57, vs. $29–$36 for paid ads <Note>modeled</Note>. That&apos;s why every piece below is a demonstration.
      </p>

      <Sub>How the channels work together</Sub>
      <Table
        head={["Channel", "Role", "Test (Jan–Jun 2027)", "After the test (Plan)"]}
        rows={[
          ["TikTok Shop creators", "The plan's influencer partnerships and samples, now the engine: shoppable videos, 10% commission", "30 samples a month", "+20% a month, up to 400 a month by Sep 2028"],
          ["TikTok ads", "Run the best creator videos as Spark Ads", "$9,000 a month", "$2,000 a month; more only if it passes the gate"],
          [
            "Instagram Reels (Meta)",
            <>
              Campaign 1 cut for small-kitchen renters <Code>K37</Code>; Campaign 2&apos;s lead channel from 2029 if it passes the gate
            </>,
            "$10,700 a month",
            "Paused unless it passes the gate",
          ],
          ["Google Search", "The plan's search ads, on the brand name", "$300 a month", "$300 a month"],
          ["YouTube Shorts", "The plan's YouTube demos, as free reposts of creator videos", "$0", "$0"],
          ["Email", "Retention and spare-basin sales", "Welcome flow", "Day-45 flow"],
        ]}
      />
      <p className="sc-fine" data-reveal>
        Paid YouTube isn&apos;t tested: ecommerce conversion from YouTube ads runs 0.05–0.5%, far too low for a $25 order.
      </p>

      <Sub>Creator briefs</Sub>
      <p className="sc-body" data-reveal>
        Each brief is one of the plan&apos;s segment messages, so creators film the campaign rather than their own take on it.
      </p>
      <div className="sc-grid sc-grid-2">
        <div className="sc-card" data-reveal>
          <h4 className="sc-card-title">Campaign 1, &ldquo;The Trip&rdquo;</h4>
          <p className="sc-fine">
            <Code>F22</Code> convenient meal prep
          </p>
          <p>Film the scraps&apos; trip from cutting board to trash can, then the same prep with Scraps. Line to land: &ldquo;Keep Cooking. Skip the Trip.&rdquo;</p>
        </div>
        <div className="sc-card" data-reveal>
          <h4 className="sc-card-title">Campaign 1, &ldquo;Small Kitchen&rdquo;</h4>
          <p className="sc-fine">
            <Code>K37</Code> compact-kitchen efficiency
          </p>
          <p>A small or galley kitchen where every step and inch counts. Supporting point: it&apos;s tool-free, so it suits a rental.</p>
        </div>
        <div className="sc-card" data-reveal>
          <h4 className="sc-card-title">Campaign 2, &ldquo;Before and After&rdquo;</h4>
          <p className="sc-fine">2029 on</p>
          <p>
            The same counter with a scrap bowl and bag, then with Scraps on the edge. Line to land: &ldquo;A Little Less Clutter. A Lot More Counter.&rdquo;
          </p>
        </div>
        <div className="sc-card" data-reveal>
          <h4 className="sc-card-title">Campaign 2, &ldquo;Compare It&rdquo;</h4>
          <p className="sc-fine">2029 on</p>
          <p>Scraps next to a trash can, a countertop container and a sink disposal, the three alternatives the plan&apos;s survey rated.</p>
        </div>
      </div>
      <p className="sc-body" data-reveal>
        <strong>The ask for every brief:</strong> about 6 videos over 60 days, and creators who deliver get re-sampled. Creators who post 6+ videos average
        $25.52 of sales per video vs. $14.16 for 3–5.
      </p>

      <Sub>Ad 1: Campaign 1, &ldquo;The Kitchen Detour&rdquo; (TikTok, 2027–28)</Sub>
      <AdBlock
        title="The Kitchen Detour · TikTok · 15 s"
        audience={
          <>
            <strong>Audience:</strong> time-pressed young families <Code>F22</Code>. <strong>Message:</strong> convenient meal prep, fewer interruptions.
            Made by a partner creator from &ldquo;The Trip&rdquo; brief, run from their account as a Spark Ad and linked to TikTok Shop.
          </>
        }
        format="9:16 video, 1080×1920, about 15 seconds, phone-shot. Keep on-screen text out of the bottom fifth and the right edge, where the app's controls sit."
        ad={AD1}
        rows={[
          ["0–2s", "Top-down on a cutting board mid-chop; the cook scoops scraps by hand and turns toward the trash can", "“The kitchen detour.”"],
          ["2–6s", "Follow-cam: board to trash can and back, a step counter ticking in the corner", "“Board → trash → board.” Steps: 13, counted in a real kitchen"],
          ["6–10s", "Same board, Scraps clipped to the counter edge; one knife sweep and the scraps drop in", "“Or sweep it right in.” Counter resets to 0"],
          ["10–13s", "Basin flipped inside out over a trash can or compost bucket", "“Flip to empty.”"],
          ["13–15s", "End card: logo on Linen, product shot", "“Keep Cooking. Skip the Trip.” · “$24.99 on TikTok Shop”"],
        ]}
        caption="“Fewer trips, fewer interruptions. Scraps clips to the counter so scraps go straight from your cutting board to the bin. Keep Cooking. Skip the Trip.”"
      />

      <Sub>Small-kitchen cut (Instagram Reels, during the test)</Sub>
      <AdBlock
        title="Small-kitchen cut · Reels"
        audience={
          <>
            <strong>Audience:</strong> small-kitchen renters <Code>K37</Code>. The same footage from the &ldquo;Small Kitchen&rdquo; brief, opening on a
            galley counter with the super &ldquo;Small kitchen. Long trip to the trash.&rdquo; Same end card.
          </>
        }
        format="9:16 video. Opens on the galley counter, then runs Ad 1's footage from the trash-can trip to the end card."
        ad={SMALL_KITCHEN}
        rows={[
          ["Open", "Galley counter, crowded", "“Small kitchen. Long trip to the trash.”"],
          ["Then", "Ad 1's footage, from the trip to the trash can through the flip", "As Ad 1"],
          ["End", "Same end card as Ad 1", "“Keep Cooking. Skip the Trip.” · “$24.99 on TikTok Shop”"],
        ]}
        caption="Same caption as Ad 1."
      />

      <Sub>Ad 2: Campaign 2, &ldquo;Reclaim Your Counter&rdquo; (Instagram Reels, 2029 on)</Sub>
      <AdBlock
        title="Reclaim Your Counter · Reels · 12 s"
        audience={
          <>
            <strong>Audience:</strong> <Code>A05</Code>, <Code>B09</Code> and <Code>G25</Code>. Runs through creators first, and on Reels if Meta has
            passed the gate by 2029.
          </>
        }
        format="The plan's before-and-after demonstration. 9:16 video, about 12 seconds, locked-off camera so both shots line up exactly."
        ad={AD2}
        rows={[
          ["0–2s", "Wide shot of a counter mid-prep: scrap bowl, plastic bag and cutting board crowding the space", "“Before.”"],
          ["2–5s", "Hard cut to the identical angle: bowl and bag gone, Scraps on the counter edge, open prep space", "“After.”"],
          ["5–9s", "Slow wipe between the two", "“A Little Less Clutter.”"],
          ["9–12s", "End card, logo", "“A Lot More Counter.” + one segment line + the brand line, “Keep Cooking. Skip the Trip.”"],
        ]}
        caption="“Keep your prep space for prepping. Scraps holds food scraps off the counter, within reach, then flips to empty. A Little Less Clutter. A Lot More Counter.”"
        extra={
          <p className="sc-body">
            <strong>End-card line by segment:</strong> <Code>A05</Code> kitchen organization: &ldquo;An organized counter, every meal.&rdquo; ·{" "}
            <Code>B09</Code> practical value: &ldquo;$24.99. Dishwasher safe.&rdquo; · <Code>G25</Code> space-saving convenience: &ldquo;Made for small
            kitchens.&rdquo;
          </p>
        }
      />

      <Sub>Virtual event: &ldquo;The Kitchen Detour Live&rdquo; (Campaign 1)</Sub>
      <div className="sc-live-grid">
        <div data-reveal>
          <p className="sc-body">
            The plan&apos;s virtual events and samples, run as a monthly TikTok Shop LIVE hosted by the program&apos;s top-selling creator. LIVE shopping
            converts at 5–12%, vs. 3–6% for affiliate videos.
          </p>
          <ol className="sc-calls">
            <li>
              <strong>Format:</strong> 30 minutes, &ldquo;One-Board Dinner&rdquo;: cook a full weeknight meal without leaving the cutting board. Scraps is
              pinned in the live shopping cart.
            </li>
            <li>
              <strong>Participation:</strong> viewers vote in the comments on the next ingredient. An on-screen tally counts the trips the cook
              didn&apos;t take.
            </li>
            <li>
              <strong>Close:</strong> &ldquo;Keep Cooking. Skip the Trip.&rdquo; Then cut the live into three clips for the next week&apos;s Spark Ads.
            </li>
          </ol>
          <p className="sc-body">
            <strong>Measure:</strong> peak live viewers, product-pin clicks, orders during the live, and new creators recruited from the comments.
          </p>
          <p className="sc-fine">The promo card is kept generic on purpose so it can&apos;t be mistaken for a real event.</p>
        </div>
        <LivePromo />
      </div>

      <Sub>Email: Day-45 spare-basin email (both campaigns)</Sub>
      <div className="sc-live-grid">
        <div data-reveal>
          <p className="sc-body">
            The plan&apos;s email marketing, applied to the replacement-basin sales its executive summary names as a revenue source.
          </p>
          <ul className="sc-list">
            <li>
              <strong>Trigger:</strong> 45 days after delivery. Suppress for anyone with an open return or replacement.
            </li>
            <li>
              <strong>Subject, test A:</strong> &ldquo;45 days of skipped trips&rdquo; · <strong>test B:</strong> &ldquo;A quick care check for your Scraps
              basin&rdquo;
            </li>
            <li>
              <strong>Preview text:</strong> &ldquo;Keep it flipping like day one.&rdquo;
            </li>
          </ul>
          <p className="sc-fine">
            The reply line restates the plan&apos;s replacement-or-refund promise. The sign-off stays the brand line in both campaigns.
          </p>
        </div>
        <EmailMockup />
      </div>

      <Sub>KPIs: the numbers that decide whether to scale</Sub>
      <Table
        head={["KPI", "Target", "Benchmark"]}
        rows={[
          ["Creator post rate", "90%+", "20–40% unscreened"],
          ["Videos per posting creator (60 days)", "6+", "about 3"],
          ["Sales per creator video", "$25.52+", "$14.16"],
          ["Sales per sample sent", "5.51 plan; 1.22 to pass the gate", "0.51"],
          ["TikTok ad cost per purchase", "$19.74 or less to scale", "$40.98"],
          ["Meta ad cost per purchase", "$20.84 or less to scale", "$51.03"],
          ["Blended acquisition cost", "$19.44 (2027) → $3.25 (2029)", "$47.93 home & garden on Meta"],
          ["Spare basin at checkout", "15% of new customers", "—"],
          ["Day-45 email click rate", "5.58%+", "5.58% for automated flows"],
          ["Website conversion rate", "1.29%+", "1.29% home & furniture"],
          ["Marketing profit", "Positive from month 7", "—"],
        ]}
      />

      <aside className="sc-gate-panel" data-reveal aria-label="The gate, in one line">
        <p className="sc-label">The gate, in one line</p>
        <p>
          A channel gets 20% more budget the month after it wins customers for less than they&apos;re worth two months running. Otherwise paid channels
          drop to their floor and creator seeding holds steady. Scaling also stops if the model, re-run on actual creator numbers, shows cash falling
          below two months of fixed costs within the next year.
        </p>
      </aside>
    </Section>
  );
}
