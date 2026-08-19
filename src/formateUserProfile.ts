// type User ={
//     name:string
//     age:number
//     city:string
// }
interface User{
    name:string
    age:number
    city?:string
}

const formateUserProfile=(user:User):string=>{
return `${user.name} is ${user.age} years old and lives in ${user.city}`
}
console.log(formateUserProfile({
    name:"Fahim",
     age:22,
    //city:"Dhaka"
    }))

    console.log(formateUserProfile({
    name:"Hasan",
     age:25,
    city:"Sunaamgonj"
    }))

    console.log(formateUserProfile({
    name:"Kamrul",
     age:21,
    city:"Sylhet"
    }))