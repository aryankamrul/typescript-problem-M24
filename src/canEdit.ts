type Role="admin"|"editor"|"viewer"
const canedit=(role:Role):boolean=>{
if(role==="admin"|| role==="editor"){
    return true
}
return false
}
console.log(canedit("admin"))
console.log(canedit("editor"))
console.log(canedit("viewer"))