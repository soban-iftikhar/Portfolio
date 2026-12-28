const d = {
  out: 'M5 11 11 5M6 5h5v5', next: 'M3 8h10M9 4l4 4-4 4', prev: 'M13 8H3M7 4 3 8l4 4', close: 'M4 4l8 8M12 4l-8 8', menu: 'M2 5h12M2 11h12',
  sun: 'M8 5.200a2.800 2.800 0 1 0 0 5.600 2.800 2.800 0 0 0 0-5.600ZM8 1v1.500M8 13.500V15M1 8h1.500M13.500 8H15M3 3l1 1M12 12l1 1M13 3l-1 1M4 12l-1 1',
  moon: 'M13.500 9.500A6 6 0 0 1 6.500 2.500a6 6 0 1 0 7 7Z',
};
export default function Icon({ n }) {
  return <svg className="ic" viewBox="0 0 16 16" aria-hidden="true"><path d={d[n]} /></svg>;
}
