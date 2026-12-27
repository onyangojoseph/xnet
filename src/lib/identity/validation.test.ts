import {describe,expect,it} from "vitest";
import {normaliseEmail,validateCredentials,validateDisplayName} from "./validation";
describe("identity validation",()=>{
 it("normalises email",()=>expect(normaliseEmail(" A@Example.COM ")).toBe("a@example.com"));
 it("rejects invalid email",()=>expect(validateCredentials("bad","long-password-123")).not.toBeNull());
 it("requires ten password characters",()=>expect(validateCredentials("a@b.com","short")).not.toBeNull());
 it("accepts valid credentials",()=>expect(validateCredentials("a@b.com","long-password-123")).toBeNull());
 it("validates display names",()=>{expect(validateDisplayName("A")).not.toBeNull();expect(validateDisplayName("Alex")).toBeNull();});
});