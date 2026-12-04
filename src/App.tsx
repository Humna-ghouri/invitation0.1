import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, CalendarPlus, Download, MapPin, Volume2, VolumeX } from 'lucide-react';
import { softMusic } from './utils/softMusic';

const INVITATION = {
  title: 'Muu Mehtha',
  date: 'Sunday, 13th December 2026',
  time: '6:00 PM',
  mapQuery: '1107 Main Road PIB Colony Karachi',
  eventTime: '2026-12-13T18:00:00+05:00',
  googleCalendarUrl:
    'https://calendar.google.com/calendar/render?action=TEMPLATE&text=Muu+Mehtha+Ceremony&dates=20261213T130000Z%2F20261213T160000Z&details=Join+us+to+celebrate+the+Muu+Mehtha+Ceremony+of+our+beloved+daughter.+Sunday%2C+13th+December+2026+at+6%3A00+PM.&location=1107+Main+Road%2C+PIB+Colony%2C+Karachi',
};

interface CountdownState {
  d: string;
  h: string;
  m: string;
  s: string;
}

const pad2 = (n: number) => String(n).padStart(2, '0');

function computeCountdown(targetMs: number): CountdownState {
  const diff = Math.max(0, Math.floor((targetMs - Date.now()) / 1000));
  return {
    d: String(Math.floor(diff / 86400)),
    h: pad2(Math.floor((diff % 86400) / 3600)),
    m: pad2(Math.floor((diff % 3600) / 60)),
    s: pad2(diff % 60),
  };
}

