import { useEffect, useState } from 'react';
import { useNav } from '../NavContext.jsx';

const ITEMS = [
  ['home home2', 'home2', 'Home'],
  ['about', 'about', 'About'],
  ['team teamtl tyear', 'team', 'Officers'],
  ['community memtl memyear', 'community', 'Community'],
];

export default function Nav() {
  const { cur, go, openEventGroup, eventGroup } = useNav();
  const [menuOpen, setMenuOpen] = useState(false);
  const [ddOpen, setDdOpen] = useState(false);
  const [eventsOpen, setEventsOpen] = useState(false);

  // close menus whenever the page changes
  useEffect(() => {
    setMenuOpen(false);
    setDdOpen(false);
    if (cur !== 'events') setEventsOpen(false);
  }, [cur]);

  const act = (p) => (p.split(' ').includes(cur) ? 'act' : undefined);

  return (
    <nav>
      <div className="logo" onClick={() => go('home2')}>
        <span className="alg"></span>ACM VVITU
      </div>
      <div className={'menu' + (menuOpen ? ' o' : '')} id="menu">
        {ITEMS.map(([p, target, label]) => (
          <a key={label} className={act(p)} onClick={() => go(target)}>{label}</a>
        ))}
        <span className={'dd' + (eventsOpen ? ' o' : '')}>
          <a
            className={act('events timeline year subevent')}
            aria-haspopup="true"
            aria-expanded={eventsOpen}
            onClick={() => {
              openEventGroup(null);
              setEventsOpen((open) => !open);
            }}
          >
            Events ▾
          </a>
          <div>
            <a
              className={cur === 'events' && eventGroup === 'public' ? 'act' : undefined}
              onClick={() => {
                openEventGroup('public');
                setEventsOpen(false);
                setMenuOpen(false);
              }}
            >
              Public
            </a>
            <a
              className={cur === 'events' && eventGroup === 'private' ? 'act' : undefined}
              onClick={() => {
                openEventGroup('private');
                setEventsOpen(false);
                setMenuOpen(false);
              }}
            >
              Private
            </a>
          </div>
        </span>
        <span className={'dd' + (ddOpen ? ' o' : '')} id="dd">
          <a onClick={() => setDdOpen((o) => !o)}>Explore ▾</a>
          <div>
            <a className={act('blog')} onClick={() => go('blog')}>Blog</a>
            <a className={act('calendar')} onClick={() => go('calendar')}>Calendar</a>
          </div>
        </span>
        <a className={act('contact')} onClick={() => go('contact')}>Contact</a>
      </div>
      <button className="btn" onClick={() => go('contact')}>Join Us →</button>
      <button id="ham" onClick={() => setMenuOpen((o) => !o)}>☰</button>
    </nav>
  );
}
