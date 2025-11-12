// Type Extend করার জন্য Type Interface ইউজ করবো

type User = {
  name: string;
  age: number;
};

// Interface: object type: array, object, function

interface IUser {
  name: string;
  age: number;
}

type Role = {
  role: "admin" | "user";
};

type UserWithRole = User & Role;

interface IUserWithRole extends IUser {
  role: "admin" | "user";
}

const user1: IUserWithRole = {
  name: "Mr. X",
  age: 100,
  role: "admin",
};
const user2: IUser = {
  name: "Mr. Y",
  age: 102,
};

type IsAdmin = boolean;
const isAdmin: IsAdmin = false;

// Primitive Type এ Interface ব্যবহার করতে পারবো না।
// function

type Add = (num1: number, num2: number) => number;

interface IAdd {
    (num1: number, num2: number): number
}
const add: Add = (num1, num2) => num1 + num2;

type friends = string[];
interface IFriends {
  [index: number]: string; // Index Feature
}
const friends = ["A", "B", "C"];
