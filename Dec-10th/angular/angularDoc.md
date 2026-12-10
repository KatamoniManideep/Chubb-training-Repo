# Angular

## What is Angular?

Angular is a TypeScript-based web application framework developed and maintained by Google. It is designed for building dynamic, scalable web applications, especially single-page applications (SPAs).

Unlike a UI-only library, Angular provides an opinionated framework with built-in routing, forms, an HTTP client, dependency injection, testing utilities, and CLI tooling.

![Overview of Angular architecture](image.png)

## Why use Angular?

Angular is commonly used for medium-to-large applications, including enterprise projects, because it provides:

- **End-to-end tooling and conventions:** Angular CLI scaffolding and built-in solutions give teams a consistent way to build and maintain applications.
- **A TypeScript foundation:** Static typing helps catch errors early and supports editor autocomplete and refactoring.
- **Maintainability and scalability:** Separating components, templates, and services makes code easier to understand, test, and maintain.
- **Reactive and modern capabilities:** Angular supports RxJS observables, signals, lazy loading, and standalone components, as well as NgModules.

## Component-Driven Architecture

Component-Driven Architecture (CDA) is an approach to building user interfaces from independent, reusable components. Examples include navigation bars, search bars, cards, and data tables.

Components form a hierarchy: parent components can contain child components, creating a tree from the application root to individual UI elements. A component typically combines a template, styles, and TypeScript behavior.

Components can pass data down through inputs and communicate events up through outputs.

![Angular component, module, and data-binding relationships](image-1.png)

## Routing

Routing maps browser URLs to views or components. In a single-page application, this lets users navigate between screens without a full-page browser reload.

### Core building blocks

- **Routes:** Configuration rules that map URL paths—including parameters, wildcards, and nested paths—to components.
- **Router outlet:** The `<router-outlet>` element marks where Angular renders the active route's component.
- **Navigation and links:** Use `routerLink` for declarative navigation or the `Router` service for programmatic navigation.
