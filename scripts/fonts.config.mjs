// 自架中文字型設定（流程見 font-subset.mjs）。只有手寫標題字自架；內文用系統字（見 site.css 的 --a-sans）。
// 母檔：LXGW WenKai TC（OFL 1.1，授權全文 public/fonts/），從 google/fonts 的 ttf 留 Big5 範圍約 1.4 萬字。
export default {
  families: [{
    name: 'LXGW WenKai TC',
    faces: [
      { id: 'lxgw-wenkai-tc-700', weight: '600 900', min: 600, source: '../assets/fonts/lxgw-wenkai-tc-700.woff2', preload: true, coreSize: 260 },
      { id: 'lxgw-wenkai-tc-400', weight: '100 500', max: 599, source: '../assets/fonts/lxgw-wenkai-tc-400.woff2', coreSize: 120 },
    ],
  }],
  fallback: 'var(--a-sans)',
};
