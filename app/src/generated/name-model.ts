// Generated from crates/name-model (cargo test -p name-model --features ts --test typescript). Do not edit.
// app/src/model/modelcheck.test.ts checks it against model.ts.

export type StrokePoint = [number, number, number] | [number, number, number, number, number];

export type Project = { formatVersion: number, title: string, storyIndex?: number, author: string, binding: Binding, pageFormat: PageFormat, pages: Array<Page>, characters: Array<Character>, scenes: Array<Scene>, emotions: Array<EmotionPoint>, source?: SourceSheet, 
/**
 * Pens and erasers the strokes are drawn with (often taken from CSP).
 */
brushes: Array<Brush>, 
/**
 * 別案: other versions of runs of pages, kept to compare and switch to.
 */
alternatives: Array<Alternatives>, 
/**
 * 構成補助: the aimed page count and story shape.
 */
plan?: Plan, 
/**
 * 作品ごとのフキダシの既定: the shape new lines of each kind get.
 */
lineShapes?: LineShapes, 
/**
 * セリフ種類 made for this name (beyond the five kinds), in the order offered.
 */
lineTypes: Array<LineType>, 
/**
 * 保留コマ: panels taken off the pages until it is decided where they go.
 */
held: Array<HeldPanel>, 
/**
 * 保留のページ: pages taken out of the name (a page, a 見開き, a run)
 * until it is decided whether and where they go back.
 */
heldPages: Array<HeldPages>, 
/**
 * 資料画像: pictures laid under pages ([`Page::references`]), each kept once.
 */
images: Array<StoredImage>, 
/**
 * コマ間: the gaps new panels get (cuts, panel patterns); none is the default 2 mm / 6 mm.
 */
gutters?: Gutters, 
/**
 * 縦スクロール (Webtoon): the pages are pieces of one tall strip, read
 * top to bottom, with no spreads.
 */
scroll?: boolean, 
/**
 * 用途ごとのフォント: the typeface each kind of line (and 強調) is set in.
 */
fonts?: LineFonts, 
/**
 * 作品の既定: sizes and line widths new things get (and borders without their own width).
 */
style?: NameStyle, 
/**
 * CSP のページ設定: the CSP page the name is written out on when no
 * CSP-made template is chosen; none: from the name's page.
 */
cspPage?: CspPage, 
/**
 * ラフ線のレイヤー, bottom first; none is one layer.
 */
roughLayers: Array<RoughLayer>, 
/**
 * 背景: what every background asked for shares (the world, its places)
 * and the folder where they are made.
 */
backgrounds?: BackgroundSettings, 
/**
 * シリーズ: the series file this name belongs to, from the name's folder
 * (`/` between folders). The name keeps its own copy of what is shared.
 */
series?: string, 
/**
 * Next number used by [`Project::new_id`]; ids are never reused.
 */
nextId: number, };

export type HeldPanel = { id: string, panel: Panel, lines: Array<Line>, strokes: Array<Stroke>, fills: Array<Fill>, stickies: Array<Sticky>, 
/**
 * このあたり: the page it is meant to go near.
 */
near?: string, 
/**
 * The page it was taken from.
 */
from?: string, 
/**
 * 欄外: laid beside page `near` (the top left of its panel's box, mm on
 * that page, off the page); none: only in the 保留 list.
 */
at?: [number, number], };

export type HeldPages = { id: string, 
/**
 * The pages, in their order, with everything on them.
 */
pages: Array<Page>, 
/**
 * The page they came after, to put them back where they were; none:
 * they were at the front.
 */
after?: string, 
/**
 * Their emotion values, which come back with them.
 */
emotions: Array<EmotionPoint>, };

export type Alternatives = { id: string, 
/**
 * Pages of the option in use, as they are in the project.
 */
pageIds: Array<string>, 
/**
 * Id of the option in use.
 */
active: string, options: Array<AlternativeOption>, };

export type AlternativeOption = { id: string, name: string, 
/**
 * The option's pages while another option is in use (empty for the one in use).
 */
pages: Array<Page>, };

export type Binding = "right" | "left";

