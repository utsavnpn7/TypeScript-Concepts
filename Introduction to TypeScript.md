# Introduction to TypeScript

## Primitive Types in TypeScript

```TS
let name:string = "someName";
let someNumber:number = 1234;
let someBoolean:boolean = false;
let someNull:null =null ;
let someUndefined:undefined = undefined;
```

## Type Inference

```TS
let name = "someName" //inferred as string type
let number = 13245 //inferred as number type
```

## Any vs unknown vs never

### Any

```TS
let anything:any = "anything" //set to any type is not recommended because type checking is avoided.
anything.setException() // will throw error at compilation time.
```

### Unknown

```TS
let unknownVariable:unknown = "unknown" //This is Safer
//Unknown.length might throw error so,
if(typeof unknownVariable === "string"){
    return unknownVariable.toUpperCase()
}else{
    return unknownVariable.toFixed(2)
}
```

### Never

```TS
const throwError = (msg:string):never=>{
throw new Error("message") //  Never Returns anything
}
```

## Union Types

```ts
type ID = number | string;
const printID = (id: ID) => {
  if (typeof id === "string") {
    return id.toUpperCase();
  } else {
    return id.toFixed(2);
  }
};
```
