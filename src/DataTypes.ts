//Primitive Data Types

let name: string = "Utsav";
let number: number = 10;
let isAllowed: boolean = true;
let bigNumber: bigint = 9007199254740991n;
const secretKey = Symbol("secret");
console.log(secretKey);
let newNull: null;
let newUndefined: undefined;

//Built in Special Types
let any: any = "can be anything, type checking is disabled.";
let unknown: unknown =
  "can be anything, type checking is enabled during calculation";
//function specific
//never is used when function do not have reachable end point.
const arrowfunction = (message: string): never => {
  throw new Error(message);
};
//void used when function is not returning anything
const s_arrowfunction = (message: string): void => {
  console.log("never returns a value");
};
