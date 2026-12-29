# Site copy

Generated from the built site by `scripts/site-copy.mjs`. Don't edit this file by hand: change the code, then run `npm run build` (it regenerates this file).
Widgets show their starting state. Text that only appears after a click is not included.

## /

**Page title:** Nicolas Diaz | Marketing & Economics, James Madison University  
**Search description:** Nicolas Diaz is a marketing and economics student at James Madison University, class of 2028, looking for a summer 2027 marketing, strategy or analytics internship.

Skip to content

Nicolas Diaz

Work About Email Resume

### Nicolas Diaz

I'm a marketing and economics student at James Madison University, class of 2028. I work on brand strategy and the data behind it, mostly in sports and entertainment. I'm looking for a summer 2027 internship in marketing, strategy or analytics.

Resume Email LinkedIn

#### Work

01 Go-to-market plan · Fall 2026

##### Scraps

A business plan for a $24.99 clip-on counter bin that started as my COB 300 team's class project. I rebuilt the financial model on 2026 ad benchmarks, which cut the modeled funding need from $1.4M to $325K.

View project

[Image: AI render of the Scraps bin clipped to a counter, from the team's CAD]

02 Personal project · 2026

##### Signing Brand Impact

A model that grades 4,965 soccer transfers since 2016 on how much each one likely lifted the buying club's brand. A high fee didn't guarantee a lift, and 75 of the 126 signings that cost €50M or more graded C or lower.

View project

[Image: The Signing Brand Impact dashboard]

03 Brand strategy · 2026

##### On Running

A six-slide brand strategy for On Running, based on selling running shoes at Dick's. It covers why I rarely recommended On to runners training for a race, and a 12-month store pilot to change that, judged by repeat buyers.

View project

[Image: Cover slide of the On Running brand strategy deck]

04 Startup · Since May 2026

##### NarrateIQ

A tool I'm building that turns an agency's weekly Google and Meta ad data into a plain-English client report. It recalculates the key metrics from raw counts before the report is written.

View project

[Image: A NarrateIQ sample client report]

05 Class project · Feb 2026

##### Disney and Interest Rates

A class regression of five years of Disney's daily share price against the S&P 500, Netflix and the 10-year Treasury yield. Interest rates had the strongest link of the three.

View project

[Image: Colab output: actual vs. predicted Disney price and the regression summary]

#### About

[Image: Portrait of Nicolas Diaz]

Outside class, I sell running shoes at Dick's and build projects like the ones above. I'm fluent in Spanish, and long term I want to lead marketing at an entertainment company.

May 2026 – now

NarrateIQ · Founder

Building a reporting tool for small ad agencies. I formed Diaz Strategic Enterprises LLC to run it, set the pricing and wrote the sales materials.

Jul 2023 – now

Dick's Sporting Goods · Footwear Sales Associate

I average 1.5× the daily footwear sales goal per shift through one-on-one fittings. I also train coworkers and I'm the go-to for Spanish-speaking customers.

Aug 2024 – May 2026

JMU Athletics · Strategic Marketing & Fan Engagement Intern

Ran fan engagement at 20+ home events across 4 varsity sports, in venues up to 8,500 seats. Coordinated live promotions over headset with the marketing staff and designed game-day flyers and graphics in Canva.

Sep 2026 – now

Kappa Alpha Order · Historian (Alumni Relations) & Community Service Chair

Ran a food drive that donated 1,000+ pounds of food and stream cleanups that collected 150+ bags of trash. As historian, I'm building the chapter's alumni website and newsletter.

I captain my intramural soccer team and I'm training for a marathon by fall 2027. I follow PSG, JMU football, the Hawks and, for better or worse, the Falcons.

Let's talk.

nickdiaz.nfd@gmail.com

Copy email

- LinkedIn
- GitHub
- Resume (PDF)

Nicolas Diaz · James Madison University '28 · Updated December 2026

---

## /work/dis

**Page title:** Disney and Interest Rates | Nicolas Diaz  
**Search description:** A class regression of Disney's share price on the S&P 500, Netflix and the 10-year yield. Interest rates had the strongest link.

Skip to content

Nicolas Diaz

Work About Email Resume

All work

Class project · Feb 2026

### Disney and Interest Rates

A regression I built for a class on five years of Disney's daily share price, using the S&P 500, Netflix and the 10-year Treasury yield. Interest rates had the strongest link.

**Data**

1,256 trading days

**Method**

OLS regression in Python

In [1]

DISt = β0 + β1·S&P500t + β2·NFLXt + β3·TNXt + εt

Daily closes, February 2021 to February 2026, via yfinance; ordinary least squares in statsmodels.

Out [1]

- Term · Coefficient · Std. error · t · 95% CI
- Constant · 194.0985 · 2.756 · 70.43 · [188.69, 199.51]
- S&P 500 · −0.0040 · 0.001 · −4.35 · [−0.006, −0.002]
- Netflix · 0.4885 · 0.026 · 18.67 · [0.437, 0.540]
- 10-year yield · −25.8729 · 0.362 · −71.50 · [−26.58, −25.16]

R² 0.844 Adj. R² 0.844 F 2,261 (p < 0.001) n = 1,256

The model uses price levels rather than daily returns, so shared trends inflate the R², and the coefficients show associations rather than effects.

In [2]

Modeled share price · Feb 13, 2026

$99.36

**Actual close**

$104.65

**Scenario vs. fit**

+$0.00

Actual Modeled

$50 $100 $150 $200

2021 2022 2023 2024 2025 2026

S&P 500 index 0%

10-year Treasury yield 0.00 pts

Netflix ($NFLX) index 0%

Reset

F-statistic 2,261 · p < 0.001

- Driver · Coefficient · t-stat · Effect on modeled price
- S&P 500 · −0.0040 · −4.35 · +100 points → −$0.40
- 10-year Treasury yield · −25.8729 · −71.50 · +1 point → −$25.87
- Netflix ($NFLX) · +0.4885 · 18.67 · +$10 → +$4.89

#### Results

- Each point on the 10-year yield goes with −$25.87 on the modeled price. The yield rose from 1.30% to 4.06%, which goes with about −$71.
- Netflix moves with Disney: +$0.49 per dollar of NFLX.
- The small negative S&P 500 term reflects overlap with rates and Netflix.
- One possible explanation for the rate link: parks, content and Disney+ pay off over many years, so higher rates lower what those future earnings are worth today.

#### What I'd change

01

Model returns

Daily returns instead of price levels, which removes the shared trend that inflates R².

02

Hold out a year

Fit on four years, test on the last one, and check the residuals for autocorrelation.

03

Add Disney's own drivers

Park attendance or Disney+ subscribers, so the model explains Disney rather than the market.

Next project Scraps

Let's talk.

nickdiaz.nfd@gmail.com

Copy email

- LinkedIn
- GitHub
- Resume (PDF)

Nicolas Diaz · James Madison University '28 · Updated December 2026

---

## /work/narrateiq

**Page title:** NarrateIQ | Nicolas Diaz  
**Search description:** A reporting tool for small ad agencies that turns weekly Google and Meta ad data into a plain-English client report. Pre-launch.

Skip to content

Nicolas Diaz

Work About Email Resume

All work

Startup · Since May 2026

### NarrateIQ

A reporting tool for small ad agencies. It pulls a client's weekly Google and Meta ad data, rechecks the numbers and writes the client report in plain English.

**Role**

Founder

**Status**

Pre-launch, sample data

[Image: NarrateIQ sample weekly report for a dental practice: recommended action, platform grades, spend and cost per booking, and campaign notes]

1 2 3 4

_1 One recommended action, first 2 A grade per platform 3 Spend and cost per booking against the client's target 4 What worked and what needs attention, by campaign Sample client and sample data, from narrate-iq.com._

#### How it works

01 Pull

It pulls the week's Google Ads and Meta data through their APIs, or from a CSV export.

02 Check

It recalculates CPA, CTR and ROAS from raw counts. If a platform's own total is off by more than 2%, the recalculated number is used.

03 Alerts

A drop in click-through rate only triggers an alert if both weeks had 1,000+ impressions and the change is significant at 95%. Cost and return alerts need at least 5 conversions each week.

04 Write

Claude writes a seven-section report from the checked numbers, starting with one recommended action.

05 Send

The report goes out as a branded email, and a PDF copy is saved to the agency's dashboard.

#### Combining Google and Meta data

Google and Meta report the same week in different formats, so both are converted to the same fields before any math runs. Toggle a platform to see how the totals change.

API sources

Toggle a source

Google Ads

Meta Ads

TikTok Ads

Klaviyo

TikTok and Klaviyo connectors are still in progress.

Normalized · Week 46

5 checks

Platform Spend CPA ROAS

Google Ads $1,284.50 $6.06 7.43×

cost_micros 1,284,500,000 → $1,284.50

Meta Ads $1,310.42 $6.62 5.59×

Strings → numbers · reported CPA $7.10 is 7.3% off → $6.62

Blended $2,594.92 $6.33 6.50×

Report opens with Shift budget from Meta Ads to Google Ads: $6.06 per appointment against $6.62.

#### Pricing and sales

- Plans are $149 a month for up to 3 clients and $249 a month for up to 10.
- I wrote the sales materials: a free-audit offer, a call script and an objection-handling guide.

Visit narrate-iq.com

[Image: Homepage, with a sample report as the hero]

_Homepage, with a sample report as the hero_

[Image: A page for dental agencies, written in cost per booking]

_A page for dental agencies, written in cost per booking_

[Image: The case against dashboard tools]

_The case against dashboard tools_

Next project Disney and Interest Rates

Let's talk.

nickdiaz.nfd@gmail.com

Copy email

- LinkedIn
- GitHub
- Resume (PDF)

Nicolas Diaz · James Madison University '28 · Updated December 2026

---

## /work/on-running

**Page title:** On Running | Nicolas Diaz  
**Search description:** A six-slide brand strategy for On Running from someone who sells it, with a 12-month store pilot judged by repeat buyers.

Skip to content

Nicolas Diaz

Work About Email Resume

All work

Brand strategy · 2026

### On Running

A six-slide brand strategy for On Running. At Dick's I'd recommend On for everyday wear but rarely to someone training for a race, and this deck is my plan to change that.

**Type**

Independent concept

**Format**

6 slides + PDF

[Image: Slide 1: Would you actually run in them?]

[Image: Slide 2: Why I reached for another shoe]

[Image: Slide 3: HOKA is the competitor to worry about]

[Image: Slide 4: Make the Cloudmonster 3 easy to recommend]

[Image: Slide 5: The first run is free]

[Image: Slide 6: Judge it by who buys a second pair]

1 / 6

Open the PDF

Next project NarrateIQ

Let's talk.

nickdiaz.nfd@gmail.com

Copy email

- LinkedIn
- GitHub
- Resume (PDF)

Nicolas Diaz · James Madison University '28 · Updated December 2026

---

## /work/scraps

**Page title:** Scraps | Nicolas Diaz  
**Search description:** A business plan for a $24.99 clip-on counter bin, rebuilt on 2026 ad benchmarks. The modeled funding need fell from $1.4M to $325K.

Skip to content

Nicolas Diaz

Work About Email Resume

All work

Go-to-market plan · Fall 2026

### Scraps

A business plan for a $24.99 clip-on counter bin. My COB 300 team wrote the original in fall 2026, and I rebuilt the financial model and launch plan on my own afterward.

**Team**

8 people, COB 300

**Role**

Rebuilt the plan solo

**Status**

Modeled, not launched

#### Class plan vs. my revision

Course plan My revision

Year-1 customers 106,351 7,432

Year-1 revenue $3,720,158 $276,660

Year-1 acquisition cost $4.05 $19.44, falling to $3.25 by 2029

Year-1 marketing profit $1,691,163 −$43,203 (the test year)

Year-3 revenue $6,620,350 $1,408,527

Year-3 marketing profit $2,660,322 $352,956

Funding needed $1.4M $325K

Marketing profit: revenue minus product, shipping and marketing, before overhead.

Course plan My revision

Demand model Survey share × media reach Bottom-up funnel per channel: spend → CPM → click → purchase

Growth engine Paid social TikTok Shop creator affiliates; paid ads only amplify proven creator videos

Spending rule Fixed annual budget A 6-month, $120K test, then +20% a month after 2 passing months

Repeat revenue None Spare basin: 15% buy at checkout, 5% later (+$1.06 profit per customer)

Manufacturing In-house molding, $195K US contract manufacturing, $15.5K tooling

Fulfillment Own warehouse, 6–12 staff 3PL warehouse, team of 2

#### Issues in the class plan

- 01 The plan assumed it would cost $4.05 to win a customer. Meta's median cost per purchase for home and garden brands is $47.93.
- 02 The average order was $34.98, about a third of the $110.41 home and garden average. Benchmark ad costs are usually paid back by orders about three times that size.
- 03 The plan counted the $9.99 shipping fee as revenue, which raised gross margin from about 81% to 86%.
- 04 It had two different ending-cash figures and three different unit costs.

#### Channel comparison

Channel Gate

Order Waterfall

Cost to win a customer

Worth $11.60–$14.88

TikTok Ads $29.27 FAIL

Meta Ads $36.45 FAIL

Creators, unscreened $27.79 FAIL

Creators, screened $2.57 PASS

Black tick: what that customer is worth. Bars run to $40.

Creator sensitivity

TikTok Shop affiliates, $14.17 per sample sent

PASS

Creator post rate 90%

Videos per creator 6

Sales per video

$14.16 benchmark

$25.52 screened

Sales per sample

5.51

Cost per customer

$2.57

Margin each

$9.03

- 0.51 Benchmark · Fails the gate
- 1.22 Break-even · Just clears the gate
- 1.36 Middle · Passes, but the raise runs out April 2028
- 3.29 Survival line · The $325K raise lasts through 2029
- 5.51 Plan target · $353K Year-3 marketing profit on $1.41M revenue

At benchmark rates, a customer from paid social ads costs $29 to $36, and that customer is worth about $14. Screened TikTok Shop creators bring the cost down to $2.57, so my plan sells through creators and uses paid ads to boost videos that already work.

- Spending only goes up after two months in a row hit the cost target, because one good month can come from a single viral video.
- Monthly increases are capped at 20%, since bigger jumps reset the ad platforms' learning phase.
- The $325K raise covers the $274K first-year cash need even if no month hits the target, plus two months to wind down.

#### Target customers

Maya & Jordan

Time-pressed young families · PRIZM F22 · launch 2027

Weeknight prep with a toddler underfoot; every trip to the trash interrupts the cook.

3.93M US households, +3.6% a year

Priya

Small-kitchen renters · PRIZM K37 · added 2028

Almost no counter space, and she can't drill into a rental counter.

1.40M US households, +1.8% a year

Names are illustrative.

#### Brand

The logo and the brand line, Keep Cooking. Skip the Trip., come from the team's original plan.

[Image: Scraps bin clipped to a kitchen counter]

[Image: Sweeping vegetable scraps from a cutting board into the bin]

[Image: A clear counter with the bin in place]

AI renders from the team's CAD.

Read the full case study (PDF)

Next project Signing Brand Impact

Let's talk.

nickdiaz.nfd@gmail.com

Copy email

- LinkedIn
- GitHub
- Resume (PDF)

Nicolas Diaz · James Madison University '28 · Updated December 2026

---

## /work/signing-brand-impact

**Page title:** Signing Brand Impact | Nicolas Diaz  
**Search description:** A model that grades 4,965 soccer signings since 2016 on their likely brand lift. 75 of 126 signings at €50M or more graded C or lower.

Skip to content

Nicolas Diaz

Work About Email Resume

All work

Personal project · 2026

### Signing Brand Impact

A model that grades 4,965 soccer signings since 2016 on their likely lift to the buying club's brand. It measures the club's Wikipedia attention in 8 languages and its home attendance, each against league peers.

**When**

Oct–Nov 2026

**Data**

4,965 signings, 2016 to 2026

**Status**

853 recent grades provisional

[Search box: Loading 4,965 graded signings…]

Try

Bellingham

Messi

Kane

Rice

Jude Bellingham

Borussia Dortmund → Real Madrid · Jul 2023

Transfer fee

€127M

Brand equity lift

83.8 pctl B

Likely 77.7–89.3

Value for money

C

€1.4M/yr brand revenue

Vs. the 200 signings closest in fee

Beats … of them

Loading fees… · brand impact percentile

0 25 50 75 100

- This signing 83.8
- Fee-peer median …
- All 4,965 median 49.9
- Awareness B
- Loyalty B
- Perceived quality A
- Associations C

Transfermarkt fees; grades from the November 2026 run. The likely range comes from 200 re-scorings.

Browse and filter all signings

#### How v2 changed

Version 1
```
Book cost = fee / min(years, 5) + wage Brand lift = followers × engagement + market-tier bonus (€) Score = Brand lift / Book cost
```
- It added a headcount (followers × engagement) to a euro amount (the tier bonus).
- Nothing turned attention into revenue.
- Every input was an LLM estimate, never checked against a real outcome.

Version 2, rebuilt on public data

- 01

Effect. Each club's outcome vs. league peers, across 12,800+ transfer windows.

- 02

Placebo. Signings made one or two years later can't cause this year's lift, so what they “explain” is subtracted.

- 03

Shrink. Noisy single-signing results are pulled toward the average (empirical Bayes).

- 04

Weight. Each measure is weighted by its link to next-season club revenue (150 club-seasons), checked out of sample.

- 05

Grade. Percentiles: A top 10%, B next 20%, C middle 30%, D next 25%, F bottom 15%.

No LLM touches the grades.

#### Placebo check

Clubs that spend big often grow anyway, so a simple model would credit the signing for growth that was already happening. Signings made a year or two later can't have caused this year's lift, so whatever they seem to explain gets subtracted.

Signing

year 0

Placebo

year +1

Placebo

year +2

lift in year 0

can't cause it → selection

#### Evidence

Supported

- Signings raise club awareness (placebo-corrected) and home attendance.
- High-market-value signings raise on-pitch quality.

Not supported

- Signings don't measurably grow new-language audiences.
- Too little data to link signings to Forbes club valuations.
- Dimension · Evidence · Drives the grade
- Awareness · Club's Wikipedia attention in 8 languages after the window, vs. league peers · Yes
- Loyalty · Home league attendance vs. league peers, capacity-aware · Yes
- Perceived quality · A club rating built from 89,000 match results, plus the player's market-value trend · Shown, weight 0
- Associations · How often readers click between the club's and player's Wikipedia articles · Shown, weight 0

Method note: an F means a small lift, not harm. The weights beat a simple baseline by 1.7% on unseen seasons, and the attention forecast beat its baseline in all 8 test years.

#### Findings

- A high fee didn't guarantee a brand lift. 75 of the 126 signings that cost €50M or more graded C or lower. Declan Rice (€116.6M) grades C, while Messi's free move to Inter Miami grades A.
- Price still helps a little. 40% of €50M+ signings grade A or B, compared with 30% of all signings. Harry Kane (€95M) grades A.
- On-pitch quality and brand impact are separate. Bellingham and Rice both grade A on quality, but B and C on brand.

#### All signings

[Search box: Search a player or club]

All

A

B

C

D

F

SortBrand impactTransfer feeMost recent

Next project On Running

Let's talk.

nickdiaz.nfd@gmail.com

Copy email

- LinkedIn
- GitHub
- Resume (PDF)

Nicolas Diaz · James Madison University '28 · Updated December 2026

---
