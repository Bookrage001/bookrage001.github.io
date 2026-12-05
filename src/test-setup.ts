// Global setup for the Vitest unit-test builder (angular.json > test > setupFiles).
// Runs after zone.js and the Angular TestBed are initialised.

// jsdom has no canvas implementation: HTMLCanvasElement.getContext() returns
// null, which crashes echarts (used by LineGraphComponent) on init. Return a
// no-op 2D context instead. Properties echarts assigns (e.g. `dpr`, `font`)
// are stored; any method call is a no-op that returns the context so chained
// calls (createLinearGradient(...).addColorStop(...)) keep working.
function createNoopCanvasContext(canvas: HTMLCanvasElement): CanvasRenderingContext2D {
  const state: Record<PropertyKey, unknown> = {
    canvas,
    measureText: (text: string) => ({ width: text.length }),
    getImageData: (_x: number, _y: number, w: number, h: number) => ({
      width: w,
      height: h,
      data: new Uint8ClampedArray(Math.max(0, w * h * 4)),
    }),
    getLineDash: () => [],
  };

  const context: CanvasRenderingContext2D = new Proxy(state, {
    get: (target, prop) => (prop in target ? target[prop] : () => context),
    set: (target, prop, value) => {
      target[prop] = value;
      return true;
    },
  }) as unknown as CanvasRenderingContext2D;

  return context;
}

Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
  configurable: true,
  writable: true,
  value: function (this: HTMLCanvasElement) {
    return createNoopCanvasContext(this);
  },
});
