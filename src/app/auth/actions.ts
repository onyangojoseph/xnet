"use server";
import {redirect} from "next/navigation";
import {createClient} from "@/lib/supabase/server";
import {normaliseEmail,validateCredentials,validateDisplayName} from "@/lib/identity/validation";
const siteUrl=()=>process.env.NEXT_PUBLIC_SITE_URL??"http://localhost:3000";
function fail(path:string,message:string):never{redirect(path+"?error="+encodeURIComponent(message));}
export async function signUp(formData:FormData){
 const name=String(formData.get("displayName")??"").trim(),email=normaliseEmail(String(formData.get("email")??"")),password=String(formData.get("password")??"");
 const invalid=validateDisplayName(name)??validateCredentials(email,password);if(invalid)fail("/signup",invalid);
 const supabase=await createClient(),{data,error}=await supabase.auth.signUp({email,password,options:{data:{display_name:name},emailRedirectTo:siteUrl()+"/auth/callback?next=/dashboard"}});
 if(error)fail("/signup","We couldn't create your account. Check your details and try again.");
 if(data.session)redirect("/dashboard");redirect("/login?checkEmail=1");
}
export async function signIn(formData:FormData){
 const email=normaliseEmail(String(formData.get("email")??"")),password=String(formData.get("password")??"");
 if(!email||!password)fail("/login","Enter your email address and password.");
 const supabase=await createClient(),{error}=await supabase.auth.signInWithPassword({email,password});
 if(error)fail("/login","The email address or password is incorrect.");redirect("/dashboard");
}
export async function requestPasswordReset(formData:FormData){
 const email=normaliseEmail(String(formData.get("email")??""));
 if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email))fail("/forgot-password","Enter a valid email address.");
 const supabase=await createClient(),{error}=await supabase.auth.resetPasswordForEmail(email,{redirectTo:siteUrl()+"/auth/callback?next=/account/settings&flow=recovery"});
 if(error)fail("/forgot-password","We couldn't send the reset email. Please try again.");redirect("/forgot-password?sent=1");
}
export async function signOut(){const supabase=await createClient();await supabase.auth.signOut();redirect("/");}
export async function updateAccount(formData:FormData){
 const name=String(formData.get("displayName")??"").trim(),password=String(formData.get("password")??""),invalid=validateDisplayName(name);
 if(invalid)fail("/account/settings",invalid);if(password&&password.length<10)fail("/account/settings","New password must be at least 10 characters.");
 const supabase=await createClient(),{data:{user},error:userError}=await supabase.auth.getUser();if(userError||!user)redirect("/login");
 const {error}=await supabase.auth.updateUser({data:{display_name:name},...(password?{password}:{})});
 if(error)fail("/account/settings","We couldn't update your account. Please try again.");
 const {error:profileError}=await supabase.from("profiles").update({display_name:name,updated_at:new Date().toISOString()}).eq("id",user.id);
 if(profileError)fail("/account/settings","Your profile could not be saved. Ensure the X2 profile migration has been applied.");redirect("/account/settings?saved=1");
}