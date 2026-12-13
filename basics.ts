let userName: string = "Syam";
let age: number = 28;
let isStudent: boolean = false;

let city = "Hyderabad"; // type inference
// infer = work it out from the value

// When do you write the type?
// Value given - skip it - like line no 5
// No Value, or a parameter - write the type
let total: number;
function greet(name: string) {}

let data: any = 10; //dangerous type - useit very less

//when you don't know the type - use unknown
// for example 
// Data from an API - type unknown
let input: unknown = 'hello';

// if we use any type - don't check
// if we use unknown type - check first, then use

input.toUpperCase();

if (typeof input === "string") {
    input.toUpperCase();
}

// unknown is always better

// arrays
// every item, one type
let marks: number[] = [90, 85, 78];
let names: string[] = ["Ram", "Sita"];

// another way to write it
// number[] = Array<number>

// tuple = fixed-length array
// each position has its own type
let student: [string, number] = ["Ram", 21];

// most real data lives in objects
let user: { name: string; age: number } = {
    name: "Ram",
    age: 28
}

// type alias
type User = {
    id: number;
    name: string;
    email?: string;
    readonly createdAt: string;
};

// another way to type objects
interface Product {
    id: number;
    title: string;
    price: number;
}

// type has =, interface doesn't
// everything else works like type

// what's special about interface - extends
interface DigitalProduct extends Product {
    downloadUrl: string;
}

// the question everyone asks
// type or interface?

// use interface when
// describing an object's shape
// especially when you'll extend it

// use type when
// unions and everything else
type Id = number | string; 
// interface can't do this

// Union types
let orderId: number | string;

orderId = 101;
orderId = "A-101";
orderId = true; // ERROR

// there's a catch
// not every method exists on both
function printId(id: number | string) {
    console.log(id.toUpperCase());
}

//So, check first - will call it Narrowing
function printIdCheck(id: number | string) {
    if (typeof id === "string") {
        console.log(id.toUpperCase());
    } else {
        console.log(id.toFixed(2));
    }
}

// literal types
// A type can be exact value
type Status = "pending" | "shipped" | "delivered";

let orderStatus: Status = "delivered";

// types on functions
function getDiscount(price: number, percent: number): number {
    return (price * percent) / 100;
}

const greetname = (name: string): string => {
    return "Hello " + name;
}

// returns nothing --> then void

// optional and default parameters
function createUser(name: string, age?: number, country: string = "India") {
    return { name, age, country };
}

// a function can be a type too
type MathOp = (a: number, b: number) => number;
// very useful when you pass callbacks

const multiply: MathOp = (a, b) => a * b;
const addition: MathOp = (a, b) => a + b;

// enums = a fixed set of named values
enum Role {
    Admin,
    Editor,
    Viewer,
}
let myRole: Role = Role.Admin;

// prefer a literal union for new code
// why because
// enum - compiled to javascript - extra code generated
// literal union - compiled to javascript - simple

// Generics
// A variable for a type: T
function getFirst<T>(arr: T[]): T {
    return arr[0];
}
const n = getFirst([10, 20, 30]);
// when function calls typescript fills T from the array
// one function - works for every type
// we can use any but any type is not safe
// if we use generics it is type safety kept

// about letter <T>
// T is just a convention

// a real life example
type ApiResponse<T> = {
    success: boolean;
    data: T;
}

const userRes: ApiResponse<User> = {
    success: true,
    data: { id: 1, name: "ram", createdAt: ''}
}

// classes
class BankAccount {
    private balance: number = 10;

    // a typescript shortcut
    // public readonly owner, inside the constructor
    constructor(public readonly owner: string) {}

    deposit(amount: number): void {
        if (amount <= 0) throw new Error("Amount must be positive");
        this.balance += amount;
    }

    getBalance(): number { return this.balance };
}

// access modifers
// no keyword written = public - anywhere
// the class + classes that extend it - protected
// this class only - private

// classes can implement interfaces
// implements = a contract
interface Shape {
    area(): number;
}

class Circle implements Shape {
    constructor(private radius: number) {}
    area(): number {
        return Math.PI * this.radius * this.radius;
    }
}

// the cause of so many crashes
// null and undefined

// honest return types
function findUser(id: number): User | undefined {
    return id === 1 ? u1 : undefined;
}

const found = findUser(2);
console.log(found.name);

// ?. - optional chaining
console.log(found?.name);

// ?? - null coalescing
const displayName = found?.name ?? "Guest";

// Utility types
// - helper types that ships with Typescript
type Partial<T> = {
    [P in keyof T]?: T[P];
}
// - Partial, Pick, Omit, Record
// the four you'll use most

type UpdatedUser = Partial<User>;
// here all properties in User become optional

type UserPreview = Pick<User, "id" | "name">;
// either one only will take id or name

type PublicUser = Omit<User, "email">;
// everything except email

type MarksByStudent = Record<string, number>;
// new types from existing type - no rewriting
