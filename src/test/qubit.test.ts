import { describe, expect, it } from "vitest";
import { measureQubit, qubitState } from "@/lib/qubit";

describe("qubit demonstration", () => {
  it("starts with equal probability for both states", () => {
    expect(qubitState(90).probabilityZero).toBeCloseTo(0.5);
    expect(qubitState(90).alpha.toFixed(2)).toBe("0.71");
    expect(qubitState(90).beta.toFixed(2)).toBe("0.71");
  });
  it("measures zero at the zero-state endpoint", () => {
    expect(qubitState(0).probabilityZero).toBe(1);
    expect(measureQubit(0, 0.99)).toBe(0);
  });
  it("measures one at the one-state endpoint", () => {
    expect(qubitState(180).probabilityZero).toBeCloseTo(0);
    expect(measureQubit(180, 0.01)).toBe(1);
  });
  it("samples according to the selected state probability", () => {
    expect(measureQubit(90, 0.25)).toBe(0);
    expect(measureQubit(90, 0.75)).toBe(1);
  });
});
