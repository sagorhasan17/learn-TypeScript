// ১. Number
let age: number = 25;
let price: number = 99.99;

// ২. String
let city: string = 'Dhaka';

// ৩. Boolean
let isStudent: boolean = true;
let isAdmin: boolean = false;

// ৪. Array
let numbers: number[] = [1, 2, 3, 4, 5];
let names: string[] = ['Rakib', 'Sakib', 'Rifat'];

// ৫. Tuple
let person: [string, number] = ['Rakib', 25];

// ৬. Enum
enum Color {
  Red,
  Green,
  Blue,
}
let myColor: Color = Color.Green;

// ৭. Any
let data: any = 'Hello';
data = 123;
data = true;

// ৮. Unknown
let value: unknown = 'Hello';
value = 123;
// if (typeof value === "string") {
//   console.log(value.toUpperCase());
// }

// ৯. Void
function greet(): void {
  console.log('Hello World');
}
greet();

// ১০. Never
function throwError(message: string): never {
  throw new Error(message);
}
// throwError("Something went wrong");

// ১১. Object
let user: { name: string; age: number } = {
  name: 'Rakib',
  age: 25,
};

// ১২. Union
let id: string | number;
id = '101';
id = 101;

// ১৩. Intersection
type Person = { name: string };
type Employee = { salary: number };
let staff: Person & Employee = {
  name: 'Rakib',
  salary: 20000,
};

// ১৪. Literal
let direction: 'left' | 'right' | 'up' | 'down';
direction = 'left';

// ১৫. Type Alias
type UserID = string | number;
let userId: UserID = 101;
let anotherUser: UserID = 'abc123';

// ১৬. Interface
interface User {
  name: string;
  age: number;
}
let student: User = {
  name: 'Rakib',
  age: 22,
};