export type PageFormat = { 
/**
 * The page canvas (A3 in the user's manuscripts).
 */
canvasMm: [number, number], 
/**
 * 仕上がり枠 (trim), centred on the canvas.
 */
trimMm: [number, number], 
/**
 * 基本枠 (basic frame), centred on the canvas and moved by `basic_offset_mm`.
 */
basicMm: [number, number], basicOffsetMm: [number, number], };

export type Page = { id: string, memo: string, panels: Array<Panel>, lines: Array<Line>, strokes: Array<Stroke>, roughs: Array<RoughImage>, 
/**
 * はみ出し: areas drawn over the panels (a figure or effect breaking out
 * of its panel). Panel borders and gutters under them are blanked.
 */
breakouts: Array<Breakout>, 
/**
 * 見開きページ: this page and the next (its facing page) go to CSP as
 * one spread page.
 */
joinNext: boolean, 
/**
 * 付箋: notes stuck on the page while working (never exported).
 */
stickies: Array<Sticky>, 
/**
 * 投げなわ塗り: areas filled with one tone (ベタ and the like).
 */
fills: Array<Fill>, 
/**
 * 資料画像: photos or backgrounds laid faintly under the page to draw over.
 */
references: Array<ReferenceImage>, };

export type ReferenceImage = { id: string, image: string, box: [number, number, number, number], 
/**
 * How strongly it shows (0–1); none is half.
 */
opacity?: number, 
/**
 * "name": the name itself, taken in from a picture of it (a ミニネーム
 * or a page drawn on paper), written out with the name's own lines.
 * "background": the background of one panel ([`Self::panel`]), shown
 * inside it only and written out as a layer of its own. "drawing": a
 * picture drawn in CSP and taken back (CSP の絵), shown as it is and
 * written back to its layer ([`Self::layer`]).
 */
kind?: string, 
/**
 * The panel (on the same page) a background is cut to.
 */
panel?: string, 
/**
 * Where a background came from: its 案 in the background folder ("panel/take/variant").
 */
source?: string, 
/**
 * "drawing" (CSP の絵, drawn in CSP and taken back): the CSP image layer
 * it goes back to, by name.
 */
layer?: string, };

export type StoredImage = { id: string, name: string, 
/**
 * "image/jpeg" or "image/png".
 */
mime: string, dataBase64: string, widthPx: number, heightPx: number, };

export type Fill = { id: string, shape: Array<[number, number]>, 
/**
 * Holes in it (塗りつぶし round a closed line inside the area).
 */
holes: Array<Array<[number, number]>>, 
/**
 * "gray" or "white"; none is black (ベタ).
 */
tone?: string, 
/**
 * 色 (`#rrggbb`), in place of the tone; none: the tone's.
 */
color?: string, 
/**
 * Under the rough lines (as a fill layer under the drawing in CSP); none: over them.
 */
under?: boolean, };

export type Sticky = { id: string, text: string, at: [number, number], color?: string, 
/**
 * 紐づけ: the panel or line the note is about; it points there wherever
 * the note is put.
 */
link?: StickyLink, };

export type StickyLink = { 
/**
 * "panel" or "line".
 */
kind: string, id: string, at: [number, number], };

export type Gutters = { across: number, down: number, };

export type LineFonts = { speech?: string, thought?: string, narration?: string, sfx?: string, aside?: string, emphasis?: string, };

export type NameStyle = { 
/**
 * 文字の大きさ (pt) new lines of each kind get.
 */
fontPt?: KindSizes, 
/**
 * 枠線の太さ (mm) of plain, dashed and wavy borders.
 */
panelLineMm?: number, 
/**
 * 太枠の太さ (mm).
 */
thickLineMm?: number, 
/**
 * フキダシの線の太さ (mm).
 */
balloonLineMm?: number, 
/**
 * セリフの行間 (% of the font size), as CSP's 行間.
 */
lineSpacing?: number, };

export type CspPage = { canvasMm: [number, number], trimMm: [number, number], bleedMm: number, basicMm: [number, number], basicOffsetMm: [number, number], resolution: number, 
/**
 * None: as the binding has it (a manga's first page on the left).
 */
firstPageLeft?: boolean, nombreStart?: number, 
/**
 * 作品情報・ノンブルのフォント, as CSP names it.
 */
font?: string, 
/**
 * 縦スクロール: the pieces joined one under the other into tall pages.
 */
joinPieces?: boolean, 
/**
 * The rest of CSP's 作品情報 and ノンブル settings; none: CSP's defaults.
 */
story?: CspStory, };

