type User = {
    avatar: string
    email: string
    name: string
}
export function createUser(input: any){
    return {
        avatar: input.avatar,
        email: input.email,
        name: input.name,
    }
}