interface  Player{
    username:string
    level:number
    region:string
}
function formatPlayerCard(player: Player): string {
 
   const finalReturn:string= `${player.username} is a Level ${player.level} player from ${player.region}.` 
   return finalReturn
 
}
console.log(formatPlayerCard({
    username: "ShadowByte",
    level: 42,
    region: "Asia"
})
)
