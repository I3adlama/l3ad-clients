"use client";

import type { CSSProperties, ReactNode } from "react";
import type { StoryVisual, StoryVisualCopy } from "@/lib/types";
import { useInViewClass } from "./primitives";

/**
 * Wide animated illustrations, one per service. Each plays once when it
 * scrolls into view (the `is-in` class starts the CSS sequence). They are
 * sketches of the idea, never screenshots, and each caption says so.
 */

const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

function Frame({ children, caption, kind }: { children: ReactNode; caption: string; kind: string }) {
  const ref = useInViewClass<HTMLDivElement>();
  return (
    <figure className="sp-vis">
      <div ref={ref} className={`sp-vis__stage sp-vis--${kind}`}>
        {children}
      </div>
      <figcaption className="sp-vis__cap">
        <i className="bi-info-circle" aria-hidden /> {caption}
      </figcaption>
    </figure>
  );
}

function Stars({ at = 0.5 }: { at?: number }) {
  return (
    <span className="sp-stars" aria-hidden>
      {[0, 1, 2, 3, 4].map((i) => (
        <i key={i} className="bi-star-fill" style={{ animationDelay: `${at + i * 0.12}s` }} />
      ))}
    </span>
  );
}

const SITE_NAV = ["Services", "Pre-Wire Packages", "About", "FAQ"];
const SITE_TILES = [
  { icon: "bi-camera-video", label: "Cameras" },
  { icon: "bi-speaker", label: "Audio / Video" },
  { icon: "bi-house-gear", label: "Pre-Wiring" },
  { icon: "bi-wifi", label: "Networking" },
];
const SITE_BADGES = [
  { icon: "bi-file-earmark-arrow-up", label: "Blueprint upload" },
  { icon: "bi-key", label: "Yours to keep" },
];

