//Primitive Types
let name: string = "Utsav";
let age: number = 25;
let isActive: boolean = true;
let nothing: null = null;
let notDefined: undefined = undefined;

console.log(typeof name);
//Type inference (TS is Smart)
//What is type inference?
/**
 * Type inference is TS Ability to automatically determine the type of a variable,parameter,
 * or expression based on the value or usage, without explicit type annotations.
 *
 * Type inference is TS feature that automatically infers types from assigned values and code context,
 * reducing the need for explicit type annotations.
 */

let name2 = "Some random Name"; //inferred as string

// Any vs Unknown vs Never
let anything: any = "test "; //avoid! disables type checking
// anything.nonExistent(); //no error, dangerous!

let unknown: unknown = "test"; //safer
//unknown.length; //Error!must check first
if (typeof unknown === "string") {
  console.log(unknown.length); //Okay
}

function throwError(msg: string): never {
  throw new Error(msg); //never returns
}

//Union Types
type ID = string | number;
function printId(id: ID) {
  if (typeof id === "string") {
    console.log(id.toUpperCase()); //type narrowing
  } else {
    console.log(id.toFixed(2));
  }
}

//Literal Types
/** Literal types allows to specify the exact value of a variable, function parameter
 * or a property must hold rather than just its general type(like String, number).
 */
type Direction = "up" | "down" | "left" | "right";
type Status = "pending" | "success" | "error";

let direction: Direction = "up";

//Tuple types
/** Tuple types are a structural data type like array(which only allows a singular type of value,whereas tuples are heterogenous, allows for mixed types in fixed order */
type coOrdinates = [number, number];
type Response = [number, string | object]; //statusCode, Message/JSON

const point: coOrdinates = [10, 20];

//Arrays
const sums: number[] = [20, 30, 40];
const nameArray: string[] = ["Utsav", "SomeNames"];
const placeName: Array<string> = ["Sydney", "Adelaide"];
console.log(typeof nameArray, typeof placeName);

//Critical:Readonly
const mutable: number[] = [1, 2, 3];
mutable.push(4);
console.log(mutable);

let immutable: readonly number[];
immutable = [1, 2, 3, 4];

// immutable.push(5); //Error;
// immutable[1]=5; //Error because immutable is Readonly property

/**Object Types  */
type User = {
  name: string;
  age: number;
  email?: string; //? is for optional
  readonly id: string;
};

const user: User = {
  id: "123",
  name: "someName",
  age: 30,
};

//Index Signatures
type Dictionary = {
  [key: string]: number;
};
const scores: Dictionary = {
  math: 95,
  science: 88,
};

//record utility type (better)
type Scores = Record<string, number>;
const result: Scores = {
  math: 30,
  Science: 40,
};
