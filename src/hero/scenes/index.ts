import type { VariantId } from "../meta";
import { createDiya } from "./diya";
import { createKabootar } from "./kabootar";
import { createPeacock } from "./peacock";
import type { Scene } from "./types";

export function createScene(id: VariantId): Scene {
  switch (id) {
    case "peacock":
      return createPeacock();
    case "diya":
      return createDiya();
    case "kabootar":
      return createKabootar();
  }
}
