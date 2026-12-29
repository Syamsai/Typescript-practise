# TypeScript Practice

Hands-on notes and small exercises on the **fundamentals of TypeScript**.

## Contents

| File | What it covers |
|---|---|
| [`basics.ts`](basics.ts) | Annotated notes with examples (topics listed below) |
| [`todo.ts`](todo.ts) | A typed `TodoList` class with a `Todo` interface, a `Priority` union type (`"low" \| "medium" \| "high"`), default parameters and private fields |

Topics in `basics.ts`:
- type inference and annotations
- `any` vs `unknown`
- arrays and tuples
- object types
- `type` aliases vs `interface`, and `extends`
- union types and narrowing
- literal types
- function types, and optional and default parameters
- `enum` vs literal unions
- generics (`getFirst<T>`, `ApiResponse<T>`)
- classes and access modifiers, and `implements`
- `null` and `undefined` handling

## Running

```bash
# type-check
npx -p typescript tsc --noEmit --strict todo.ts

# Node.js 22.18+ can run erasable-syntax TypeScript directly
node todo.ts
```

> `basics.ts` is a notes file and is not meant to compile cleanly. Some snippets deliberately show code that TypeScript rejects, such as calling a method on an `unknown` value without narrowing it first.