export type StoryPosition = "left" | "center" | "right";

export type CspStory = { subtitle?: string, titlePosition?: StoryPosition, authorPosition?: StoryPosition, 
/**
 * ページ番号 in the 作品情報.
 */
pageNumber?: StoryPageNumber, 
/**
 * A ノンブル printed on the page rather than the hidden one.
 */
nombre?: ShownNombre, };

export type StoryPageNumber = { start: number, position?: StoryPosition, };

export type NombrePlace = "top-inner" | "top" | "top-outer" | "bottom-inner" | "bottom" | "bottom-outer";

export type ShownNombre = { place: NombrePlace, white?: boolean, 
/**
 * フチ (mm).
 */
edgeMm?: number, prefix?: string, suffix?: string, 
/**
 * 基本枠との間隔: 横, 縦.
 */
offsetMm?: [number, number], sizePt?: number, };

export type KindSizes = { speech?: number, thought?: number, narration?: number, sfx?: number, aside?: number, };

export type Plan = { 
/**
 * 目標ページ数.
 */
targetPages?: number, 
/**
 * The shape of the story the page split is held against: a built-in
 * one (起承転結, Save the Cat and the like) or the id of one in `shapes`.
 */
structure?: string, 
/**
 * オリジナルの型 made for this name.
 */
shapes: Array<StoryShape>, };

export type StoryShape = { id: string, label: string, parts: Array<ShapePart>, beats: Array<ShapeBeat>, };

export type ShapePart = { name: string, 
/**
 * Share of the pages; the shares of a shape need not add up to 1.
 */
share: number, color?: string, };

export type ShapeBeat = { name: string, 
/**
 * Where it falls, 0..1 of the pages.
 */
at: number, };

export type Panel = { id: string, shape: Array<[number, number]>, order: number, border: PanelBorder, 
/**
 * Edges not drawn: edge `i` runs from `shape[i]` to `shape[i + 1]`.
 */
openEdges: Array<number>, fill: PanelFill, effect: PanelEffect, 
/**
 * Stacking order; higher is drawn later (on top). Inset panels use 1.
 */
z: number, 
/**
 * 演出メモ: camera, timing or what the panel is for.
 */
note: string, 
/**
 * Where the memo's tag was moved to: its top left from the top left of
 * the panel's bounds (mm); none: in the panel's corner. Screen only.
 */
noteAt?: [number, number], 
/**
 * 見開き: shared by the two halves of a panel across the gutter, one on
 * each page of the spread.
 */
spread: string, 
/**
 * 枠線の太さ (mm) of this panel alone; none: the name's for its border.
 */
lineMm?: number, 
/**
 * 仮のコマ: laid out roughly (drawn by hand) and not decided yet;
 * 整える makes it exact. Exported like any panel.
 */
draft: boolean, 
/**
 * 背景の指示: what the background drawn for this panel should be (for
 * whoever draws it, an AI asked from 相談 among them). Never exported.
 */
background?: PanelBackground, };

export type PanelBackground = { 
/**
 * What to draw (place, time, what shows).
 */
brief: string, 
/**
 * カメラ: eye level, from below (あおり) or from above (俯瞰); none: as the rough says.
 */
camera?: BackgroundCamera, 
/**
 * 背景なし: the panel has no background (a close-up, an effect).
 */
none: boolean, 
/**
 * アイレベル: a line through two points (the horizon of the picture).
 */
horizon?: [[number, number], [number, number]], 
/**
 * 消失点: where lines going away meet (often beyond the panel).
 */
vanishing: Array<[number, number]>, 
/**
 * 透視: how many vanishing points the eye level's ruler has (1, 2 or 3);
 * none: as many as are placed.
 */
perspective?: number, 
/**
 * 場所: the 素材 (by name) the panel's background takes place in.
 */
place?: string, 
/**
 * XYZ の線: lines along the edges in the panel, each aimed at its
 * vanishing point (one each for the first two, two for the third).
 */
guides: Array<[[number, number], [number, number]]>, 
/**
 * 物の指示: what stands where, an outline with a name each.
 */
objects: Array<BackgroundObject>, 
/**
 * 遠景: the far layers behind everything (a 360° picture from the 素材,
 * or skyline, mountains and trees made from a seed), farthest first.
 */
far: Array<BackgroundFar>, 
/**
 * 見た目: how far to draw (to the development: light and materials) and
 * the light and materials in words (name-blockout's look).
 */
look?: BackgroundLook, 
/**
 * 要求の答え: the author's answers to name-blockout's questions that
 * have no field of their own here (by name-blockout's path), and the
 * questions left to its guess (おまかせ: no value).
 */
answers: Array<BackgroundAnswer>, };

