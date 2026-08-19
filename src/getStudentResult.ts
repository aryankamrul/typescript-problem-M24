interface Student{
    name:string
    marks:number[]
}
interface Result{
    name:string
    average:number
    result:string

}
const getStudentsResult=(student:Student):Result=>{

const mark:number[]=student.marks
const totalMark:number=mark.reduce((sum,marks)=> sum+marks,0)
const average:number= totalMark/mark.length
const result:string= average>=40? "Passed": "Failed"
return{
    name:student.name,
    average,
    result
}
}
console.log(getStudentsResult({
    name:"rafi",
    marks:[80,75,90,85]
})
)

console.log(getStudentsResult({
    name:"Nabil",
    marks:[30,35,40,25]
})
)