import { NextResponse } from "next/server";

export const GET = async () => {
  const users = [
    { id: 1, name: "Rahul", age: 25 },
    { id: 2, name: "Priya", age: 28 },
    { id: 3, name: "Amit", age: 22 },
    { id: 4, name: "Sneha", age: 30 },
    { id: 5, name: "Karan", age: 26 },
    { id: 6, name: "Neha", age: 24 },
    { id: 7, name: "Arjun", age: 32 },
    { id: 8, name: "Pooja", age: 27 },
    { id: 9, name: "Vikram", age: 29 },
    { id: 10, name: "Ananya", age: 23 },
  ];

  return NextResponse.json(users);
};