export type BackgroundCamera = "eye" | "low" | "high";

export type BackgroundObject = { id: string, label: string, shape: Array<[number, number]>, 
/**
 * The 素材 (by name) it is made from; none: the one named as it is, if any.
 */
asset?: string, };

export type BackgroundFar = { kind: FarKind, 
/**
 * panorama: the 素材 (by name) of the 360° picture.
 */
asset?: string, 
/**
 * panorama: turned this much (degrees, counter-clockwise seen from above).
 */
turnDeg?: number, 
/**
 * Made layers: the seed their shape comes from (another seed, another shape).
 */
seed?: number, };

export type FarKind = "panorama" | "mountains" | "skyline" | "trees";

export type BackgroundLook = { 
/**
 * 作画まで: drawn to the development (light, shadows, tones by material), not only the blockout.
 */
develop: boolean, 
/**
 * 時間帯: dawn, morning, noon, afternoon, evening, dusk, night.
 */
timeOfDay?: string, 
/**
 * 天気: clear, cloudy, haze, overcast, rain, snow, fog.
 */
weather?: string, 
/**
 * 屋外 outdoor / 屋内 indoor.
 */
setting?: string, 
/**
 * 光: front, back, side-left, side-right, top, window, interior, street.
 */
light?: string, 
/**
 * 材質 of the 物 (by id) and the ground ("ground"), by the name in name-blockout's library.
 */
materials: Array<BackgroundMaterial>, };

export type BackgroundMaterial = { target: string, material: string, };

export type BackgroundAnswer = { 
/**
 * Where in the instruction's shot (camera.heightM, objects/<id>/onGround…).
 */
path: string, 
/**
 * The value as JSON text; none: おまかせ (name-blockout's guess stands).
 */
value?: string, };

export type BackgroundSettings = { 
/**
 * 世界の設定: the places, buildings and things the backgrounds show.
 */
brief: string, 
/**
 * The folder the backgrounds are made in; none: beside the name.
 */
folder?: string, 
/**
 * 素材: the folder of places and things kept for reuse (3D files listed
 * in its 素材.json), shared by the names of a series; none: 背景素材 beside the name.
 */
assets?: string, 
/**
 * 漫画のタッチ the backgrounds are drawn in (name-blockout's work.touch): one hand for the whole work.
 */
touch?: BackgroundTouch, };

export type BackgroundTouch = { 
/**
 * fine / normal / bold.
 */
lines?: string, 
/**
 * screen (a few screen tones: 10, 30 and 50 %) / steps (every toneStep %).
 */
tones?: string, 
/**
 * The tones' steps, %: 5 or 10 (with tones "steps").
 */
toneStep?: number, 
/**
 * tone / hatch / both.
 */
shade?: string, 
/**
 * The hatching's slant on the paper (degrees, rising to the right).
 */
hatchDeg?: number, 
/**
 * The hatching's pitch (mm).
 */
hatchMm?: number, };

export type PanelBorder = "solid" | "thick" | "none" | "dashed" | "wavy";

export type PanelFill = "none" | "white" | "black" | "gray";

export type PanelEffect = "none" | "speed" | "focus" | "flash" | "sparkle";

export type Breakout = { id: string, shape: Array<[number, number]>, note: string, };

export type LineKind = "speech" | "thought" | "narration" | "sfx" | "aside";

export type LineShapes = { speech?: BalloonShape, thought?: BalloonShape, narration?: BalloonShape, sfx?: BalloonShape, aside?: BalloonShape, };

export type BalloonShape = "auto" | "ellipse" | "rounded" | "box" | "polygon" | "cloud" | "spike" | "burst" | "wavy" | "flash" | "electric" | "dashed" | "none" | "custom";

export type TailStyle = "wedge" | "bubbles" | "line" | "zigzag";

