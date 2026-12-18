import { useCallback, useMemo, useRef, useState } from 'react';
import { NavContext } from './NavContext.jsx';
import Nav from './components/Nav.jsx';
import Modal from './components/Modal.jsx';
import Intro from './components/Intro.jsx';
import SvgDefs from './components/SvgDefs.jsx';
import { SECTIONS } from './pages/Pages.jsx';
import { YRS } from './data/content.js';

// page order determines the direction of click-driven transitions
const ORDER = ['home2', 'home', 'about', 'events', 'team', 'community', 'blog', 'calendar', 'contact'];

export default function App() {
  const [cur, setCur] = useState('home2');
  const [cls, setCls] = useState({ home2: 'under' }); // transition class per page id
  const [introDone, setIntroDone] = useState(false);
  const [modal, setModal] = useState(null);
  const [tl, setTl] = useState({ cat: '', sel: -1, year: null }); // events timeline
  const [teamTl, setTeamTl] = useState({ sel: -1 });
  const [teamYear, setTeamYear] = useState(YRS[0]);
  const [sub, setSub] = useState(null); // opened sub-event {title, pdfUrl, ...}
  const [mem, setMem] = useState({ kind: 'ACM', sel: -1, year: YRS[0] }); // members timeline (ACM / ACMW)
  const [eventGroup, setEventGroup] = useState(null);

  const curRef = useRef('home2');
  const busy = useRef(true); // locked while the intro plays

  /* ---- page turning ---- */
  const go = useCallback((id, mode) => {
    if (busy.current || id === curRef.current) return;
    busy.current = true;
    const a = curRef.current,
      b = id;
    const fwd = mode === 'back' ? false : mode === 'open' || ORDER.indexOf(id) >= ORDER.indexOf(a) || !ORDER.includes(id) || !ORDER.includes(a);
    const el = document.getElementById(b);
    if (el) el.scrollTop = 0;
    if (mode === 'open') setCls({ [b]: 'on open', [a]: 'under' });
    else if (fwd) setCls({ [b]: 'rise', [a]: 'turn' });
    else setCls({ [a]: 'under', [b]: 'turnb' });
    setTimeout(() => {
      setCls({ [b]: 'on' + (fwd ? '' : ' noanim') });
      curRef.current = id;
      setCur(id);
      busy.current = false;
    }, mode === 'open' ? 300 : 320);
  }, []);

  const open_ = useCallback((id) => go(id, 'open'), [go]);
  const openEventGroup = useCallback(
    (group) => {
      setEventGroup(group);
      go('events');
    },
    [go]
  );

  /* ---- timelines ---- */
  const openTL = useCallback(
    (cat) => {
      setTl({ cat, sel: -1, year: null });
      go('timeline', 'open');
    },
    [go]
  );
  const pick = useCallback(
    (i) => {
      if (i < 0) return setTl((t) => ({ ...t, sel: -1 }));
      setTl((t) => ({ ...t, sel: i, year: YRS[i] }));
      go('year', 'open');
    },
    [go]
  );
  const pickTeam = useCallback(
    (i) => {
      if (i < 0) return setTeamTl({ sel: -1 });
      setTeamTl({ sel: i });
      setTeamYear(YRS[i]);
      go('tyear', 'open');
    },
    [go]
  );
  const openTeamTL = useCallback(() => {
    setTeamTl({ sel: -1 });
    go('teamtl', 'open');
  }, [go]);

  const openSub = useCallback(
    (s) => {
      setSub(s);
      go('subevent', 'open');
    },
    [go]
  );
  const openMemberTL = useCallback(
    (kind) => {
      setMem({ kind, sel: -1, year: YRS[0] });
      go('memtl', 'open');
    },
    [go]
  );
  const pickMember = useCallback(
    (i) => {
      if (i < 0) return setMem((m) => ({ ...m, sel: -1 }));
      setMem((m) => ({ ...m, sel: i, year: YRS[i] }));
      go('memyear', 'open');
    },
    [go]
  );

  /* ---- intro hand-off ---- */
  const onIntroTurn = useCallback(() => {
    setCls({ home2: 'rise' });
    setTimeout(() => setCls({ home2: 'on' }), 640);
  }, []);
  const onIntroDone = useCallback(() => {
    setIntroDone(true);
    busy.current = false;
  }, []);

  const value = useMemo(
    () => ({
      cur, cls, go, open_, openEventGroup, eventGroup, setEventGroup, openTL, pick, pickTeam, openTeamTL, openMemberTL, pickMember, openSub,
      tl, teamTl, teamYear, mem, sub,
      modal,
      showModal: (title, text) => setModal({ title, text }),
      closeModal: () => setModal(null),
    }),
    [cur, cls, go, open_, openEventGroup, eventGroup, openTL, pick, pickTeam, openTeamTL, openMemberTL, pickMember, openSub, tl, teamTl, teamYear, mem, sub, modal]
  );

  return (
    <NavContext.Provider value={value}>
      <SvgDefs />
      {!introDone && <Intro onTurn={onIntroTurn} onDone={onIntroDone} />}
      <Nav />
      <div id="book">
        {SECTIONS.map((Section, i) => (
          <Section key={i} />
        ))}
      </div>
      <Modal />
    </NavContext.Provider>
  );
}
