import { NextResponse } from 'next/server';
import type { FizzBuzzInterface } from "@/answers";

function fizzBuzz(num: number): FizzBuzzInterface {
  if (num % 3 == 0 && num % 5 == 0) {
    return {answer: "fizzbuzz", color: "green", size: 100};
  } else if (num % 3 == 0) {
     return {answer: "fizz", color: "blue", size: 50};
  } else if (num % 5 == 0) {
     return {answer: "buzz", color: "red", size: 25};
  } else {
     return {answer: num, color: "black", size: 10};
  }
}

export function GET(
  request: Request,
  context: { params: { num: string } }
) {
  console.log(context.params.num);

  const parsedNum = parseInt(context.params.num, 10);
  if (Number.isInteger(parsedNum)) {
    return NextResponse.json(fizzBuzz(parsedNum));
  } else {
    return NextResponse.json(null, { status: 400 });
  }
}
