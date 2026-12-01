import { describe, expect, it } from "vitest";
import type { Project } from "../model/model";
import { requestInstruction, INSTRUCTION_FORMAT, INSTRUCTION_VERSION } from "./bginstruction";
import { newProject } from "./project";

function project(): Project {
  const p = newProject("試し", 1);
  p.pages[0].panels.push({
    id: "panel1",
    order: 1,
    shape: [
      [20, 20],
      [220, 20],
      [220, 120],
      [20, 120],
    ],
    note: "見上げ",
    background: {
      brief: "街角\n夕方",
      perspective: 2,
      horizon: [
        [20, 70],
        [220, 70],
      ],
      vanishing: [
        [-60, 70],
        [330, 70],
      ],
      place: "教室",
      far: [
        { kind: "panorama", asset: "曇り空", turnDeg: 45 },
        { kind: "mountains", seed: 12 },
      ],
      look: {
        develop: true,
        timeOfDay: "evening",
        weather: "clear",
        setting: "outdoor",
        light: "side-right",
        materials: [
          { target: "object1", material: "トタン" },
          { target: "gone", material: "木" },
        ],
      },
      objects: [
        {
          id: "object1",
          label: "倉庫",
          shape: [
            [40, 40],
            [100, 40],
            [100, 110],
            [40, 110],
          ],
        },
      ],
    },
  });
  p.pages[0].panels.push({
    id: "panel2",
    order: 2,
    shape: [
      [20, 130],
      [220, 130],
      [220, 200],
      [20, 200],
    ],
  });
  return p;
}

interface Shot {
  id: string;
  label: string;
  frame: { boxMm: number[]; sizePx: number[] };
  intent?: unknown;
  ruler?: { points: number; horizonMm: number[][] };
  camera?: { hint: { mode: string; lensFromPoints: boolean } };
  place?: unknown;
  objects: unknown[];
  far?: unknown[];
  stage: string;
  look?: unknown;
  output: unknown;
}

const request = {
  stamp: "20261126-010000",
  targets: [{ panel: "panel1" }, { panel: "panel2" }, { panel: "gone" }],
  note: "今回は箱で",
  dpi: 600,
  folder: "C:/w/試し_背景",
  blender: null,
};

describe("指示.json for name-blockout", () => {
  it("writes the request as the name-blockout instruction (v1): the picture, the ruler in mm, the camera as a hint", () => {
    const data = requestInstruction(project(), request, [{ panel: "panel1", take: "2", files: { 完成: "案/panel1/2/完成.png" } }], {
      version: "0.2.170",
    });
    expect(data.format).toBe(INSTRUCTION_FORMAT);
    expect(data.formatVersion).toBe(INSTRUCTION_VERSION);
    expect(data.request).toEqual({ id: "20261126-010000", note: "今回は箱で" });
    const shots = data.shots as Shot[];
    expect(shots.map((s) => s.id)).toEqual(["panel1", "panel2"]);
    const [one, two] = shots;
    expect(one.label).toBe("p1 コマ1");
    expect(one.frame.boxMm).toEqual([17, 17, 223, 123]);
    expect(one.frame.sizePx).toEqual([4866, 2504]);
    expect(one.intent).toEqual({ brief: "街角 / 夕方", memo: "見上げ" });
    expect(one.ruler?.points).toBe(2);
    expect(one.ruler?.horizonMm).toEqual([
      [20, 70],
      [220, 70],
    ]);
    expect(one.camera?.hint.mode).toBe("level");
    expect(one.camera?.hint.lensFromPoints).toBe(true);
    expect(one.place).toEqual({ asset: "教室" });
    expect(one.objects[0]).toEqual({
      id: "object1",
      label: "倉庫",
      shapeMm: [
        [40, 40],
        [100, 40],
        [100, 110],
        [40, 110],
      ],
    });
    expect(one.far).toEqual([
      { kind: "panorama", asset: "曇り空", turnDeg: 45 },
      { kind: "mountains", seed: 12 },
    ]);
    // 作画まで: the development, its look in name-blockout's words (a material of a 物 gone is left out).
    expect(one.stage).toBe("develop");
    expect(one.look).toEqual({
      timeOfDay: "evening",
      setting: "outdoor",
      weather: "clear",
      light: { key: "side-right" },
      materials: [{ target: "object1", material: "トタン" }],
    });
    expect(two.stage).toBe("blockout");
    expect(two.look).toBeUndefined();
    expect(one.output).toEqual({ take: "3" });
    // A panel without instructions: its picture only (name-blockout asks what is missing).
    expect(two.ruler).toBeUndefined();
    expect(two.camera).toBeUndefined();
    expect(two.far).toBeUndefined();
    expect(two.output).toEqual({ take: "1" });
  });

  it("writes the work's 漫画のタッチ (what is set of it)", () => {
    const p = project();
    expect((requestInstruction(p, request, []).work as Record<string, unknown>).touch).toBeUndefined();
    p.backgrounds = { touch: { shade: "hatch", toneStep: 10 } };
    expect((requestInstruction(p, request, []).work as Record<string, unknown>).touch).toEqual({ shade: "hatch", toneStep: 10 });
  });

  it("says where the people and the words are, and the scene the page is in", () => {
    const p = project();
    const page = p.pages[0];
    // A figure (two strokes that touch) and a speck, in panel 1; a line of speech over it.
    page.strokes.push(
      {
        id: "s1",
        points: [
          [150, 40, 1],
          [150, 110, 1],
        ],
        widthMm: 0.5,
        closed: false,
      },
      {
        id: "s2",
        points: [
          [140, 50, 1],
          [165, 52, 1],
        ],
        widthMm: 0.5,
        closed: false,
      },
      {
        id: "s3",
        points: [
          [60, 100, 1],
          [61, 101, 1],
        ],
        widthMm: 0.5,
        closed: false,
      },
    );
    page.lines.push({
      id: "l1",
      text: "おはよう",
      kind: "speech",
      panel: "panel1",
      box: [180, 25, 210, 60],
      fontSizePt: 9,
      vertical: true,
    });
    p.scenes.push({ id: "sc1", title: "朝の教室", summary: "二人が話す", firstPage: page.id, lastPage: page.id, storyTime: "1日目 朝" });
    const [one, two] = requestInstruction(p, request, []).shots as (Shot & {
      balloons?: { boxMm: number[] }[];
      rough?: { groupsMm: number[][] };
    })[];
    expect(one.intent).toMatchObject({ scene: { title: "朝の教室", storyTime: "1日目 朝", summary: "二人が話す" } });
    expect(one.balloons?.length).toBe(1);
    const [bx0, by0, bx1, by1] = one.balloons?.[0].boxMm ?? [];
    expect(bx0 <= 180 && by0 <= 25 && bx1 >= 210 && by1 >= 60).toBe(true);
    expect(one.rough).toEqual({ groupsMm: [[140, 40, 165, 110]] });
    expect(two.balloons).toBeUndefined();
    expect(two.rough).toBeUndefined();
  });
});
