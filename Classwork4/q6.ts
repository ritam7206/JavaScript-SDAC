// q6.ts
function wrapInArray<T>(value: T): T[] {
  return [value];
}

function identity<T>(arg: T): T {
  return arg;
}

console.log(wrapInArray<string>("hello"));
console.log(wrapInArray<number>(42));
console.log(identity<boolean>(true));