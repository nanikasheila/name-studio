// The name data is defined twice: in model.ts and in Rust
// (crates/name-model/src/model.rs). This test writes a project that fills in
// every field the front end knows, and every value of each choice, to
// crates/name-model/tests/fixtures; the Rust test `contract.rs` reads them back
// and checks that nothing is lost or changed on the way through Rust.
//
// A field added here fails the type check below until the fixture has it; then
// the Rust test fails until model.rs has it too. After changing the fixture,
// run `npx vitest run -u src/model/contract.test.ts` to write the files again.
import { describe, expect, it } from "vitest";
import type {
  BalloonShape,
  Binding,
  BrushKind,
  EraseMode,
  HeldPanel,
  HeldPages,
  LineKind,
  NombrePlace,
  PanelBorder,
  PanelEffect,
  PanelFill,
  Project,
  Series,
  StoryPosition,
  TailStyle,
} from "./model";

/** Every field present (optional ones too), every array with at least one element. */
type Full<T> = T extends readonly (infer U)[] ? [Full<U>, ...Full<U>[]] : T extends object ? { [K in keyof T]-?: Full<T[K]> } : T;

/** Every value of a choice, as the keys of a record (so that none can be missed). */
type AllOf<T extends string> = Record<T, true>;

const curve = { min: 0.25, curve: [[0.5, 0.75]] } satisfies Full<NonNullable<Project["brushes"][number]["sizePressure"]>>;

function fullPage(id: string): Full<Project["pages"][number]> {
  return {
    id,
    memo: "ページのメモ",
    panels: [
      {
        id: `${id}-panel1`,
        shape: [
          [10, 10],
          [100, 10],
          [100, 80],
          [10, 80],
        ],
        order: 1,
        border: "thick",
        openEdges: [2],
        fill: "black",
        effect: "speed",
        z: 1,
        note: "引き",
        noteAt: [2.5, 3.5],
        spread: "spread1",
        lineMm: 0.8,
        draft: true,
        background: {
          brief: "叔母の家の居間。奥に壁のスクリーン",
          camera: "low",
          none: true,
          horizon: [
            [12, 60],
            [98, 58],
          ],
          vanishing: [[140, 59]],
          perspective: 1,
          place: "叔母の家の居間",
          guides: [
            [
              [30, 80],
              [70, 70],
            ],
          ],
          objects: [
            {
              id: `${id}-object1`,
              label: "ソファ",
              asset: "ソファ（青）",
              shape: [
                [20, 50],
                [60, 50],
                [60, 75],
                [20, 75],
              ],
            },
          ],
          far: [{ kind: "panorama", asset: "曇り空", turnDeg: 30, seed: 7 }],
          look: {
            develop: true,
            timeOfDay: "evening",
            weather: "clear",
            setting: "indoor",
            light: "window",
            materials: [{ target: `${id}-object1`, material: "布" }],
          },
          answers: [{ path: "camera.heightM", value: "1.5" }],
        },
      },
    ],
    lines: [
      {
        id: `${id}-line1`,
        text: "セリフ\n二行目",
        kind: "thought",
        type: "type1",
        speaker: "char1",
        panel: `${id}-panel1`,
        box: [20, 20, 40, 60],
        fontSizePt: 9.5,
        vertical: true,
        balloon: [
          [18, 18],
          [42, 18],
          [42, 62],
        ],
        balloonShape: "cloud",
        tails: [{ tip: [50, 70], style: "bubbles", bend: -1.5, root: 1.25 }],
        linkTo: `${id}-line2`,
        inverted: true,
        edge: true,
        emphasis: true,
        balloonScale: [0.8, 1.2],
        font: "I-OTFアンチックStd B",
        mask: true,
      },
    ],
    strokes: [
      {
        id: `${id}-stroke1`,
        points: [
          [1.25, 2.5, 0.5],
          [3.5, 4.75, 0.625, 0.125, 0.875],
        ],
        widthMm: 0.4,
        closed: true,
        over: true,
        brush: "brush1",
        cut: [true, false],
        layer: "rough2",
        color: "#3a7bd5",
      },
    ],
    roughs: [{ id: `${id}-rough1`, layerId: 12, layerName: "ラフ", sheetCrop: [1, 2, 300, 400], box: [0, 0, 182, 257] }],
    breakouts: [
      {
        id: `${id}-breakout1`,
        shape: [
          [5, 5],
          [15, 5],
          [15, 15],
        ],
        note: "はみ出し",
      },
    ],
    joinNext: true,
    stickies: [{ id: `${id}-sticky1`, text: "付箋", at: [30, 40], color: "pink", link: { kind: "line", id: `${id}-line1`, at: [1, 2] } }],
    fills: [
      {
        id: `${id}-fill1`,
        shape: [
          [0, 0],
          [10, 0],
          [10, 10],
        ],
        holes: [
          [
            [4, 3],
            [6, 3],
            [6, 5],
          ],
        ],
        tone: "gray",
        color: "#e5383b",
        under: true,
      },
    ],
    references: [
      {
        id: `${id}-reference1`,
        image: "image1",
        box: [7, 7, 103, 83],
        opacity: 1,
        kind: "background",
        panel: `${id}-panel1`,
        source: "panel1/2/完成",
        layer: "レイヤー 1",
      },
    ],
  };
}

