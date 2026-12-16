![alt text](image.png)
# Angular Component Lifecycle

An overview of the component instantiation, change detection, content/view initialization, and cleanup stages shown in the lifecycle diagram.

## Lifecycle Flow

1. **Instantiation**
   - `constructor`
2. **Input Changes**
   - `ngOnChanges`
3. **Initialization**
   - `ngOnInit`
4. **Change Detection, Content & View Hooks**
   - `ngDoCheck`
   - `ngAfterContentInit`
   - `ngAfterContentChecked`
   - `ngAfterViewInit`
   - `ngAfterViewChecked`
5. **Cleanup**
   - `ngOnDestroy`

## Quick Reference

| Stage | Hook / Method | When It Runs | Common Use |
| :--- | :--- | :--- | :--- |
| 1 | `constructor` | When Angular instantiates the class | Dependency injection and basic field setup (avoid heavy logic or `@Input()` reliance here) |
| 2 | `ngOnChanges` | Before `ngOnInit` (if inputs are set) and whenever a bound input property changes | Reacting to changes in `@Input()` values |
| 3 | `ngOnInit` | Once, after the first `ngOnChanges` | Component initialization, fetching initial data, setting up state |
| 4 | `ngDoCheck` | During every change detection run | Custom change detection or inspecting mutated objects/collections |
| 4 | `ngAfterContentInit` | Once after projected content (`ng-content`) is initialized | Responding to initial projected content |
| 4 | `ngAfterContentChecked` | After every check of projected content | Verifying or reacting to updates in projected content |
| 4 | `ngAfterViewInit` | Once after the component's view and child views are initialized | Accessing child components/elements (`@ViewChild`) and DOM/view setup |
| 4 | `ngAfterViewChecked` | After every check of the component's view and child views | Reacting to view updates (keep light to avoid loops) |
| 5 | `ngOnDestroy` | Just before Angular destroys the component | Unsubscribing from observables, clearing timers, and releasing resources |

