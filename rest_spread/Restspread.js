//rhs---rest(single)  lhs---spread(individual)
//rest:using in fuctions and parameters of destructuring
let arr=[10,20,30,40,50,60,70,80];
let[,, ...values]=arr;
let obj={
    x:10,y:20,z:30
}
let {x,a, ...others}=obj;
console.log(others);
console.log(values);

function total(...price)
{
    console.log(price);
    console.log(price.reduce((acc,val)=>acc + val));
}
total(78,98,54,346,899,456,780,900);

//spread : used in combining and copying
let arr1=[10,30];
let arr2=[50,60];
let arr3=[...arr1,...arr2];
let copy=[...arr3]
console.log(copy);