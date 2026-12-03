import { describe, expect, test, vi } from "vitest";
import { FakePointerEvent, getPointerEvent } from "../src";

describe("FakePointerEvent", () => {
  test("getPointerEvent sets the coordinates and pointerId to 0 by default", () => {
    const e: FakePointerEvent = getPointerEvent("pointerdown");
    expect(e).toBeTruthy();
    expect(e.x).toBe(0);
    expect(e.pointerId).toBe(0);
  });

  test("constructor without an init dictionary matches the defaults of the jsdom PointerEvent", () => {
    const fake = new FakePointerEvent("pointerdown");
    const native = new PointerEvent("pointerdown");
    // tiltX and tiltY are excluded: jsdom leaves them undefined, and the spec requires 0 when the hardware does not report tilt.
    const keys = [
      "pointerId",
      "width",
      "height",
      "pressure",
      "tangentialPressure",
      "twist",
      "pointerType",
      "isPrimary",
    ] as const;
    for (const key of keys) {
      expect(fake[key], key).toBe(native[key]);
    }
  });

  test("getPointerEvent defaults match the primary mouse pointer of a browser", () => {
    const e = getPointerEvent("pointerdown");
    expect(e.width).toBe(1);
    expect(e.height).toBe(1);
    expect(e.pointerType).toBe("mouse");
    expect(e.isPrimary).toBe(true);
  });

  test("getPointerEvent sets the pointerId of the init dictionary", () => {
    const e: FakePointerEvent = getPointerEvent("pointerdown", {
      x: 100,
      y: 100,
      offsetX: 150,
      offsetY: 150,
      pointerId: 1,
    });
    expect(e.pointerId).toBe(1);
  });

  test("a listener on a canvas receives the dispatched FakePointerEvent with its pointerId", () => {
    const eventArgs = {
      x: 100,
      y: 105,
      offsetX: 150,
      offsetY: 155,
      pointerId: 100,
      pageX: 0,
      pageY: 5,
    };
    const e = getPointerEvent("pointerdown", { ...eventArgs });
    const mockCallback = vi.fn((e) => e);
    const canvas = document.createElement("canvas");
    canvas.addEventListener("pointerdown", mockCallback);

    canvas.dispatchEvent(e);
    expect(mockCallback).toHaveBeenCalledTimes(1);
    expect(mockCallback).toHaveBeenLastCalledWith(e);
    expect(mockCallback.mock.calls[0][0].pointerId).toBe(eventArgs.pointerId);
  });
});
