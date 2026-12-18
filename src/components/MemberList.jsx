
import { useNav } from '../NavContext.jsx';
import { YRS } from '../data/content.js';

export default function MemberList({ kind, year = YRS[0] }) {
  const { go } = useNav();
  const w = kind === 'ACMW';

  return (
    <>
      <button
        className="back rv"
        onClick={() => go('memtl', 'back')}
      >
        <span>←</span> Back to Timeline
      </button>

      <div
        className="mh"
        style={{
          display: 'grid',
          gridTemplateColumns: '260px 1fr',
          gap: 30,
          alignItems: 'center',
        }}
      >
        <div
          className="pol rv"
          style={{
            transform: 'rotate(-5deg)',
            '--i': 1,
          }}
        >
          <i
            style={{
              height: 170,
              ...(w
                ? {
                    background:
                      'linear-gradient(135deg,#4a3f79,#8d9ad0,#a5bf9a)',
                  }
                : null),
            }}
          ></i>
        </div>

        <div
          className="rv"
          style={{ textAlign: 'center' }}
        >
          <p className="eyebrow">— OUR COMMUNITY —</p>

          <h1
            className="serif"
            style={{
              font:
                "600 clamp(38px,6vw,60px)/1.1 'Lora'",
            }}
          >
            {w ? 'ACM-W MEMBERS' : 'ACM MEMBERS'}
          </h1>

          <p
            className="hand"
            style={{
              fontSize: 28,
              marginTop: 4,
            }}
          >
            {year}
          </p>

          <p
            style={{
              letterSpacing: '.15em',
              margin: '8px 0',
              color: '#4b5b78',
            }}
          >
            {w
              ? 'Empowering • Supporting • Leading'
              : 'Innovators • Builders • Problem Solvers'}
          </p>

          <p style={{ fontSize: 14 }}>
            {w
              ? 'A community dedicated to encouraging women in computing and creating a more inclusive tech world.'
              : 'A community of learners and leaders passionate about computing, technology and real-world impact.'}
          </p>
        </div>
      </div>

      <div
        className="card rv"
        style={{
          '--i': 3,
          marginTop: 30,
        }}
      >
        <p
          style={{
            width: '100%',
            textAlign: 'center',
            margin: 0,
          }}
        >
          The member directory is not published publicly.
        </p>
      </div>
    </>
  );
}