export type Tail = { tip: [number, number], style: TailStyle, 
/**
 * 曲がり: how far (mm) the middle of the tail is pushed to its left.
 */
bend?: number, 
/**
 * 根本: the direction (radians from the balloon's centre, 0 right, π/2
 * down) where it leaves the balloon; none is towards the tip.
 */
root?: number, };

export type Line = { id: string, text: string, kind: LineKind, 
/**
 * セリフ種類 made for the name ([`LineType::id`]); `kind` is its base.
 */
type?: string, speaker?: string, panel?: string, box: [number, number, number, number], fontSizePt: number, vertical: boolean, 
/**
 * Balloon outline without tails and links, when the line has one. Made
 * from `balloon_shape` by the editor; kept as is for `Custom`.
 */
balloon?: Array<[number, number]>, balloonShape: BalloonShape, tails: Array<Tail>, 
/**
 * 連結: the line whose balloon this one is joined to (same speaker).
 */
linkTo?: string, 
/**
 * 白抜き: black balloon (or none on a black panel) with white text.
 */
inverted: boolean, 
/**
 * 白縁: an edge round the letters (white; black round 白抜き letters).
 */
edge: boolean, 
/**
 * 強調: bold type.
 */
emphasis: boolean, 
/**
 * コマ枠でマスク: the balloon is cut off at the border of its panel.
 */
mask: boolean, 
/**
 * フキダシの大きさ: its width and height as shares of the usual size
 * for its text, when changed without the text.
 */
balloonScale?: [number, number], 
/**
 * フォント for this line alone (as CLIP STUDIO PAINT names it); none
 * is the one for its kind in [`Project::fonts`].
 */
font?: string, };

export type Stroke = { id: string, points: StrokePoint[], widthMm: number, closed: boolean, 
/**
 * Drawn over the panel borders (inside a はみ出し), not under them.
 */
over: boolean, 
/**
 * [`Brush::id`] of the pen it was drawn with; none is the plain pen.
 */
brush?: string, 
/**
 * Whether the start / end was left by an eraser (no 入り抜き there).
 */
cut?: [boolean, boolean], 
/**
 * The [`RoughLayer`] it is on; none (or one gone) is the first layer.
 */
layer?: string, 
/**
 * 色 (`#rrggbb`) it was drawn in; none: black (the rough's ink).
 */
color?: string, };

export type RoughLayer = { id: string, name: string, 
/**
 * Not shown on the page (written to CSP hidden).
 */
hidden?: boolean, 
/**
 * 0.1..1; none is 1.
 */
opacity?: number, 
/**
 * Not drawn on, erased or picked.
 */
locked?: boolean, 
/**
 * 指示のレイヤー: notes scribbled over the name for whoever inks it,
 * drawn over everything in `color` and kept apart from the rough.
 */
marks?: boolean, 
/**
 * A 指示のレイヤー's colour (`#rrggbb`); none: red.
 */
color?: string, };

export type BrushKind = "pen" | "eraser";

export type EraseMode = "touched" | "intersection" | "whole";

export type PressureCurve = { min: number, curve: Array<[number, number]>, };

export type BrushTip = { pngBase64: string, width: number, height: number, 
/**
 * Stamp spacing in % of the size.
 */
interval: number, 
/**
 * Drawn with the picture; off falls back to a round tip.
 */
enabled: boolean, };

export type Brush = { id: string, name: string, kind: BrushKind, sizeMm: number, sizePressure?: PressureCurve, sizeTilt?: PressureCurve, sizeSpeed?: PressureCurve, 
/**
 * Random change along the line (only `min` is used).
 */
sizeRandom?: PressureCurve, opacity: number, opacityPressure?: PressureCurve, opacityTilt?: PressureCurve, opacitySpeed?: PressureCurve, opacityRandom?: PressureCurve, 
/**
 * 1 is a hard edge.
 */
hardness: number, 
/**
 * 手ブレ補正, 0..100.
 */
stabilization: number, 
/**
 * 速度による手ブレ補正.
 */
stabilizationBySpeed: boolean, 
/**
 * 後補正: smoothing applied once a line is drawn, 0..100 (0: off).
 */
postCorrection: number, 
/**
 * 入り・抜き lengths.
 */
taperInMm: number, taperOutMm: number, 
/**
 * Width at the very ends of 入り・抜き, 0..1 of the full width (CSP's
 * 入り抜き影響先 ブラシサイズ minimum; none: 0).
 */
taperMin?: number, 
/**
 * Tip height in % of its width, and its angle in degrees.
 */
thickness: number, rotation: number, tip?: BrushTip, erase?: EraseMode, 
/**
 * Where it came from, e.g. "CSP: ペン / 丸ペン".
 */
source?: string, 
/**
 * The CSP sub tool behind it, every setting as CSP keeps it: what the
 * brush settings edit and what goes back to CSP as a .sut. The values
 * above are worked out from it.
 */
csp?: CspToolData, 
/**
 * The sub tool in CSP's own tool list it was taken from, to follow
 * changes made to it in CSP.
 */
cspLink?: CspLink, };

