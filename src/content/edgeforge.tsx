import type { CaseStudy, ChapterTheme } from '../case-study/types';
import { ButtonLink, Shot } from '../components/bits';

const img = (name: string) => `/images/edgeforge/${name}`;

// EdgeForge's own "Calm" palette, for the design side of each chapter.
const dark: ChapterTheme = { bg: '#161C2E', fg: '#EEF1F8', muted: '#B4BCD3', eyebrow: '#A99DFF' };
const light: ChapterTheme = { bg: '#F6F7FB', fg: '#121729', muted: '#4A5470', eyebrow: '#5B47F0' };
const brandSoft: ChapterTheme = { bg: '#24204A', fg: '#EEF1F8', muted: '#C9C3F2', eyebrow: '#B9AFFF' };

const screen = { borderRadius: 12, boxShadow: '0 18px 50px rgba(5, 8, 16, 0.45)' };

function EdgeForgeLogo() {
  return (
    <span style={{ display: 'flex', alignItems: 'center', gap: 'clamp(10px, 2vw, 20px)' }}>
      <img src={img('mark.svg')} alt="" style={{ height: 'clamp(34px, 8vw, 80px)', width: 'auto' }} />
      <span
        style={{
          fontFamily: "'Barlow Condensed', 'IBM Plex Sans', sans-serif",
          fontWeight: 700,
          fontSize: 'clamp(36px, 10vw, 96px)',
          lineHeight: 1,
          letterSpacing: '0.01em',
          color: '#EEF1F8',
        }}
      >
        <span style={{ color: '#A99DFF' }}>EDGE</span>FORGE
      </span>
    </span>
  );
}

