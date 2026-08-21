type Player={
    name :string
    scores:number[]
}
interface Return {
    name:string
    average:number
    rank:string
}
const  getPlayerStats=(player: Player): Return=>{
const score=player.scores
//console.log(score)
const total= score.reduce((accu,elem)=> accu+elem,0)
const average=total/score.length
const rank= average>=80?"MVP":"Rookie"
return{
    name:player.name,
    average,
    rank
}
}
console.log(getPlayerStats({
    name: "Nova",
    scores: [90, 85, 95, 80]
})
)
console.log(getPlayerStats({
    name: "Zex",
    scores: [60, 55, 70, 50]
})
)