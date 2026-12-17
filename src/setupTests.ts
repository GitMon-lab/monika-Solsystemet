// Ger oss extra kontroller som toBeInTheDocument() och toHaveTextContent()
import "@testing-library/jest-dom/vitest"; // laddar in matchers
import { afterEach } from "vitest"; // afterEach = kod som körs efter varje test
import { cleanup } from "@testing-library/react"; // tar bort renderade komponenter

// Städa efter varje test, annars staplas komponenterna på varandra.
afterEach(() => { // registrera en funktion som körs efter varje test
  cleanup(); // riv ner det som render() ritade
});
