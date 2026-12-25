import { expect, it } from "vitest";
import { formatSignedCLP } from "@/utils/formatCLP";

it.each([
  [6750, "+$6.750"],
  [-6750, "−$6.750"],
  [-81000, "−$81.000"],
  [0, "$0"],
  [-0.4, "$0"],
  [0.4, "$0"],
])("%s se muestra como %s", (amount, expected) => {
  // El separador de cuatro cifras depende de la versión de ICU.
  expect(formatSignedCLP(amount).replace(".", "")).toBe(
    expected.replace(".", "")
  );
});
