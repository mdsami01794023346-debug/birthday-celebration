import { describe, expect, it } from "vitest";

import {
  DEFAULT_CAT_SURPRISE,
  DEFAULT_SCENE_CONFIG,
  decodeSceneFromParam,
  encodeSceneToParam,
} from "./scene";

describe("birthday scene sharing", () => {
  it("round-trips Bengali text, symbols, and the selected scene options", () => {
    const config = {
      ...DEFAULT_SCENE_CONFIG,
      messages: ["শুভ জন্মদিন 🎂", "ভালো থেকো সবসময় 🤍"],
      direction: "ttb" as const,
      musicPreset: "romantic" as const,
      catSurprise: {
        ...DEFAULT_CAT_SURPRISE,
        enabled: false,
        delaySeconds: 12,
        cakeStyle: "matcha" as const,
      },
    };

    const decoded = decodeSceneFromParam(encodeSceneToParam(config));

    expect(decoded?.messages).toEqual(config.messages);
    expect(decoded?.direction).toBe("ttb");
    expect(decoded?.musicPreset).toBe("romantic");
    expect(decoded?.catSurprise).toEqual(config.catSurprise);
  });

  it("returns null for an invalid share value", () => {
    expect(decodeSceneFromParam("not-a-scene")).toBeNull();
  });
});