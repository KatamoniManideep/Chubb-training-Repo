# Angular State Management – NgRx

## 1. What is NgRx?

NgRx is a state management library for Angular based on Redux and RxJS. It provides a centralized Store to manage application data and allows multiple components to access and share data efficiently.

![NgRx Architecture](https://ngrx.io/generated/images/guide/store/state-management-lifecycle.png)

**Benefits:**
- Centralized state management.
- Easy communication between components.
- Predictable state updates.
- Easier debugging and testing.

## 2. What is an Action?

An Action represents an event that occurs in an application. It describes what happened and can carry additional data (payload) to the Store.

Examples: Login, Logout, Increment, Load Users.

Actions are created using `createAction()`.

```typescript
export const increment = createAction('[Counter] Increment');

export const setCount = createAction(
  '[Counter] Set Count',
  props<{ value: number }>()
);
```

## 3. What is a Reducer?

A Reducer is a pure function that takes the current state and an action and returns a new updated state.

It determines how the application state changes based on dispatched actions. Reducers should not directly modify the existing state or perform API calls.

Created using `createReducer()` and `on()`.

```typescript
export const counterReducer = createReducer(
  0,
  on(increment, state => state + 1)
);
```

## 4. What is an Effect?

An Effect handles side effects such as API calls, HTTP requests, and asynchronous operations.

It listens for specific actions, performs the required operation, and dispatches another action with the result.

For example, when a component dispatches `loadUsers`, an Effect calls the API and dispatches `loadUsersSuccess` after receiving the data.

```typescript
loadUsers$ = createEffect(() =>
  this.actions$.pipe(
    ofType(loadUsers),
    exhaustMap(() =>
      this.userService.getUsers().pipe(
        map(users => loadUsersSuccess({ users }))
      )
    )
  )
);
```

## 5. What is State?

State represents the current data of an application at a particular point in time.

In NgRx, the state is maintained centrally inside the Store. Components can access the required data using selectors.

For example, an application state might contain:
- User details
- Product information
- Shopping cart items
- Authentication status

```typescript
export interface AppState {
  count: number;
  username: string;
}

export const initialState: AppState = {
  count: 0,
  username: 'John'
};
```

