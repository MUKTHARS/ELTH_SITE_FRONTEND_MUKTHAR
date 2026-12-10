// Shared mutable state for the MyElth story: written by the page's scroll
// triggers and read by the render loop every frame, without React re-renders.

export const STATIONS = ['top', 'visit', 'reports', 'range', 'family', 'consent', 'reminders', 'end'] as const
export type StationId = (typeof STATIONS)[number]

export const S = {
  hold: STATIONS.map(() => 0),   // 0..1 scroll inside each station
  trans: STATIONS.map(() => 0),  // 0..1 scroll from each station to the next
  t: 0,                          // smoothed position along the story, 0..STATIONS.length-1
  px: 0.4, py: 0, mx: 0.4, my: 0, // pointer, raw and smoothed (-1..1)
  intro: 0,                      // 0..1 fade-in once the scene is built
  room: 1,                       // 0..1 progress through the opening room; 1 = done
  reduced: false,
  mobile: false,
}

export function initStore() {
  const mq = (q: string) => window.matchMedia(q).matches
  S.reduced = mq('(prefers-reduced-motion: reduce)')
  S.mobile = mq('(max-width: 820px), (pointer: coarse)')
  S.hold = STATIONS.map(() => 0)
  S.trans = STATIONS.map(() => 0)
  S.t = 0
  S.intro = 0
  S.room = 1
}
