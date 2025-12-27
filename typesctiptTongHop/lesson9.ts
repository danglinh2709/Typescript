let ten: string = 'linh and "her boyfriend"';

console.log("<<<< check name = ", ten);

// khai báo kiểu object
let nguoi: { ten: string; tuoi: number } = { ten: "linh", tuoi: 20 };
console.log("<<<< check nguoi = ", nguoi);

// khai báo kiểu array
let arr: (number | string | boolean)[] = [1, 2, 3, 4, 5];
arr.push(6);
arr.push("linh");

arr.push(true);
console.log("<<<< check arr = ", arr);

// khai báo kiểu tuple: (thứ tự)
let arr2: [string, number, boolean] = ["linh", 20, true];
console.log("<<<< check arr2 = ", arr2);
// tham số optional (có type hoặc kh (?), đặt cuối. vd: boolean?)

//Enum type (kiểu liệt kê)
enum Color {
  RED = "red",
  GREEN = "green",
  BLUE = "blue",
  YELLOW = "yellow",
}

let a = Color.GREEN;
let b = Color.RED;
console.log("<<<< check enum = ", a, b);

// any type (bất kỳ): when use you don't know the type of data
let bien: any = 10;
bien = "linh";
bien = true;
console.log("<<<< check any = ", bien); // không nên dùng nhiều

// void type: hàm không trả về giá trị gì
function showMessage(): void {
  console.log("hello");
}

const sum = (a: number, b: number): number => {
  return a + b; // must return a number
};

// never type: hàm không bao giờ trả về giá trị
// use for trình complier
// function showError2(): never {
//   throw new Error("Error message");
// }

// function handleExpection(errorMessage: string): never {
//   throw new Error(errorMessage);
// }
// handleExpection("Something went wrong!");

// union type: kiểu hỗn hợp
let id: number | string;
id = 10;
id = "10A";
// id = true; // Error: Type 'boolean' is not assignable to type 'string | number'
console.log(">>> check id: ", id);

// type alias: đặt tên cho kiểu dữ liệu
type ID = number | string;
function addNumberorString(
  a: ID, // thay thế number | string
  b: ID
): number | string {
  if (typeof a === "number" && typeof b === "number") {
    return a + b;
  }
  if (typeof a === "string" && typeof b === "string") {
    return a.toString() + b.toString(); // nối chuỗi: return a.concat(b);
  }
  throw new Error("Parameters must be of the same type");
}

console.log(">>> check addNumberorString: ", addNumberorString(10, 20));
console.log(
  ">>> check addNumberorString: ",
  addNumberorString("linh", "nguyen")
);

// rest parameter: tham số còn lại
// chỉ có 1 rest parameter trong hàm và phải đặt cuối cùng
function getTotal(...numbers: number[]): number {
  let total = 0;
  numbers.forEach((num) => {
    total += num;
  });
  return total;
}
console.log(getTotal(0));
console.log(">>> check getTotal: ", getTotal(1, 2, 3, 4, 5, 6, 7, 8, 9, 10));

//vd2
function multiply(n: number, ...m: number[]) {
  return m.map((x) => n * x);
}
const test = multiply(10, 1, 2, 3, 4, 5);
console.log(">>> check test: ", test);
console.log(">>> check multiply: ", multiply(2, 1, 2, 3, 4, 5));

//vd3
function Greet(grerting: string, ...names: string[]) {
  return names.map((name) => `${grerting} ${name}`);
}
const res = Greet("Hello", "Linh", "Nguyen", "Anh");
console.log(">>> check res: ", res);
console.log(">>> check Greet: ", Greet("Hi", "A", "B", "C"));

//readonly
class Car {
  readonly brand: string;
  constructor(brand: string) {
    this.brand = brand;
  }
  getBrand(): string {
    return this.brand;
  }
  setBrand(brand: string): void {
    // this.brand = brand;
    // // Error: Cannot assign to 'brand' because it is a read-only property.
  }
}
let car = new Car("Toyota");
console.log(">>> check car: ", car);
console.log(">>> check getBrand: ", car.getBrand());
// car.setBrand("Honda"); // Error: Cannot assign to 'brand' because it is a read-only property.
// console.log(">>> check car after setBrand: ", car);

//class
class Person {
  public id: number;
  private firstName: string;
  private lastName: string;

  constructor(id: number, firstName: string, lastName: string) {
    this.id = id;
    this.firstName = firstName;
    this.lastName = lastName;
  }

