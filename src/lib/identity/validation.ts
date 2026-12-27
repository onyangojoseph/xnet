export function normaliseEmail(value:string){return value.trim().toLowerCase();}
export function validateCredentials(email:string,password:string):string|null{
 if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(normaliseEmail(email)))return "Enter a valid email address.";
 if(password.length<10)return "Password must be at least 10 characters.";
 return null;
}
export function validateDisplayName(value:string):string|null{const name=value.trim();return name.length<2||name.length>60?"Name must be between 2 and 60 characters.":null;}