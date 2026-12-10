# Angular Overview

## 1. What is Angular?

Angular is a TypeScript-based web application framework developed and maintained by Google for building dynamic, scalable web applications—especially Single-Page Applications (SPAs). Rather than just a UI library, Angular provides a complete, opinionated structure out of the box (routing, forms, HTTP client, dependency injection, testing utilities, and CLI tooling).

Beyond rendering views in the browser, Angular standardizes how teams organize code, manage state and side effects, handle client-side navigation, and prepare builds for production. This cohesive architecture reduces guesswork across teams and makes onboarding straightforward on long-lived projects.

![Angular Overview Diagram](image-1.png)

## 2. Advantages of Using Angular Framework

Angular is widely used in medium-to-large and enterprise web applications because of how it structures code and workflows:

* **End-to-End Tooling & Conventions:** Consistent project structure, Angular CLI scaffolding, build pipelines, and built-in solutions for common needs reduce "library fatigue" and keep multi-developer codebases uniform.
* **TypeScript Foundation:** Strong typing catches errors early during development, clarifies contracts between modules, and improves IDE autocomplete, navigation, and safe refactoring.
* **Maintainability & Scalability:** Clear separation of concerns (components, templates, services, and dependency injection) makes large codebases easier to test, isolate bugs in, and maintain over time as features grow.
* **Reactive & Modern Capabilities:** Supports RxJS observables/streams for asynchronous data flows, signals and modern reactivity, lazy loading for smaller initial bundles, and standalone components alongside NgModules.

## 3. What is Component-Driven Architecture (CDA)?

Component-Driven Architecture is a design approach where you build a user interface by breaking it down into independent, reusable, and self-contained components (such as a navbar, search bar, card, or data table) rather than monolithic pages.

* **Tree Structure:** A parent component can embed child components, forming a hierarchical component tree from a root component down to leaf UI elements, allowing complex layouts to be composed from smaller building blocks.
* **Encapsulation & Reusability:** Each component typically pairs its view template (HTML), scoped styling (CSS/SCSS), and behavior/state logic (TypeScript), passing data down (inputs) and emitting events up (outputs) so components can be reused across screens without unintended style or state leaks.

![Component-Driven Architecture Diagram](image.png)

## 4. What is Routing in Angular?

Routing is the mechanism that maps browser URLs to views/components so users can navigate between different screens in a Single-Page Application without triggering a full-page browser reload. It also enables deep linking, bookmarkable states, and clean separation of feature views as an application expands.

### Core Building Blocks

* **Routes:** Configuration rules mapping URL paths (including route parameters, wildcards, redirects, and nested/child routes) to components, often paired with route guards or lazy-loaded feature routes.
* **Router Outlet (`<router-outlet>`):** The placeholder in a template where the active route's component is dynamically rendered when the URL changes.
* **Navigation & Links:** Declarative links (`routerLink`) in templates or programmatic navigation via the `Router` service in TypeScript code, supporting query parameters and active link styling.