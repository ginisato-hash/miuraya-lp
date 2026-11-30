// public/images/photos 内の実寸（px）。<Image> に実寸を渡し、読み込み前後のレイアウトシフトを防ぐ。
export const photoSizes = {
  "bar-cocktail-making": [2000, 3000],
  "bar-counter": [2000, 1428],
  "bath-indoor": [2000, 1125],
  "bath-outdoor": [2000, 1125],
  "corridor-painting": [2000, 1333],
  "exterior-street": [2560, 1706],
  "lounge-02": [2000, 1333],
  "room-a": [1600, 1066],
  "room-c": [1600, 1066],
  "room-twin": [1600, 1066],
  "shared-shower": [1428, 2000],
  "shared-toilet": [1428, 2000],
  staircase: [2000, 1333],
  "town-window-view": [2000, 1333],
} as const satisfies Record<string, readonly [number, number]>;

export type PhotoName = keyof typeof photoSizes;
