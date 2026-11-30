import localFont from "next/font/local";

// 全文の和文書体。Yuge公式サイトの正本ファイルをそのまま自己ホストする
// （Git blob: Medium 688868810eba20127c15b4ba3ae7f509c303b7f9 / Bold 29c056b2203b7323426f24dfb8539f8cd9a6ee85）。
// 欧文はArial/Helveticaのままにするため、この書体はlatin指定の要素には使わない（styles/design/_global.scss）。
// 約1MBのフルセットのため preload はせず、使用時に取得する（display: swap）。
// フォントライセンス: SIL Open Font License 1.1（同梱 ZenKakuGothicNew-OFL.txt 参照）
export const zenKakuGothicNew = localFont({
  src: [
    { path: "./ZenKakuGothicNew-Medium.woff2", weight: "500", style: "normal" },
    { path: "./ZenKakuGothicNew-Bold.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  variable: "--font-zen-kaku",
});