function WebsiteVisual({ clientName, copy }: { clientName: string; copy?: StoryVisualCopy["website"] }) {
  const nav = copy?.nav ?? SITE_NAV;
  const cta = copy?.cta ?? "Request a Quote";
  const line1 = copy?.line1 ?? "Built to connect.";
  const line2 = copy?.line2 ?? "Made to last.";
  const tiles = copy?.tiles ?? SITE_TILES;
  const badges = copy?.badges ?? SITE_BADGES;
  return (
    <Frame
      kind="website"
      caption={copy?.caption ?? "A sketch of the direction, in your colors. The real preview lands Monday."}
    >
      <div className="sp-vis__main">
        <div className="sp-browser sp-pop" style={d(0)}>
          <div className="sp-browser__bar">
            <span />
            <span />
            <span />
            <em>
              <i className="bi-lock-fill" aria-hidden /> {copy?.name ?? clientName}
            </em>
          </div>
          <div className="sp-browser__body">
            <div className="sp-site__nav">
              {copy?.logo && (
                // eslint-disable-next-line @next/next/no-img-element
                <img className="sp-site__logo" src={copy.logo} alt="" />
              )}
              {nav.map((n) => (
                <b key={n}>{n}</b>
              ))}
              <strong>{cta}</strong>
            </div>
            <p className="sp-site__h">
              <span className="sp-site__h1">{line1}</span>
              <span className="sp-site__h2">{line2}</span>
            </p>
            <div className="sp-site__stripes">
              <i />
              <i />
              <i />
              <i />
            </div>
            <div className="sp-site__tiles">
              {tiles.map((t) => (
                <span key={t.label}>
                  <i className={t.icon} aria-hidden />
                  {t.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="sp-vis__side sp-vis__side--site">
        <div className="sp-phone sp-pop" style={d(0.3)}>
          <div className="sp-phone__notch" />
          {copy?.logo && (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="sp-site__logo sp-site__logo--phone" src={copy.logo} alt="" />
          )}
          <p>
            <span className="sp-site__h1">{line1}</span>
            <span className="sp-site__h2">{line2}</span>
          </p>
          <div className="sp-phone__btn">{cta}</div>
          <div className="sp-phone__btn sp-phone__btn--ghost">
            <i className="bi-telephone-fill" aria-hidden /> Tap to call
          </div>
        </div>
        <div className="sp-badges">
          <div className="sp-speed sp-pop" style={d(0.55)}>
            <svg viewBox="0 0 64 64" aria-hidden>
              <circle cx="32" cy="32" r="27" className="sp-speed__track" />
              <circle cx="32" cy="32" r="27" className="sp-speed__arc" />
            </svg>
            <b>90+</b>
            <small>{copy?.speed_label ?? "phone speed target"}</small>
          </div>
          {badges.map((b, i) => (
            <div key={b.label} className="sp-badge sp-pop" style={d(0.7 + i * 0.15)}>
              <i className={b.icon} aria-hidden />
              {b.label}
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

const PROFILE_STATS = [
  { icon: "bi-telephone-inbound", label: "Calls" },
  { icon: "bi-signpost-split", label: "Directions" },
  { icon: "bi-cursor", label: "Website taps" },
];

function ProfileVisual({ clientName, copy }: { clientName: string; copy?: StoryVisualCopy["profile"] }) {
  const stats = copy?.stats ?? PROFILE_STATS;
  return (
    <Frame
      kind="profile"
      caption={copy?.caption ?? "Illustration. The stars and reviews will be the ones your clients leave."}
    >
      <div className="sp-map" aria-hidden>
        <i className="sp-map__road sp-map__road--a" />
        <i className="sp-map__road sp-map__road--b" />
        <i className="sp-map__road sp-map__road--c" />
        <span className="sp-map__pin">
          <i className="bi-geo-alt-fill" />
        </span>
        <span className="sp-map__ring" />
      </div>
      <div className="sp-vis__main">
        <div className="sp-gcard sp-pop" style={d(0.2)}>
          <b>{copy?.name ?? clientName}</b>
          <div className="sp-gcard__row">
            <Stars at={0.7} />
            <small>{copy?.subtitle ?? "Low voltage contractor, Cocoa FL"}</small>
          </div>
          <div className="sp-gcard__actions">
            <span>
              <i className="bi-telephone-fill" /> Call
            </span>
            <span>
              <i className="bi-signpost-2-fill" /> Directions
            </span>
            <span>
              <i className="bi-globe2" /> Website
            </span>
          </div>
          <div className="sp-gcard__stats">
            {stats.map((st) => (
              <span key={st.label}>
                <i className={st.icon} aria-hidden /> {st.label}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="sp-vis__side">
        <div className="sp-review sp-pop" style={d(0.9)}>
          <Stars at={1.2} />
          <i className="sp-skel" style={{ width: "88%" }} />
          <i className="sp-skel" style={{ width: "62%" }} />
        </div>
        <div className="sp-review sp-review--b sp-pop" style={d(1.2)}>
          <Stars at={1.5} />
          <i className="sp-skel" style={{ width: "74%" }} />
          <i className="sp-skel" style={{ width: "90%" }} />
        </div>
        <div className="sp-review sp-pop" style={d(1.5)}>
          <Stars at={1.8} />
          <i className="sp-skel" style={{ width: "80%" }} />
          <i className="sp-skel" style={{ width: "54%" }} />
        </div>
      </div>
    </Frame>
  );
}

const AD_CHIPS = [
  { icon: "bi-cash-coin", label: "You pay per lead, not per click" },
  { icon: "bi-sliders", label: "You set the budget" },
  { icon: "bi-clock", label: "Runs only when you can answer" },
];

function AdsVisual({ clientName, copy }: { clientName: string; copy?: StoryVisualCopy["ads"] }) {
  const chips = copy?.chips ?? AD_CHIPS;
  return (
    <Frame kind="ads" caption={copy?.caption ?? "Illustration of a Local Services Ad. Google decides the final look."}>
      <div className="sp-search sp-pop" style={d(0)}>
        <i className="bi-search" />
        <span className="sp-typed">{copy?.query ?? "security camera installation near me"}</span>
      </div>
      <div className="sp-adrow">
        <div className="sp-ad sp-pop" style={d(2)}>
          <div className="sp-ad__top">
            <span className="sp-ad__check">
              <i className="bi-patch-check-fill" />
            </span>
            <div>
              <b>{copy?.name ?? clientName}</b>
              <small>{copy?.checked ?? "Checked by Google: license, insurance, owner"}</small>
            </div>
          </div>
          <div className="sp-ad__row">
            <Stars at={2.4} />
            <small>{copy?.areas ?? "Cocoa, Rockledge, Merritt Island, Viera"}</small>
          </div>
          <div className="sp-ad__call">
            <span className="sp-ad__pulse" />
            <span className="sp-ad__pulse sp-ad__pulse--2" />
            <i className="bi-telephone-fill" /> Call
          </div>
        </div>
        <div className="sp-ad sp-ad--ghost sp-pop" style={d(2.2)}>
          <i className="sp-skel" style={{ width: "56%" }} />
          <i className="sp-skel sp-skel--thin" style={{ width: "80%" }} />
          <i className="sp-skel sp-skel--thin" style={{ width: "64%" }} />
        </div>
        <div className="sp-ad sp-ad--ghost sp-pop" style={d(2.35)}>
          <i className="sp-skel" style={{ width: "48%" }} />
          <i className="sp-skel sp-skel--thin" style={{ width: "72%" }} />
          <i className="sp-skel sp-skel--thin" style={{ width: "58%" }} />
        </div>
      </div>
      <div className="sp-chiprow">
        {chips.map((c, i) => (
          <span key={c.label} className={`sp-chip ${i > 0 ? "sp-chip--plain" : ""} sp-pop`} style={d(2.6 + i * 0.15)}>
            <i className={c.icon} aria-hidden /> {c.label}
          </span>
        ))}
      </div>
    </Frame>
  );
}

function SeoVisual({ clientName, copy }: { clientName: string; copy?: StoryVisualCopy["seo"] }) {
  return (
    <Frame
      kind="seo"
      caption={copy?.caption ?? "Illustration of the goal. Rankings are earned over months, and I report them monthly."}
    >
      <div className="sp-vis__main">
        <div className="sp-search sp-pop" style={d(0)}>
          <i className="bi-search" />
          <span>{copy?.query ?? "home theater installation"}</span>
        </div>
        <ol className="sp-serp sp-pop" style={d(0.2)}>
          {[0, 1, 2].map((i) => (
            <li key={i} className={`sp-serp__row sp-serp__row--${i}`}>
              <em className={i > 0 ? "sp-serp__roll" : undefined}>
                <span>{i + 1}</span>
                {i > 0 && <span>{i + 2}</span>}
              </em>
              <span>
                <i className="sp-skel" style={{ width: `${[58, 44, 66][i]}%` }} />
                <i className="sp-skel sp-skel--thin" style={{ width: `${[82, 74, 60][i]}%` }} />
              </span>
            </li>
          ))}
          <li className="sp-serp__row sp-serp__row--you">
            <em className="sp-serp__roll sp-serp__rank">
              <span>4</span>
              <span>2</span>
            </em>
            <span>
              <b>{copy?.title ?? `${clientName}: Home Theater Installation`}</b>
              <small>{copy?.sub ?? "Real projects, package prices, licensed and insured"}</small>
            </span>
          </li>
        </ol>
      </div>
      <div className="sp-vis__side">
        <div className="sp-chart sp-pop" style={d(0.5)}>
          <p>
            <i className="bi-graph-up-arrow" aria-hidden /> Position over time
          </p>
          <svg viewBox="0 0 240 130" aria-hidden>
            <g className="sp-chart__grid">
              <line x1="0" y1="20" x2="240" y2="20" />
              <line x1="0" y1="55" x2="240" y2="55" />
              <line x1="0" y1="90" x2="240" y2="90" />
              <line x1="0" y1="125" x2="240" y2="125" />
            </g>
            <path className="sp-chart__line" d="M6 116 C 40 114, 58 104, 84 92 S 128 64, 156 46 S 206 22, 234 16" />
            <circle className="sp-chart__dot" cx="234" cy="16" r="5" />
          </svg>
          <div className="sp-chart__x">
            <span>Month 1</span>
            <span>Month 3</span>
            <span>Month 6</span>
          </div>
        </div>
      </div>
    </Frame>
  );
}

function AiVisual({ clientName, copy }: { clientName: string; copy?: StoryVisualCopy["ai"] }) {
  const engines = copy?.engines ?? ["ChatGPT", "Gemini", "Grok", "Claude"];
  return (
    <Frame
      kind="ai"
      caption={copy?.caption ?? "Illustration of the goal. Nobody controls an AI answer, so I measure it monthly."}
    >
      <div className="sp-vis__main">
        <div className="sp-chat sp-chat--q sp-pop" style={d(0)}>
          {copy?.question ?? "Who installs security cameras near Cocoa, FL?"}
        </div>
        <div className="sp-chat sp-chat--dots sp-pop" style={d(0.5)} aria-hidden>
          <i />
          <i />
          <i />
        </div>
        <div className="sp-chat sp-chat--a sp-pop" style={d(2.4)}>
          <p>
            <i className="bi-stars" aria-hidden /> {copy?.lead ?? "A few licensed options in the area:"}
          </p>
          <p className="sp-chat__you">
            <i className="bi-check-circle-fill" /> <b>{copy?.name ?? clientName}</b>
            {copy?.you ?? ", a low voltage contractor in Cocoa with published package pricing"}
          </p>
          <i className="sp-skel" style={{ width: "84%" }} />
          <i className="sp-skel" style={{ width: "66%" }} />
        </div>
      </div>
      <div className="sp-vis__side">
        <div className="sp-engines sp-pop" style={d(2.8)}>
          <p>
            <i className="bi-clipboard-check" aria-hidden /> Monthly check: are you named?
          </p>
          {engines.map((e, i) => (
            <div key={e} className="sp-engine">
              <span>{e}</span>
              <i className="bi-check-circle-fill" style={{ animationDelay: `${3.3 + i * 0.25}s` }} />
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

const SOCIAL_WEEK = [
  { day: "Mon", label: "Photo", icon: "bi-image" },
  { day: "Wed", label: "Short video", icon: "bi-play-btn" },
  { day: "Fri", label: "Review", icon: "bi-chat-quote" },
];
const SOCIAL_CHIPS = [
  { icon: "bi-check2-circle", label: "You approve before it posts" },
  { icon: "bi-camera", label: "Your own photos" },
];

function SocialVisual({ clientName, copy }: { clientName: string; copy?: StoryVisualCopy["social"] }) {
  const pages = copy?.pages ?? [
    { name: clientName, handle: "Facebook and Instagram", post: "This week's finished job", tag: "Photo" },
  ];
  const week = copy?.week ?? SOCIAL_WEEK;
  const chips = copy?.chips ?? SOCIAL_CHIPS;
  return (
    <Frame kind="social" caption={copy?.caption ?? "Illustration. The posts will be your own photos and your own words."}>
      <div className="sp-vis__main sp-posts">
        {pages.map((p, i) => (
          <div key={p.name} className="sp-post sp-pop" style={d(i * 0.35)}>
            <div className="sp-post__top">
              {p.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.logo} alt="" className="sp-post__logo" />
              ) : (
                <span className="sp-post__logo sp-post__logo--blank" aria-hidden>
                  <i className="bi-person-fill" />
                </span>
              )}
              <div>
                <b>{p.name}</b>
                <small>{p.handle}</small>
              </div>
            </div>
            <div className={`sp-post__img sp-post__img--${i % 2}`} aria-hidden>
              <span>{p.tag}</span>
            </div>
            <p className="sp-post__text">{p.post}</p>
            <div className="sp-post__row" aria-hidden>
              <span className="sp-post__heart">
                <i className="bi-heart-fill" style={{ animationDelay: `${1.2 + i * 0.4}s` }} />
              </span>
              <i className="bi-chat" />
              <i className="bi-send" />
            </div>
          </div>
        ))}
      </div>
      <div className="sp-vis__side">
        <div className="sp-week sp-pop" style={d(0.9)}>
          <p>
            <i className="bi-calendar3" aria-hidden /> A normal week, per brand
          </p>
          {week.map((w, i) => (
            <div key={w.day} className="sp-week__row">
              <em>{w.day}</em>
              <span>
                <i className={w.icon} aria-hidden /> {w.label}
              </span>
              <i className="bi-check-circle-fill sp-week__ok" style={{ animationDelay: `${1.5 + i * 0.25}s` }} />
            </div>
          ))}
        </div>
        <div className="sp-chiprow sp-chiprow--stack">
          {chips.map((c, i) => (
            <span key={c.label} className={`sp-chip ${i > 0 ? "sp-chip--plain" : ""} sp-pop`} style={d(2.2 + i * 0.15)}>
              <i className={c.icon} aria-hidden /> {c.label}
            </span>
          ))}
        </div>
      </div>
    </Frame>
  );
}

export default function ServiceVisual({
  visual,
  clientName,
  copy,
}: {
  visual: StoryVisual;
  clientName: string;
  copy?: StoryVisualCopy;
}) {
  switch (visual) {
    case "website":
      return <WebsiteVisual clientName={clientName} copy={copy?.website} />;
    case "profile":
      return <ProfileVisual clientName={clientName} copy={copy?.profile} />;
    case "ads":
      return <AdsVisual clientName={clientName} copy={copy?.ads} />;
    case "seo":
      return <SeoVisual clientName={clientName} copy={copy?.seo} />;
    case "ai":
      return <AiVisual clientName={clientName} copy={copy?.ai} />;
    case "social":
      return <SocialVisual clientName={clientName} copy={copy?.social} />;
  }
}
