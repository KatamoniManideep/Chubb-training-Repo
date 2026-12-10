1. What is Angular?

Angular is a TypeScript-based web application framework developed and maintained by Google for building dynamic, scalable web applications—especially Single-Page Applications (SPAs). Rather than just a UI library, Angular provides a complete, opinionated structure out of the box (routing, forms, HTTP client, dependency injection, testing utilities, and CLI tooling).

![alt text](image-1.png)

2. Advantages of using Angular Framework

Angular is widely used in medium-to-large and enterprise web applications because of how it structures code and workflows:
-> End-to-End Tooling & Conventions: Consistent project structure, Angular CLI      scaffolding, and built-in solutions for common needs reduce "library fatigue".
-> TypeScript Foundation: Strong typing catches errors early during development and improves IDE autocomplete and refactoring.
-> Maintainability & Scalability: Clear separation of concerns (components, templates, services, and dependency injection) makes large codebases easier to test and maintain over time.
-> Reactive & Modern Capabilities: Supports RxJS observables/streams, signals/modern reactivity, lazy loading, and standalone components alongside NgModules.

3. What is Component Driven Architecture (CDA)?

Component-Driven Architecture is a design approach where you build a user interface by breaking it down into independent, reusable, and self-contained components (such as a navbar, search bar, card, or data table) rather than monolithic pages.
-> Tree Structure: A parent component can embed child components, forming a hierarchical component tree from a root component down to leaf UI elements.
-> Encapsulation & Reusability: Each component typically pairs its view template (HTML), styling (CSS/SCSS), and behavior/state logic (TypeScript), passing data down (inputs) and emitting events up (outputs).

![alt text](image.png)

4. What is Routing in Angular?

Routing is the mechanism that maps browser URLs to views/components so users can navigate between different screens in a Single-Page Application without triggering a full-page browser reload.
Core Building Blocks:
-> Routes: Configuration rules mapping URL paths (including parameters, wildcards, and nested/child routes) to components.
-> Router Outlet (<router-outlet>): The placeholder in a template where the active route's component is dynamically rendered.
-> Navigation & Links:Declarative links (routerLink) or programmatic navigation via the Router service.