export const edgeforge: CaseStudy = {
  slug: 'edgeforge',
  name: 'EdgeForge',
  summary: 'Sports analytics that grades every pick against the closing line',
  kicker: 'Case study · Data platform · Design + build',
  logo: <EdgeForgeLogo />,
  pitch: (
    <>
      A sports analytics platform that looks for sportsbook prices better than the sharp market's fair line, and
      then checks every pick against where the market closed. A data pipeline in Python, a web app in React, and a
      lot of honesty about what the numbers say.
    </>
  ),
  meta: [
    { label: 'Role', value: 'Design + full stack' },
    { label: 'Platform', value: 'Web · mobile first' },
    { label: 'Started', value: 'Jan 2026' },
    { label: 'Status', value: 'Live · free early access' },
  ],
  heroWide: true,
  heroMedia: (
    <Shot src={img('board.webp')} alt="The Board: every book's price for tonight's NHL games, with the sharp fair price" style={screen} minHeight={300} />
  ),
  problem: [
    {
      label: 'THE TRAP',
      text: 'Most betting tools sell win rates. Over 100 picks, luck alone can swing a record by ten games, so a hot streak proves nothing.',
    },
    {
      label: 'THE SIGNAL',
      text: "Closing line value: did you get a better price than the market's final, most-informed one? It settles far faster than wins and losses, and it's hard to fake.",
    },
    {
      label: 'THE RULE',
      text: "A pick only when a sportsbook's price beats the sharp books' no-vig fair price by 1% or more. Most days, nothing clears the bar, and that's fine.",
    },
  ],
  note: 'Screens are the Figma design comps the React app was built from, shown with sample data.',
  chapters: [
    {
      id: 'system',
      design: {
        theme: light,
        eyebrow: 'I · IDENTITY + SYSTEM',
        title: 'Calm, on purpose',
        body: (
          <>
            <p>
              I explored three palettes and four marks before landing on an anvil with a rising line. The app runs on
              Calm, a dark-first design system where the win and loss colors were chosen before the brand color, so
              they never compete with it.
            </p>
            <p>Space Grotesk carries every price and percentage, with tabular numerals so columns line up. Inter does the rest.</p>
          </>
        ),
        media: (
          <div className="stack" style={{ gap: 14 }}>
            <Shot src={img('logo-explorations.webp')} alt="Logo explorations: Steel and Mint, Navy and Gold, Forge Light" style={{ borderRadius: 12 }} minHeight={160} />
            <Shot src={img('foundations.webp')} alt="Calm design system: color roles, type scale and spacing" style={{ borderRadius: 12 }} minHeight={200} />
          </div>
        ),
      },
      engineering: {
        eyebrow: 'I · RULES IN THE SYSTEM',
        title: 'Honesty, enforced by the UI',
        body: (
          <p>
            Design tokens build the Ant Design theme. On top of that, the product has rules every screen follows,
            written down next to the code so nothing drifts.
          </p>
        ),
        media: (
          <div className="stack">
            <div className="box">Live and backtested results <span className="box__accent">never share</span> a chart, table or headline number</div>
            <div className="box">Closing line value leads every record view; W-L is secondary</div>
            <div className="box">Research screens are never styled like picks: no price-first layout, no edge chip, always a "Research" label</div>
            <pre className="code-block">{`// The dark algorithm shifts #8B7CFF to #796CDC,
// so the exact brand color is pinned on every control.
colorPrimary: c.acc,
colorBorder: 'transparent',  // depth from surface lightness
boxShadow: 'none',           // shadows only on overlays`}</pre>
          </div>
        ),
      },
    },
    {
      id: 'today',
      design: {
        theme: dark,
        eyebrow: 'II · TODAY',
        title: 'A quiet slate is a normal day',
        body: (
          <>
            <p>
              Today answers one question at 6 AM: is there a bet worth making? When the answer is no, the screen says
              so plainly and shows the scan behind it: how many sides were priced, the biggest gap found, and why it
              fell short.
            </p>
            <p>
              Each state is designed: picks posted, no picks, games live in the evening, and the hours before the 6 AM
              scan.
            </p>
          </>
        ),
        media: <Shot src={img('today.webp')} alt="Today screen in three states: picks posted, no picks today, and evening with results" style={{ borderRadius: 12 }} minHeight={300} />,
      },
      engineering: {
        eyebrow: 'II · THE DAILY RUN',
        title: 'A pipeline that runs before breakfast',
        body: (
          <>
            <p>
              Scheduled jobs pull odds, grade yesterday and publish today. The API runs on Render, the database on
              Supabase Postgres, and the web app on Vercel.
            </p>
            <p>
              Odds data is paid per request, so every job draws from a daily credit budget: what's left, minus a
              reserve, spread over the days until it resets.
            </p>
          </>
        ),
        media: (
          <ol className="steps">
            <li><span className="steps__num">06:00</span><span><strong>Archive odds</strong> from 10 books, including Pinnacle, plus final scores</span></li>
            <li className="is-key"><span className="steps__num">06:05</span><span><strong>Daily pipeline:</strong> grade yesterday, compute CLV, make price-gap picks per sport, build player trends</span></li>
            <li><span className="steps__num">06:15</span><span><strong>Shadow record:</strong> near-miss picks graded but never published, as an independent check</span></li>
            <li><span className="steps__num">08:00+</span><span><strong>Snapshots</strong> through 9:30 PM capture closing lines for grading</span></li>
          </ol>
        ),
      },
    },
    {
      id: 'pick',
      design: {
        theme: light,
        eyebrow: 'III · A PICK',
        title: 'Every pick shows its work',
        reverse: true,
        body: (
          <>
            <p>
              The pick page explains the gap in plain words, shows the price at every book with the best one marked,
              and tells you the worst price worth taking.
            </p>
            <p>
              After the game it shows whether the pick beat the close, even when it lost: "Good price, bad bounce."
            </p>
          </>
        ),
        media: <Shot src={img('pick-detail.webp')} alt="Pick detail: pending, won, and lost but still beat the closing line" style={{ borderRadius: 12 }} minHeight={300} />,
      },
      engineering: {
        eyebrow: 'III · PRICE-GAP MATH',
        title: 'Fair price first, then the gap',
        body: (
          <p>
            Four sharp books are de-vigged with the power method, matched on the same line, and blended into one fair
            price, with Pinnacle weighted double. The best price across six bettable books is compared against it.
          </p>
        ),
        media: (
          <div className="stack" style={{ gap: 14 }}>
            <div className="flow">
              <span className="box">Sharp fair price<br /><span className="box__sub">+112 · 47.2%</span></span>
              <span className="flow__arrow" aria-hidden="true">→</span>
              <span className="box">Best bettable<br /><span className="box__sub">+118 · 45.9%</span></span>
              <span className="flow__arrow" aria-hidden="true">→</span>
              <span className="box box--accent">The gap<br /><span className="box__sub">+2.8% EV</span></span>
            </div>
            <div className="data-table-wrap">
              <table className="data-table" style={{ minWidth: 0 }}>
                <tbody>
                  <tr><td>Edge to publish</td><td>at least 1% EV, under 10% (above that it's a stale line)</td></tr>
                  <tr><td>Odds range</td><td>-300 to +300</td></tr>
                  <tr><td>Sharp books</td><td>at least 2 pricing the line</td></tr>
                  <tr><td>"Take at" price</td><td>the worst odds that still leave +0.5% EV</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        ),
      },
    },
    {
      id: 'proof',
      design: {
        theme: brandSoft,
        eyebrow: 'IV · METHODOLOGY',
        title: 'Explain the method, not the hype',
        body: (
          <>
            <p>
              Methodology walks through a real example: the fair price, the best bettable price, the gap. Then why
              closing line value matters more than win rate, and what it takes for a market to earn trust.
            </p>
            <p>
              It's the only page where backtests are allowed to appear, always behind a dashed border and an amber
              "not live results" tag.
            </p>
          </>
        ),
        media: <Shot src={img('methodology.webp')} alt="Methodology page: how price-gap works, why CLV beats win rate, promotion rules" style={{ borderRadius: 12 }} minHeight={300} />,
      },
      engineering: {
        eyebrow: 'IV · GRADING',
        title: 'Graded against the close',
        body: (
          <p>
            Each pick is joined to the odds archive by event ID. Its close is the last archived price after the pick
            and before the start. The record leads with average fair CLV, its t-stat and sample size, plus the median,
            since one big line move can carry an average.
          </p>
        ),
        media: (
          <div className="data-table-wrap">
            <table className="data-table" style={{ minWidth: 420 }}>
              <thead>
                <tr><th>Market status</th><th>What it takes</th></tr>
              </thead>
              <tbody>
                <tr><td>Experimental</td><td>Where every market starts</td></tr>
                <tr><td>Active</td><td>Live fair CLV above 0 with t ≥ 2 over 200+ picks, and a positive out-of-sample backtest</td></tr>
                <tr><td>Paused</td><td>Live CLV below 0 with t ≤ -2 over 100+ picks, or a data problem</td></tr>
              </tbody>
            </table>
          </div>
        ),
      },
    },
    {
      id: 'research',
      design: {
        theme: dark,
        eyebrow: 'V · RESEARCH',
        title: 'Research that never pretends to be a pick',
        reverse: true,
        body: (
          <p>
            For days with no pick, Research has player streaks, a multi-book board and betting tools. Every one of
            them carries a "Research, not a pick" label, and the copy is upfront that most streaks are already priced
            in.
          </p>
        ),
        media: (
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <Shot src={img('trends.webp')} alt="Research hub and Trends: player streaks against tonight's lines" style={{ borderRadius: 12, maxWidth: 520 }} minHeight={300} />
          </div>
        ),
      },
      engineering: {
        eyebrow: 'V · TRENDS + CONTENT',
        title: 'Descriptive data, kept out of the picks',
        body: (
          <>
            <p>
              Player trends compare the last games against one current line: FanDuel's when it has one, otherwise the
              median across books. They're descriptive only and never feed the picks.
            </p>
            <p>The same data generates a social carousel for each league every day, ready to post.</p>
          </>
        ),
        media: (
          <div className="stack">
            <div className="flow">
              <span className="box">Game logs<br /><span className="box__sub">NBA · NHL · NFL</span></span>
              <span className="flow__arrow" aria-hidden="true">+</span>
              <span className="box">Current lines<br /><span className="box__sub">6 books</span></span>
              <span className="flow__arrow" aria-hidden="true">→</span>
              <span className="box box--accent">Streaks<br /><span className="box__sub">L5 · L10 · season</span></span>
            </div>
            <div className="pill-row">
              <span className="pill">Trends page</span>
              <span className="pill">Player pages</span>
              <span className="pill">Daily social carousels</span>
            </div>
          </div>
        ),
      },
    },
  ],
  story: {
    eyebrow: 'The postmortem',
    title: 'When the numbers looked too good',
    body: (
      <>
        <p>
          EdgeForge started out trying to predict games. I built a lot of it with an AI coding assistant, and the
          backtests looked fantastic: some mined segments were winning 76-95% of the time. The assistant treated
          those results as sound, and so did I, at first.
        </p>
        <p>
          Live results said otherwise. From July to October 2026, 523 live picks averaged -1.12% closing line value
          (t = -3.95). The picks were consistently getting worse prices than the market closed at. So I went digging
          into how the backtests were built.
        </p>
        <div className="story__cols">
          <div className="story__col">
            <h3>What I found</h3>
            <ul>
              <li>Odds were joined to scores by team names, so during a series tomorrow's game picked up today's result. About 35% of MLB rows leaked the outcome.</li>
              <li>Day games that had already started were priced with live, in-game odds.</li>
              <li>A run-line grading bug produced a fake +39% out-of-sample ROI.</li>
              <li>Some markets used a placeholder -110 price instead of real odds.</li>
              <li>The "profitable every season" check ran on the same rows the model was fit on.</li>
            </ul>
          </div>
          <div className="story__col">
            <h3>What changed</h3>
            <ul>
              <li>A snapshot filter that drops games not on that day or already started, and live grading joined by event ID.</li>
              <li>Real prices on both sides of every market.</li>
              <li>Walk-forward testing: held-out seasons are scored out of sample, or it doesn't count.</li>
              <li>The strategy itself: stop predicting games, and use the sharp market's price as the truth.</li>
              <li>Backtests quarantined to one clearly labeled page.</li>
            </ul>
          </div>
        </div>
        <p className="story__quote">
          AI made me much faster, but it didn't catch any of this. It reported everything as fine while the numbers
          looked great. You still have to understand what's being built, especially when the results look too good.
        </p>
      </>
    ),
  },
  stats: [
    { value: '174', label: 'backend tests, all passing' },
    { value: '10', label: 'sportsbooks priced every morning' },
    { value: '42', label: 'API endpoints' },
    { value: '8', label: 'odds snapshots a day' },
  ],
  statsNote: (
    <>
      Live at edgeforge.co and free during early access. Projections, fantasy and model accuracy are next, waiting on
      a December data pull. 21+. EdgeForge is research, not betting advice. If you or someone you know has a gambling
      problem, call 1-800-GAMBLER.
    </>
  ),
  cta: {
    title: 'See it live',
    text: 'Free during early access. Picks post around 6 AM ET, on the days there are any.',
    actions: (
      <>
        <ButtonLink to="https://edgeforge.co" primary>Visit EdgeForge</ButtonLink>
        <ButtonLink to="/contact">Get in touch</ButtonLink>
      </>
    ),
  },
};