const page = fullPage("page1");
const held: Full<HeldPanel> = {
  id: "held1",
  panel: page.panels[0],
  lines: page.lines,
  strokes: page.strokes,
  fills: page.fills,
  stickies: page.stickies,
  near: "page1",
  from: "page2",
  at: [20, -90],
};
const heldPages: Full<HeldPages> = {
  id: "heldpages1",
  pages: [fullPage("page8")],
  after: "page1",
  emotions: [{ character: "char1", page: "page8", value: -0.25, note: "迷い" }],
};

export const FULL_PROJECT: Full<Project> = {
  formatVersion: 2,
  title: "全項目",
  storyIndex: 4,
  author: "作者",
  binding: "left",
  pageFormat: { canvasMm: [210, 297], trimMm: [182, 257], basicMm: [150, 220], basicOffsetMm: [30, 38.5] },
  pages: [page],
  characters: [
    {
      id: "char1",
      name: "主人公",
      color: "#cc3344",
      tone: "です・ます",
      look: { shape: "rounded", font: "I-OTFアンチックStd B", fontSizePt: 10, inverted: false, edge: true },
    },
  ],
  scenes: [
    {
      id: "scene1",
      title: "出会い",
      summary: "二人が出会う",
      firstPage: "page1",
      lastPage: "page1",
      storyTime: "夏",
      storyOrder: 2,
    },
  ],
  emotions: [{ character: "char1", page: "page1", value: 0.5, note: "期待" }],
  source: { path: "C:/ネーム/第4話.clip", resolution: 350, cells: [[0, 0, 100, 140]] },
  brushes: [
    {
      id: "brush1",
      name: "鉛筆",
      kind: "eraser",
      sizeMm: 0.7,
      sizePressure: curve,
      sizeTilt: curve,
      sizeSpeed: curve,
      sizeRandom: curve,
      opacity: 0.9,
      opacityPressure: curve,
      opacityTilt: curve,
      opacitySpeed: curve,
      opacityRandom: curve,
      hardness: 0.5,
      stabilization: 12,
      stabilizationBySpeed: true,
      postCorrection: 3,
      taperInMm: 1.5,
      taperOutMm: 2.5,
      taperMin: 0.2,
      thickness: 80,
      rotation: 30,
      tip: { pngBase64: "iVBORw0KGgo=", width: 16, height: 8, interval: 25, enabled: true },
      erase: "intersection",
      source: "鉛筆.sut",
      csp: {
        settings: { BrushSize: 12.5, BrushSizeUnit: 0, BrushSizeEffector: { blob: "AAAAMA==" }, TextFontName: "游明朝" },
        node: { NodeName: "鉛筆", NodeInputOp: 12 },
        manager: { Version: 145 },
        dpi: 600,
        materials: [{ originalPath: ".:56:16:abc:data:material_0.layer", catalogPath: ".:56:16:abc", installFolder: 0, data: "dGFy" }],
      },
      cspLink: { uuid: "00112233445566778899aabbccddeeff", stamp: "1a2b3c4d5e6f7081", name: "鉛筆" },
    },
  ],
  alternatives: [
    {
      id: "alt1",
      pageIds: ["page1"],
      active: "option1",
      options: [{ id: "option2", name: "別案", pages: [fullPage("page9")] }],
    },
  ],
  plan: {
    targetPages: 24,
    structure: "shape1",
    shapes: [
      { id: "shape1", label: "自分の型", parts: [{ name: "導入", share: 0.25, color: "#88aa44" }], beats: [{ name: "転機", at: 0.5 }] },
    ],
  },
  lineShapes: { speech: "rounded", thought: "polygon", narration: "box", sfx: "none", aside: "dashed" },
  lineTypes: [
    {
      id: "type1",
      name: "叫び",
      base: "speech",
      shape: "spike",
      font: "源暎ラテゴ",
      fontSizePt: 12,
      inverted: true,
      edge: true,
      ownLook: true,
    },
  ],
  held: [held],
  heldPages: [heldPages],
  images: [{ id: "image1", name: "駅.jpg", mime: "image/jpeg", dataBase64: "/9j/4AAQ", widthPx: 400, heightPx: 300 }],
  gutters: { across: 3, down: 7.5 },
  scroll: true,
  fonts: {
    speech: "I-OTFアンチックStd B",
    thought: "游明朝 Demibold",
    narration: "BIZ UD明朝 Medium",
    sfx: "メイリオ",
    aside: "BIZ UDゴシック",
    emphasis: "游ゴシック Bold",
  },
  style: {
    fontPt: { speech: 14, thought: 13.5, narration: 12, sfx: 20, aside: 9 },
    panelLineMm: 0.5,
    thickLineMm: 1.4,
    balloonLineMm: 0.25,
    lineSpacing: 125,
  },
  cspPage: {
    canvasMm: [188, 263],
    trimMm: [182, 257],
    bleedMm: 3,
    basicMm: [150, 220],
    basicOffsetMm: [1.5, -2],
    resolution: 350,
    firstPageLeft: false,
    nombreStart: 3,
    font: "BIZ UDゴシック",
    joinPieces: true,
    story: {
      subtitle: "サブ",
      titlePosition: "left",
      authorPosition: "right",
      pageNumber: { start: 7, position: "center" },
      nombre: { place: "bottom-outer", white: true, edgeMm: 0.5, prefix: "p.", suffix: "-", offsetMm: [1, 3], sizePt: 10 },
    },
  },
  roughLayers: [
    { id: "rough", name: "ラフ線", hidden: false, opacity: 1, locked: false, marks: false, color: "#e53935" },
    { id: "rough2", name: "人物", hidden: true, opacity: 0.5, locked: true, marks: true, color: "#1e6fd9" },
  ],
  backgrounds: {
    brief: "ライト建築風の家と黒い EV バン",
    folder: "第1話_背景",
    assets: "../背景素材",
    touch: { lines: "bold", tones: "steps", toneStep: 10, shade: "hatch", hatchDeg: 30, hatchMm: 0.8 },
  },
  series: "../作品.nameseries",
  nextId: 42,
};

