"use client";

import { about, beer, contact, liveEvents, music } from "@/data/site";

export function MusicSection() {
  const thumb = `https://i.ytimg.com/vi/${music.youtubeId}/maxresdefault.jpg`;
  const youtubeWatch = `https://www.youtube.com/watch?v=${music.youtubeId}`;
  const spotify = `https://open.spotify.com/artist/${music.artistIdSpotify}`;

  return (
    <section className="scene scene--music" id="music">
      <div className="scene__stage">
        <div className="scene__media" aria-hidden>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="scene__media-img" src={thumb} alt="" />
        </div>
        <p className="scene__label">Music</p>
        <div className="music-clip-wrap">
          <h2 className="music-clip" style={{ backgroundImage: `url(${thumb})` }}>
            Midnight
            <br />
            Toast
          </h2>
        </div>
        <a className="play play--scene" href={youtubeWatch} target="_blank" rel="noopener noreferrer">
          <span className="play__icon" />
          Play
        </a>
        <div className="scene__copy">
          <p className="scene__kicker">{music.featured.title}</p>
          <p className="scene__body">{music.featured.description}</p>
          <div className="text-links">
            <a href={spotify} target="_blank" rel="noopener noreferrer">
              Spotify
            </a>
            <a href={music.appleMusic} target="_blank" rel="noopener noreferrer">
              Apple Music
            </a>
            <a href={music.tunecore} target="_blank" rel="noopener noreferrer">
              TuneCore
            </a>
            <a href={music.youtubeChannel} target="_blank" rel="noopener noreferrer">
              YouTube
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BeerSection() {
  return (
    <section className="block block--beer" id="beer">
      <p className="block__overflow" aria-hidden>
        B.H.B. IPA SIGNATURE BEER ISHINOMAKI HOPS B.H.B. IPA
      </p>
      <div className="block__head">
        <p className="block__label">Beer</p>
        <h2 className="block__ttl">BHB Signature Beer</h2>
        <p className="block__lead">{beer.lead}</p>
        <div className="beer-logos">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/booze_logo02.svg" alt="Booze Hands Brewing" />
          <span>×</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/ishinomaki_logo.png" alt="石巻ホップワークス" />
        </div>
      </div>
      <div className="split split--beer">
        <div className="split__col">
          <div className="beer-shot-wrap">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="beer-shot" src="/images/bhb-beer.jpg" alt="B.H.B. IPA" />
          </div>
        </div>
        <div className="split__col">
          <h3 className="beer-name">{beer.name}</h3>
          <dl className="specs">
            {beer.specs.map((spec) => (
              <div key={spec.label} className="specs__row">
                <dt>{spec.label}</dt>
                <dd>{spec.value}</dd>
              </div>
            ))}
          </dl>
          <p className="split__sub">Tasting Notes</p>
          <ul className="notes">
            {beer.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function LiveSection() {
  const event = liveEvents[0];

  return (
    <section className="block block--live" id="live">
      <p className="block__overflow" aria-hidden>
        {event.date} LIVE SHOWS {event.date}
      </p>
      <div className="block__head">
        <p className="block__label">Live</p>
        <h2 className="block__ttl">Live Shows</h2>
      </div>
      <article className="show">
        <p className="show__date">{event.dateLabel}</p>
        <h3 className="show__ttl">{event.title}</h3>
        <p className="show__tag">{event.tagline}</p>
        <p className="show__meta">
          {event.venue}
          <br />
          {event.time}
          <br />
          {event.price}
        </p>
        <p className="split__sub">-act-</p>
        <ul className="acts">
          {event.acts.map((act) => (
            <li key={act}>{act}</li>
          ))}
        </ul>
        <p className="show__info">{event.info}</p>
        <a className="btn" href={event.link} target="_blank" rel="noopener noreferrer">
          Event info
        </a>
      </article>
    </section>
  );
}

export function AboutSection() {
  return (
    <section className="scene scene--about" id="about">
      <div className="scene__stage">
        <div className="about-frames" aria-hidden>
          <figure className="about-frame about-frame--a">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/bhb-beer.jpg" alt="" />
          </figure>
          <figure className="about-frame about-frame--b">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/bhb-beer.jpg" alt="" />
          </figure>
          <figure className="about-frame about-frame--c">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/sec_logo01.svg" alt="" />
          </figure>
        </div>
        <p className="scene__label">About</p>
        <h2 className="about-title">
          Soul
          <br />
          &amp; R&amp;B
          <br />
          Craft
          <br />
          Beer
        </h2>
        <div className="scene__copy scene__copy--about">
          <p className="scene__body">{about.body}</p>
          <p className="about-tag">
            {about.tagline}
            <br />
            {about.taglineJa}
          </p>
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section className="block block--contact" id="contact">
      <p className="block__overflow" aria-hidden>
        CONTACT &amp; LINKS CONTACT &amp; LINKS
      </p>
      <p className="block__label">Contact</p>
      <h2 className="block__ttl">Contact &amp; Links</h2>
      <a className="contact-mail" href={`mailto:${contact.email}`}>
        {contact.email}
      </a>
      <a className="btn" href={contact.form} target="_blank" rel="noopener noreferrer">
        Contact us
      </a>
      <div className="text-links">
        <a href={contact.instagram} target="_blank" rel="noopener noreferrer">
          Instagram
        </a>
        <a href={contact.youtube} target="_blank" rel="noopener noreferrer">
          YouTube
        </a>
        <a href={contact.x} target="_blank" rel="noopener noreferrer">
          X
        </a>
      </div>
      <p className="copy">© {new Date().getFullYear()} Booze Hands Brewing. All rights reserved.</p>
    </section>
  );
}
