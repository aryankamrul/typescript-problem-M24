interface Product{
name:string,
price:number
}
const shoppingCartCalculate=(product:Product[]):number=>{
const total:number=product.reduce((accu,elem)=> accu+elem.price,0)
return total
}
console.log(shoppingCartCalculate([
    {name:"hasan", price:1500},
    {name:"hasan", price:800},
    {name:"hasan", price:300}
]))