/** A series with every field, sharing what the project above has. */
export const FULL_SERIES: Full<Series> = {
  formatVersion: 1,
  title: "作品",
  author: "作者",
  episodes: [{ path: "第4話/第4話.namestudio", title: "第4話", storyIndex: 4, pages: 32 }],
  shared: {
    characters: FULL_PROJECT.characters,
    brushes: FULL_PROJECT.brushes,
    fonts: FULL_PROJECT.fonts,
    style: FULL_PROJECT.style,
    cspPage: FULL_PROJECT.cspPage,
    lineShapes: FULL_PROJECT.lineShapes,
    lineTypes: FULL_PROJECT.lineTypes,
    gutters: FULL_PROJECT.gutters,
    roughLayers: FULL_PROJECT.roughLayers,
  },
};

/** Every value of each choice the Rust model has as an enum. */
export const CHOICES: { [K in string]: string[] } = {
  binding: Object.keys({ right: true, left: true } satisfies AllOf<Binding>),
  lineKind: Object.keys({ speech: true, thought: true, narration: true, sfx: true, aside: true } satisfies AllOf<LineKind>),
  panelBorder: Object.keys({ solid: true, thick: true, none: true, dashed: true, wavy: true } satisfies AllOf<PanelBorder>),
  panelFill: Object.keys({ none: true, white: true, black: true, gray: true } satisfies AllOf<PanelFill>),
  panelEffect: Object.keys({ none: true, speed: true, focus: true, flash: true, sparkle: true } satisfies AllOf<PanelEffect>),
  balloonShape: Object.keys({
    auto: true,
    ellipse: true,
    rounded: true,
    box: true,
    polygon: true,
    cloud: true,
    spike: true,
    burst: true,
    wavy: true,
    flash: true,
    electric: true,
    dashed: true,
    none: true,
    custom: true,
  } satisfies AllOf<BalloonShape>),
  tailStyle: Object.keys({ wedge: true, bubbles: true, line: true, zigzag: true } satisfies AllOf<TailStyle>),
  brushKind: Object.keys({ pen: true, eraser: true } satisfies AllOf<BrushKind>),
  eraseMode: Object.keys({ touched: true, intersection: true, whole: true } satisfies AllOf<EraseMode>),
  storyPosition: Object.keys({ left: true, center: true, right: true } satisfies AllOf<StoryPosition>),
  nombrePlace: Object.keys({
    "top-inner": true,
    top: true,
    "top-outer": true,
    "bottom-inner": true,
    bottom: true,
    "bottom-outer": true,
  } satisfies AllOf<NombrePlace>),
};

describe("the name data as Rust reads it", () => {
  it("has every field in the fixture for the Rust test", async () => {
    await expect(`${JSON.stringify(FULL_PROJECT, null, 2)}\n`).toMatchFileSnapshot(
      "../../../crates/name-model/tests/fixtures/full-project.json",
    );
  });

  it("has every field of a series in the fixture for the Rust test", async () => {
    await expect(`${JSON.stringify(FULL_SERIES, null, 2)}\n`).toMatchFileSnapshot(
      "../../../crates/name-model/tests/fixtures/full-series.json",
    );
  });

  it("has every value of each choice in the fixture for the Rust test", async () => {
    await expect(`${JSON.stringify(CHOICES, null, 2)}\n`).toMatchFileSnapshot("../../../crates/name-model/tests/fixtures/choices.json");
  });
});
