import { NextResponse } from "next/server";


export function GET(){
    return NextResponse.json({message: "Hello from API made i n NextJS!"})
}

export async function POST(req: Request){
    const response = await req.json();
    const name = response.name;

    return NextResponse.json({message: `Hello ${name} from API made in NEXTJS!`});
}