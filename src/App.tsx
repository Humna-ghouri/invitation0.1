import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  CalendarPlus,
  ChevronDown,
  Download,
  MapPin,
  MessageCircle,
  Phone,
  PhoneCall,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { softMusic } from './utils/softMusic';

const INVITATION = {
  title: 'Muu Mehtha',
  date: 'Sunday, 13th December 2026',
  time: '6:00 PM',
  mapQuery: '1107 Main Road PIB Colony Karachi',
  eventTime: '2026-12-13T18:00:00+05:00',
  googleCalendarUrl:
    'https://calendar.google.com/calendar/render?action=TEMPLATE&text=Muu+Mehtha+Ceremony&dates=20261213T130000Z%2F20261213T160000Z&details=Join+us+to+celebrate+the+Muu+Mehtha+Ceremony+of+our+beloved+daughter.+Sunday%2C+13th+December+2026+at+6%3A00+PM.&location=1107+Main+Road%2C+PIB+Colony%2C+Karachi',
  whatsappUrl:
    'https://wa.me/923390270795?text=Assalamu%20Alaikum!%20Warmest%20duas%20and%20blessings%20for%20the%20Muu%20Mehtha%20Ceremony%20%F0%9F%92%90',
  callUrl: 'tel:+923390270795',
  altCallUrl: 'tel:+923122285509',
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

function BotanicalPiece({ variant }: { variant: number }) {
  // 0: Cupped watercolor peach rose petal with soft cleft & delicate veins
  if (variant === 0) {
    return (
      <svg viewBox="0 0 28 32" fill="none">
        <path
          d="M14 29C9 25 3 18 3.5 10.5C4 5 8.8 2.2 12.6 4.2C13.6 4.7 14.4 4.7 15.4 4.2C19.2 2.2 24 5 24.5 10.5C25 18 19 25 14 29Z"
          fill="#f4bfa9"
          fillOpacity="0.88"
          stroke="#d98f76"
          strokeOpacity="0.34"
          strokeWidth="0.6"
        />
        <path
          d="M14 27C10.4 23.2 6.8 17.5 7.2 11.4C7.5 7.4 10.4 5.5 12.8 6.8C13.6 7.2 14.4 7.2 15.2 6.8C17.6 5.5 20.5 7.4 20.8 11.4C21.2 17.5 17.6 23.2 14 27Z"
          fill="#fff0e4"
          fillOpacity="0.58"
        />
        <path
          d="M14 27C13.8 20 12.5 13.5 9.8 8.2M14 27C14.5 19.5 16 13.5 18.5 8.5"
          stroke="#d3876e"
          strokeOpacity="0.24"
          strokeWidth="0.55"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  // 1: Dual-shaded sage botanical leaf with tiny stem & natural midrib + lateral veins
  if (variant === 1) {
    return (
      <svg viewBox="0 0 24 36" fill="none">
        <path
          d="M12 2.5C6.5 9.5 3.8 18 5.8 25.5C7 29.6 9.5 31.8 12 32.5V2.5Z"
          fill="#a9b994"
          fillOpacity="0.86"
        />
        <path
          d="M12 2.5C17.5 9.5 20.2 18 18.2 25.5C17 29.6 14.5 31.8 12 32.5V2.5Z"
          fill="#879971"
          fillOpacity="0.84"
        />
        <path
          d="M12 2.5C6.5 9.5 3.8 18 5.8 25.5C7 29.6 9.5 31.8 12 32.5C14.5 31.8 17 29.6 18.2 25.5C20.2 18 17.5 9.5 12 2.5Z"
          stroke="#6f805b"
          strokeOpacity="0.35"
          strokeWidth="0.6"
        />
        <path
          d="M12 35V4.5M12 25L8 20.5M12 21L16 16.5M12 16.5L8.4 12.5M12 12.5L15.4 9"
          stroke="#f3f5ea"
          strokeOpacity="0.52"
          strokeWidth="0.65"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  // 2: Delicate 5-petal peach-cream blossom matching stationery corners
  return (
    <svg viewBox="0 0 28 28" fill="none">
      <g fillOpacity="0.88" stroke="#d89b84" strokeOpacity="0.28" strokeWidth="0.5">
        <ellipse cx="14" cy="7.2" rx="3.8" ry="5.5" fill="#fbe0d3" />
        <ellipse cx="20.4" cy="11.9" rx="3.8" ry="5.5" transform="rotate(72 20.4 11.9)" fill="#f8d2c1" />
        <ellipse cx="18" cy="19.5" rx="3.8" ry="5.5" transform="rotate(144 18 19.5)" fill="#fbe0d3" />
        <ellipse cx="10" cy="19.5" rx="3.8" ry="5.5" transform="rotate(-144 10 19.5)" fill="#f7cebc" />
        <ellipse cx="7.6" cy="11.9" rx="3.8" ry="5.5" transform="rotate(-72 7.6 11.9)" fill="#fbe2d6" />
      </g>
      <circle cx="14" cy="14" r="2.2" fill="#cfa253" fillOpacity="0.88" />
      <circle cx="13.4" cy="13.4" r="0.8" fill="#fff4d2" fillOpacity="0.85" />
    </svg>
  );
}

export default function App() {
  const [introOpen, setIntroOpen] = useState(false);
  const [introGone, setIntroGone] = useState(false);
  const [opened, setOpened] = useState(false);
  const [showFx, setShowFx] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [calOpen, setCalOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  const targetMs = useMemo(() => new Date(INVITATION.eventTime).getTime(), []);
  const [countdown, setCountdown] = useState<CountdownState>(() => computeCountdown(targetMs));
  const cardRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  // Deterministic floating petals and gold dust particles (lightweight for smooth 60fps scroll)
  const petals = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => ({
        variant: i % 3,
        style: {
          left: `${((i * 37 + 8) % 90) + 4}%`,
          animationDuration: `${12 + ((i * 5) % 8)}s`,
          animationDelay: `-${((i * 1.6) % 11).toFixed(2)}s`,
          opacity: 0.7 + (i % 3) * 0.06,
        },
      })),
    []
  );

  const dust = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => {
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
      document.documentElement.classList.add('lock');
      document.body.classList.add('lock');
      document.body.classList.remove('opened');
    } else {
      document.documentElement.classList.remove('lock');
      document.body.classList.remove('lock');
      document.body.classList.add('opened');
    }
    return () => {
      document.documentElement.classList.remove('lock');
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
    if (!opened) return;

    const onScroll = () => {
      if (window.scrollY > 36) {
        setHasScrolled(true);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    let io: IntersectionObserver | null = null;
    const timer = window.setTimeout(() => {
      const container = cardRef.current;
      if (!container) return;

      const allTargets = Array.from(container.querySelectorAll<HTMLElement>('.rv'));
      const foldLine = window.innerHeight * 0.88;
      let introIdx = 0;
      const belowFold: HTMLElement[] = [];

      allTargets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < foldLine) {
          el.style.setProperty('--rv-d', `${Math.min(introIdx * 150, 750)}ms`);
          el.classList.add('in');
          introIdx += 1;
        } else {
          belowFold.push(el);
        }
      });

      io = new IntersectionObserver(
        (entries) => {
          const ready = entries
            .filter(
              (entry) =>
                entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight * 0.94
            )
            .map((entry) => entry.target as HTMLElement)
            .sort((a, b) => allTargets.indexOf(a) - allTargets.indexOf(b));

          ready.forEach((el, idx) => {
            el.style.setProperty('--rv-d', `${Math.min(idx * 135, 520)}ms`);
            el.classList.add('in');
            io?.unobserve(el);
          });
        },
        { rootMargin: '0px 0px -6% 0px', threshold: 0.06 }
      );

      belowFold.forEach((el) => io?.observe(el));
    }, 90);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(timer);
      io?.disconnect();
    };
  }, [opened]);

  useEffect(() => {
    if (!contactOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (contactRef.current && !contactRef.current.contains(e.target as Node)) {
        setContactOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setContactOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [contactOpen]);

  useEffect(() => {
    softMusic.preload();
    ['/images/cover.webp', '/images/card-top.webp', '/images/card-mid.webp', '/images/card-bottom.webp'].forEach(
      (src) => {
        const img = new Image();
        img.src = src;
        if (typeof img.decode === 'function') {
          void img.decode().catch(() => {});
        }
      }
    );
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
    }, 280);
    window.setTimeout(() => {
      setIntroGone(true);
    }, 1350);
    window.setTimeout(() => {
      setShowFx(true);
    }, 1420);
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
            <div className="seal-glow" aria-hidden="true" />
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
        <>
          <div className="top-dock">
            <button
              type="button"
              className="music-btn"
              onClick={handleToggleMusic}
              aria-label={musicOn ? 'Mute soft background music' : 'Play soft background music'}
              title={musicOn ? 'Pause music' : 'Play soft music'}
            >
              {musicOn ? <Volume2 size={18} /> : <VolumeX size={18} />}
            </button>
            <div className="contact-wrap" ref={contactRef} aria-label="Family contact menu">
              <button
                type="button"
                className="contact-btn"
                onClick={() => setContactOpen((prev) => !prev)}
                aria-expanded={contactOpen}
                aria-haspopup="menu"
                aria-label={contactOpen ? 'Close contact options' : 'Open WhatsApp or Call options'}
                title="Contact Family"
              >
                {contactOpen ? <X size={18} /> : <Phone size={18} />}
              </button>
              {contactOpen && (
                <div className="contact-menu" role="menu">
                  <a
                    className="contact-item"
                    role="menuitem"
                    href={INVITATION.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setContactOpen(false)}
                  >
                    <span className="contact-item-badge" aria-hidden="true">
                      <MessageCircle size={13} />
                    </span>
                    <span>WhatsApp Wishes</span>
                  </a>
                  <a
                    className="contact-item"
                    role="menuitem"
                    href={INVITATION.callUrl}
                    onClick={() => setContactOpen(false)}
                  >
                    <span className="contact-item-badge" aria-hidden="true">
                      <Phone size={13} />
                    </span>
                    <span>Direct Call</span>
                  </a>
                  <a
                    className="contact-item"
                    role="menuitem"
                    href={INVITATION.altCallUrl}
                    onClick={() => setContactOpen(false)}
                  >
                    <span className="contact-item-badge" aria-hidden="true">
                      <PhoneCall size={13} />
                    </span>
                    <span>Alternate Call</span>
                  </a>
                </div>
              )}
            </div>
          </div>
          <div className={`scroll-hint${hasScrolled ? ' hide' : ''}`} aria-hidden="true">
            <span>Scroll</span>
            <ChevronDown size={16} strokeWidth={1.6} />
          </div>
        </>
      )}

      {showFx && (
        <div id="fx" aria-hidden="true">
          {petals.map((p, idx) => (
            <i key={`p-${idx}`} className="petal" style={p.style}>
              <BotanicalPiece variant={p.variant} />
            </i>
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
