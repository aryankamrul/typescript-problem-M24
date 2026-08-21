type Tier="free" | "pro" | "premium";
 
function canAccessOfflineMode(tier: Tier): boolean {
 
   if(tier=== "premium" || tier==="pro") {
    return true
   }
   
    return false
   

}
console.log(canAccessOfflineMode("free"))
console.log(canAccessOfflineMode("pro"))
console.log(canAccessOfflineMode("premium"))