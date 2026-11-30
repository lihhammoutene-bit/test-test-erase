import { describe, expect, it } from "vitest";
import { createUser } from "../src/users";

describe ("user related fns", ()=> {
    it("should return a well formed user", ()=> {
        const newUser= createUser({
            name: "example name",
            email: "example@example.com",
            avatar: "image.jpeg"
        });
        // expect(newUser).toEqual({
        //     avatar: "image.jpeg",
        //     email: "example@example.com",
        //     name: "example name"
        // });
        expect(newUser).toMatchObject({
            avatar: "image.jpeg",
            email: "example@example.com",
            name: "example name"
        });
    });
})