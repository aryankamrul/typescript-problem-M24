interface Product{
    name:string
    price:number
    category:string
}
const findproduct =(product:Product[],category:string):Product[]=>{
const findOut= product.filter(elem=> elem.category===category)
return findOut
}
const product=[
    {name:"IPhone 15",price:90000,category:"phone"},
    {name:"Galaxy S25",price:85000,category:"phone"},
    {name:"macBook Air",price:120000,category:"laptop"},
    {name:"Dell XPS",price:110000,category:"laptop"}
]
console.log(findproduct(product,"phone"))