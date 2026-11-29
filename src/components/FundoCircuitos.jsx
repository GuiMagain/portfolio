import styles from './FundoCircuitos.module.css';

const circuitos = [
    { d: 'M0 120 H300 V260 H520', atraso: '0s' },
    { d: 'M180 0 V180 H420 V420 H760', atraso: '1.5s' },
    { d: 'M1440 200 H1100 V340 H900 V560', atraso: '3s' },
    { d: 'M1200 900 V700 H1000 V620 H700', atraso: '0.8s'},
    { d: 'M0 620 H240 V480 H480', atraso: '2.2s'},
    { d: 'M820 0 V140 H1040 V60', atraso: '4s'},
    { d: 'M1440 760 H1200 V560 H1320', atraso: '2.8s'},
    { d: 'M560 900 V760 H760 V880', atraso: '3.6s'},
];

const nos = [
  [300, 120], [520, 260], [420, 180], [760, 420],
  [1100, 200], [900, 340], [900, 560], [1000, 700],
  [240, 620], [480, 480], [1040, 140], [1200, 760],
  [1320, 560], [760, 760], [760, 880],
];

export default function FundoCircuitos() {
  return (
    <svg
      className={styles.fundo}
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <g>
        {circuitos.map((c) => (
          <path key={c.d} d={c.d} pathLength="1" className={styles.trilha} />
        ))}
      </g>

      <g>
        {circuitos.map((c) => (
          <path
            key={`${c.d}-luz`}
            d={c.d}
            pathLength="1"
            className={styles.luz}
            style={{ animationDelay: c.atraso }}
          />
        ))}
      </g>

      <g className={styles.nos}>
        {nos.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="4" />
        ))}
      </g>
    </svg>
  );
}