export default function App() {
  const [introOpen, setIntroOpen] = useState(false);
  const [introGone, setIntroGone] = useState(false);
  const [opened, setOpened] = useState(false);
  const [showFx, setShowFx] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [calOpen, setCalOpen] = useState(false);

  const targetMs = useMemo(() => new Date(INVITATION.eventTime).getTime(), []);
  const [countdown, setCountdown] = useState<CountdownState>(() => computeCountdown(targetMs));
  const cardRef = useRef<HTMLElement>(null);

  // Deterministic floating petals and gold dust particles
  const petals = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        left: `${((i * 37 + 11) % 94) + 3}%`,
        animationDuration: `${11 + ((i * 5) % 8)}s`,
        animationDelay: `${((i * 2.3) % 7).toFixed(2)}s`,
        opacity: 0.48 + ((i * 3) % 4) * 0.1,
      })),
    []
  );

  const dust = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => {
        const size = `${2 + (i % 4)}px`;
        return {
          left: `${((i * 43 + 7) % 94) + 3}%`,
          top: `${((i * 29 + 13) % 90) + 5}%`,
          width: size,
          height: size,
          animationDelay: `${((i * 1.1) % 4).toFixed(2)}s`,
        };
      }),
    []
  );

  const sparks = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => {
        const angle = (i / 16) * 6.283;
        const dist = 90 + (i % 4) * 42;
        return {
          x: `${Math.cos(angle) * dist}px`,
          y: `${Math.sin(angle) * dist}px`,
        };
      }),
    []
  );

  useEffect(() => {
    if (!opened) {
      document.body.classList.add('lock');
      document.body.classList.remove('opened');
    } else {
      document.body.classList.remove('lock');
      document.body.classList.add('opened');
    }
    return () => {
      document.body.classList.remove('lock', 'opened');
    };
  }, [opened]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(computeCountdown(targetMs));
    }, 1000);
    return () => window.clearInterval(id);
  }, [targetMs]);

  useEffect(() => {
    const container = cardRef.current;
    if (!container) return;
    const targets = container.querySelectorAll('.rv');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      softMusic.stop();
    };
  }, []);

  const handleOpen = () => {
    if (introOpen) return;
    setIntroOpen(true);
    softMusic.start();
    setMusicOn(true);
    window.setTimeout(() => {
      setOpened(true);
    }, 450);
    window.setTimeout(() => {
      setShowFx(true);
    }, 1300);
    window.setTimeout(() => {
      setIntroGone(true);
    }, 1900);
  };

  const handleToggleMusic = () => {
    const nowPlaying = softMusic.toggle();
    setMusicOn(nowPlaying);
  };

  const handleDownloadIcs = () => {
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Muu Mehtha Ceremony//Invitation//EN',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      'UID:muu-mehtha-ceremony-20261213@invitation',
      'DTSTAMP:20261203T120000Z',
      'DTSTART:20261213T130000Z',
      'DTEND:20261213T160000Z',
      'SUMMARY:Muu Mehtha Ceremony',
      'DESCRIPTION:Join us to celebrate the Muu Mehtha Ceremony of our beloved daughter.',
      'LOCATION:1107 Main Road\\, PIB Colony\\, Karachi',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'muu-mehtha-ceremony.ics';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <>
      {!introGone && (
        <div id="intro" className={introOpen ? 'open' : undefined}>
          <div className="bg" />
          <div className="cover" id="cover">
            <div className="half l" />
            <div className="half r" />
            {introOpen && (
              <>
                <div className="ring" />
                {sparks.map((s, idx) => (
                  <i
                    key={idx}
                    className="spark"
                    style={{ '--x': s.x, '--y': s.y } as React.CSSProperties}
                  />
                ))}
              </>
            )}
          </div>
          <button
            type="button"
            className="tap"
            id="tap"
            onClick={handleOpen}
            aria-label="Tap to open the invitation"
          />
        </div>
      )}

      {opened && (
        <button
          type="button"
          className="music-btn"
          onClick={handleToggleMusic}
          aria-label={musicOn ? 'Mute soft background music' : 'Play soft background music'}
          title={musicOn ? 'Pause music' : 'Play soft music'}
        >
          {musicOn ? <Volume2 size={18} /> : <VolumeX size={18} />}
        </button>
      )}

      {showFx && (
        <div id="fx" aria-hidden="true">
          {petals.map((p, idx) => (
            <i key={`p-${idx}`} className="petal" style={p} />
          ))}
          {dust.map((d, idx) => (
            <i key={`d-${idx}`} className="dust" style={d} />
          ))}
        </div>
      )}

      <div className="wrap">
        <main className="card" ref={cardRef}>
          <section>
            <p className="bism rv" lang="ar" dir="rtl">
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </p>
            <p className="bism-sub rv">
              In the Name of Allah, the Most Merciful, the Most Compassionate
            </p>
            <i className="orn rv" />
            <p className="rv">With the blessings of Allah Almighty,</p>
            <p className="rv">
              Some moments become even more beautiful when shared with the people we hold dear.
            </p>
            <p className="rv">
              With immense happiness and gratitude, our family warmly invites you to join us for a
              special celebration as we gather to celebrate the Muu Mehtha Ceremony of our beloved{' '}
              <b>daughter</b>.
            </p>
          </section>

          <section>
            <h2 className="script gold rv" style={{ fontSize: '11.8cqw' }}>
              {INVITATION.title}
            </h2>
            <p className="sm rv">A SWEET CELEBRATION OF LOVE &amp; BLESSINGS</p>
            <p className="rv">
              As we mark this beautiful occasion, we pray that Allah fills her life with endless
              happiness, barakah, good health and countless beautiful moments.
            </p>
          </section>

          <section>
            <div className="row rv">
              <p className="sm">DATE &amp; TIME</p>
              <strong>
                {INVITATION.date}
                <br />
                At {INVITATION.time}
              </strong>
            </div>
            <div className="row rv">
              <p className="sm">VENUE</p>
              <a
                className="btn"
                target="_blank"
                rel="noopener noreferrer"
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  INVITATION.mapQuery
                )}`}
              >
                <span className="btn-badge" aria-hidden="true">
                  <MapPin />
                </span>
                <span>Open in Google</span>
                <ArrowUpRight className="btn-arrow" aria-hidden="true" />
              </a>
            </div>
            <i className="orn rv" />
            <p className="rv">
              Your presence will add warmth to our celebration and make this cherished occasion even
              more memorable.
            </p>
          </section>

          <section>
            <p className="sm rv">COUNTING DOWN TO</p>
            <div className="count rv" aria-live="off">
              <div>
                <b id="cd-d">{countdown.d}</b>
                <span>DAYS</span>
              </div>
              <div>
                <b id="cd-h">{countdown.h}</b>
                <span>HOURS</span>
              </div>
              <div>
                <b id="cd-m">{countdown.m}</b>
                <span>MIN</span>
              </div>
              <div>
                <b id="cd-s">{countdown.s}</b>
                <span>SEC</span>
              </div>
            </div>
            <div className="cal-wrap rv">
              <button
                type="button"
                className="btn"
                onClick={() => setCalOpen((prev) => !prev)}
                aria-expanded={calOpen}
              >
                <span className="btn-badge" aria-hidden="true">
                  <CalendarPlus />
                </span>
                <span>Add to Calendar</span>
                <ArrowUpRight className="btn-arrow" aria-hidden="true" />
              </button>
              {calOpen && (
                <div className="cal-menu">
                  <a
                    className="cal-opt"
                    href={INVITATION.googleCalendarUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <CalendarPlus aria-hidden="true" />
                    <span>Google Calendar</span>
                  </a>
                  <button type="button" className="cal-opt" onClick={handleDownloadIcs}>
                    <Download aria-hidden="true" />
                    <span>Apple / Outlook (.ics)</span>
                  </button>
                </div>
              )}
            </div>
          </section>

          <section>
            <p className="sm rv">A PRAYER FROM OUR HEARTS</p>
            <p className="bism rv" lang="ar" dir="rtl" style={{ marginTop: '1.5cqw' }}>
              اللَّهُمَّ بَارِكْ لَهَا وَاحْفَظْهَا وَأَسْعِدْ قَلْبَهَا
            </p>
            <p className="rv">
              <em>O Allah, bless her, protect her and fill her heart with happiness.</em>
            </p>
            <p className="rv">
              May Allah bless this beautiful occasion, surround our family with His mercy, and
              grant us countless reasons to smile and be grateful.
            </p>
          </section>

          <section className="last">
            <p className="bism rv" lang="ar" dir="rtl">
              جَزَاكُمُ اللَّهُ خَيْرًا
            </p>
            <p className="rv">May Allah reward you with goodness for sharing our happiness.</p>
            <p className="rv" style={{ marginTop: '3cqw' }}>
              <strong>With love &amp; duas,</strong>
              <br />
              <em className="script" style={{ fontSize: '8.4cqw' }}>
                Our Family
              </em>
            </p>
          </section>
        </main>
      </div>
    </>
  );
}
