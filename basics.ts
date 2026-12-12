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