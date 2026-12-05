---
description: "Use when writing or updating Angular unit tests, component specs, or TestBed setup in src. Covers standalone component testing, minimal Vitest specs, and test-environment pitfalls in this repo."
name: "Angular Test Guidelines"
applyTo: "src/**/*.spec.ts"
---
# Angular Test Guidelines

- Treat most app components as standalone. When updating specs for standalone components, prefer `imports: [ComponentUnderTest]` in `TestBed.configureTestingModule()` instead of `declarations`.
- Keep unit specs small and behavior-focused. This repo commonly uses a basic `should create` test as a baseline, then adds only the assertions needed for the touched behavior.
- Use one async setup style per file: either `waitForAsync(() => TestBed.configureTestingModule(...).compileComponents())` plus a second `beforeEach`, or a single `async` `beforeEach` that compiles before creating the fixture.
- Create the fixture after compilation, then call `fixture.detectChanges()` before assertions that depend on bindings or lifecycle hooks.
- Mock router, Material, and service dependencies as lightly as possible so tests stay readable. Use `provideRouter([])` when a template uses `routerLink`, and `provideHttpClient()` + `provideHttpClientTesting()` for anything that reaches `HttpClient` (not the deprecated `HttpClientTestingModule`).
- Specs run under Vitest with globals (`describe`, `it`, `expect`, `vi`); no imports needed. Use `vi.spyOn` / `vi.fn`, never Jasmine's `spyOn` or `jasmine.*`.
- Tests run in jsdom, not a browser. Shared stubs for missing browser APIs live in `src/test-setup.ts` (currently a no-op canvas 2D context so echarts can initialise); add new global stubs there rather than per spec.
- `waitForAsync` works (zone.js and its Vitest patch are loaded as test polyfills). Prefer `async`/`await` for new specs; for timers prefer `vi.useFakeTimers()` over `fakeAsync`.
