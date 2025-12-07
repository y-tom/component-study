import { NextResponse } from 'next/server';

export function GET(request: Request) {
  const json = {
    message: "Hello API!"
  };
  return NextResponse.json(json);
}
