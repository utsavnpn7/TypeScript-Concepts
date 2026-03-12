# TypeScript Edge Cases & Advanced Patterns

## Edge Case 1: Union vs Intersection

### Union (`|`) — OR
```ts
type StringOrNumber = string | number;

let a: StringOrNumber = "test";
a = 123;
```

### Intersection (`&`) — AND
```ts
type Person = { name: string };
type Employee = { employeeId: string };
type PersonEmployee = Person & Employee;

const worker: PersonEmployee = {
  name: "Alice",
  employeeId: "E123",
};
```

## Edge Case 2: Narrowing with Array.isArray
```ts
function processValue2(value: string | string[]) {
  if (Array.isArray(value)) {
    value.forEach(item => console.log(item));
  } else {
    console.log(value.toUpperCase());
  }
}
```

## Edge Case 3: Control Flow Analysis
```ts
function example(x: string | number) {
  if (typeof x === "string") {
    return x.length;
  }
  return x.toFixed(2);
}
```

## Edge Case 4: Non-null Assertion Operator
```ts
function getLengthSafe(str: string | null): number {
  if (str === null) return 0;
  return str.length;
}
```

## Edge Case 5: Optional Chaining
```ts
function getName(data: DeepNested): string {
  return data.user?.profile?.name ?? "Unknown";
}
```

## Advanced: Generic Type Guards
```ts
function isArrayOf<T>(
  value: unknown,
  check: (item: unknown) => item is T
): value is T[] {
  return Array.isArray(value) && value.every(check);
}
```

## Practical Pattern: Result Type
```ts
type Result<T> =
  | { success: true; value: T }
  | { success: false; error: string };
```
