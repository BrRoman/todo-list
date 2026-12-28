import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

// We need scrollIntoView in App.test.tsx, but jsdom doesn't implement layout APIs, so we add it:
window.Element.prototype.scrollIntoView = vi.fn();

afterEach(() => cleanup());