export type CspLink = { 
/**
 * `NodeUuid` in hex.
 */
uuid: string, 
/**
 * A digest of the settings (`CspToolData::settings`) as taken: CSP
 * changed them when its own differ, Name Studio when the brush's do.
 */
stamp: string, 
/**
 * CSP's name of it then (a name changed in Name Studio is kept).
 */
name: string, };

export type CspValue = number | string | { 
/**
 * Base64.
 */
blob: string, };

export type CspMaterial = { 
/**
 * The path the settings name it by.
 */
originalPath: string, catalogPath: string, installFolder: number, 
/**
 * The material folder as a tar, base64.
 */
data: string, };

export type CspToolData = { settings: { [key in string]: CspValue }, node: { [key in string]: CspValue }, manager: { [key in string]: CspValue }, 
/**
 * Resolution sizes in pixels were turned into mm at.
 */
dpi: number, materials: Array<CspMaterial>, };

export type RoughImage = { id: string, layerId: number, layerName: string, 
/**
 * Crop of the sheet, in sheet pixels.
 */
sheetCrop: [number, number, number, number], 
/**
 * Where the crop lands on the page, in millimetres.
 */
box: [number, number, number, number], };

export type Character = { id: string, name: string, color?: string, 
/**
 * 口調のメモ: how the character talks, to keep the dialogue in voice.
 */
tone?: string, 
/**
 * キャラのフキダシ設定: the look of what this character says (in kinds that follow the speaker).
 */
look?: LineLook, };

export type LineLook = { shape?: BalloonShape, 
/**
 * フォント (as CLIP STUDIO PAINT names it).
 */
font?: string, fontSizePt?: number, 
/**
 * 白抜き.
 */
inverted?: boolean, 
/**
 * 白縁.
 */
edge?: boolean, };

export type LineType = { id: string, name: string, base: LineKind, 
/**
 * Its lines keep this look whoever says them (the speaker's フキダシ設定 is not used).
 */
ownLook: boolean, shape?: BalloonShape, 
/**
 * フォント (as CLIP STUDIO PAINT names it).
 */
font?: string, fontSizePt?: number, 
/**
 * 白抜き.
 */
inverted?: boolean, 
/**
 * 白縁.
 */
edge?: boolean, };

export type Scene = { id: string, title: string, summary: string, firstPage: string, lastPage: string, 
/**
 * Label of when the scene happens in the story (e.g. "1日目 朝").
 */
storyTime?: string, 
/**
 * Sort key in story time; differs from page order for flashbacks.
 */
storyOrder?: number, };

export type EmotionPoint = { character: string, page: string, value: number, note: string, };

export type SourceSheet = { path: string, resolution: number, 
/**
 * Sheet pixels of each page cell, in page order.
 */
cells: Array<[number, number, number, number]>, };

export type Series = { formatVersion: number, title: string, author: string, 
/**
 * The names of the series, in story order.
 */
episodes: Array<SeriesEpisode>, shared: SeriesShared, };

export type SeriesEpisode = { 
/**
 * The name's file, from the series file's folder (`/` between folders).
 */
path: string, title: string, storyIndex?: number, pages: number, };

export type SeriesShared = { characters: Array<Character>, brushes: Array<Brush>, fonts?: LineFonts, style?: NameStyle, cspPage?: CspPage, lineShapes?: LineShapes, lineTypes: Array<LineType>, gutters?: Gutters, roughLayers: Array<RoughLayer>, };