  getFullName(): string {
    return `calling method:${this.firstName} ${this.lastName}`;
  }
  setFirstName(firstName: string): void {
    this.firstName = firstName;
  }
  getId(): number {
    return this.id;
  }
  setId(id: number): void {
    this.id = id;
  }
}

let linh = new Person(1, "Linh", "Nguyen");
console.log(">>> check linh: ", linh);
console.log(">>> check getFullName: ", linh.getFullName());

// inheritance kế thừa
class Employee extends Person {
  //extends: kế thừa, super: gọi lớp cha, this: lớp con
  private jobTitle: string;
  constructor(
    id: number,
    firstName: string,
    lastName: string,
    jobTitle: string
  ) {
    super(id, firstName, lastName); // gọi constructor lớp cha, super là this của lớp cha
    this.jobTitle = jobTitle;
  }
  getJobTitle(): string {
    return this.jobTitle;
  }
  setJobTitle(jobTitle: string): void {
    this.jobTitle = jobTitle;
  }
}
let emp = new Employee(2, "Anh", "Tran", "Developer");
console.log(">>> check emp: ", emp);
console.log(">>> check getFullName emp: ", emp.getFullName());
console.log(">>> check getJobTitle emp: ", emp.getJobTitle());

// abstract class: lớp trừu tượng
// không thể khởi tạo đối tượng từ lớp trừu tượng
// dùng làm lớp cha cho các lớp con khác
abstract class Animal2 {
  abstract makeSound(): void; // phương thức trừu tượng, không có thân hàm
  move(): void {
    console.log("Animal is moving");
  }
}
class Dog2 extends Animal2 {
  makeSound(): void {
    console.log("Woof! Woof!");
  }
}
class Cat2 extends Animal2 {
  makeSound(): void {
    console.log("Meow! Meow!");
  }
}
// let animal = new Animal2(); // Error: Cannot create an instance of an abstract class.
let dog2 = new Dog2();
dog2.makeSound();
dog2.move();

// polymorphism đa hình
// cùng một phương thức nhưng có nhiều cách triển khai khác nhau
// vd: phương thức makeSound() của lớp Animal, Dog, Cat,
// khi gọi phương thức makeSound() của đối tượng Dog, Cat sẽ gọi phương thức của lớp con thay vì phương thức của lớp cha Animal
class Animal {
  makeSound(): void {
    console.log("Animal sound");
  }
}
class Dog extends Animal {
  makeSound(): void {
    console.log("Woof! Woof!");
  }
}
class Cat extends Animal {
  makeSound(): void {
    console.log("Meow! Meow!");
  }
}
let myDog: Animal = new Dog();
let myCat: Animal = new Cat();
myDog.makeSound();
myCat.makeSound();

// interface: giao diện
interface IShape {
  firstname?: string; // optional
  lastname?: string; // optional
  getArea(): number;
}
class Rectangle implements IShape {
  //implements: thực thi interface,
  private width: number;
  private height: number;
  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
  }
  getArea(): number {
    return this.width * this.height;
  }
}
class Circle implements IShape {
  //implements: thực thi interface
  private radius: number;
  constructor(radius: number) {
    this.radius = radius;
  }
  getArea(): number {
    return Math.PI * this.radius * this.radius;
  }
}

// static: thuộc tính hoặc phương thức tĩnh
// không cần khởi tạo đối tượng vẫn có thể truy cập được
// thường dùng cho các hàm tiện ích (utility functions)
class MathUtil {
  static PI: number = 3.14;
  static calculateCircumference(diameter: number): number {
    return this.PI * diameter;
  }
}
console.log(">>> check MathUtil.PI: ", MathUtil.PI);
console.log(
  ">>> check MathUtil.calculateCircumference: ",
  MathUtil.calculateCircumference(10)
);

// generic: kiểu tổng quát
function getArray<T>(items: T[]): T[] {
  return new Array<T>().concat(items);
}
let numberArray = getArray<number>([1, 2, 3, 4, 5]);
let stringArray = getArray<string>(["Linh", "Nguyen", "Anh"]);
console.log(">>> check numberArray: ", numberArray);
console.log(">>> check stringArray: ", stringArray);

// interface với generic
interface Pair<K, V> {
  key: K;
  value: V;
}
let pair1: Pair<number, string> = { key: 1, value: "Linh" };
console.log(">>> check pair1: ", pair1);
