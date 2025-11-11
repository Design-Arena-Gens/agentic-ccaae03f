import "@testing-library/jest-dom/vitest";

class MockIntersectionObserver implements IntersectionObserver {
  readonly root: Element | Document | null = null;

  readonly rootMargin: string = "";

  readonly thresholds: ReadonlyArray<number> = [];

  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }

  disconnect(): void {
    // noop
  }

  observe(): void {
    // noop
  }

  unobserve(): void {
    // noop
  }

  constructor() {
    // noop
  }
}

if (typeof window !== "undefined" && !("IntersectionObserver" in window)) {
  // @ts-expect-error assigning to readonly global
  window.IntersectionObserver = MockIntersectionObserver;
}
