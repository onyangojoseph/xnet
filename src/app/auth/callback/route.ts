import {NextResponse,type NextRequest} from "next/server";
import {createClient} from "@/lib/supabase/server";
function safeNext(value:string|null){return value&&value.startsWith("/")&&!value.startsWith("//")?value:"/dashboard";}
export async function GET(request:NextRequest){
 const {searchParams,origin}=new URL(request.url),code=searchParams.get("code");
 if(!code)return NextResponse.redirect(new URL("/login?error=The confirmation link is invalid or has expired.",origin));
 const supabase=await createClient(),{error}=await supabase.auth.exchangeCodeForSession(code);
 if(error)return NextResponse.redirect(new URL("/login?error=The confirmation link is invalid or has expired.",origin));
 return NextResponse.redirect(new URL(safeNext(searchParams.get("next")),origin));
}