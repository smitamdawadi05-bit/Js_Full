console.log("Hello")

// for (let i = 1; i <= 10; i++) 
// {
//     for (let j = 1; j <= 10 ; j++)
//     {
//         console.log(i + " * " + j +  " = " + i*j)
//     }
//     console.log("------------")
// }

// /// Break
// for (let i = 0; i < 10; i++) {
//     if(i == 6)  break;
//     console.log("i = "+i) 
// }

// /// Continue
// console.log("---------")

// for (let i = 0; i < 10; i++) {
//     if(i == 6)  continue;
//     console.log("i = "+i) 
// }

/// while
// let i  = 1;
// while (i < 10) {
//     console.log(i)
//     i++;
// }

// console.log("---------")

// let j  = 1;
// do {
//     console.log(j)
//     j++;
// }while (j < 10);


let m = new Map()

m.set("IN","INDIA")
m.set("USA","UNITED STATES OF AMERICA")
m.set("UK","UNITED KINGDOM")


for (const element of m) {
    console.log(element)
}

/// Forof -> for...of is designed to give you the values directly 
// from an array (or any other iterable like a String, Map, or Set) without making you deal with index numbers.
// Used to print Map in js
console.log("ForOf ->")
let a = [1,2,3,4,5]

for (const element of a) {
    console.log(element)
}


/// Forin -> specifically designed to loop over the keys (property names) of an object:

console.log("ForIn ->")

for (const key in a) {
    console.log(key + " = " + a[key])
}

let obj = {
    id : 1,
    name: "ASL"
}

console.log("obj in for in loop")
for (const key in obj) {
    
    console.log(key + " " + obj[key] )
    
}

// foreach

console.log("ForEach ->")

a.forEach((key,num,arr)=>{
    console.log(key , " " ,num, " " , arr )
})


let arrOfObj = [
    {
        id:1,
        name:"AAA"
    },
    {
        id:2,
        name:"BBB"
    },
    {
        id:3,
        name:"CCC"
    }
]

console.log("Array of Obj")

arrOfObj.forEach((num)=>{
    console.log("ID" + " = "  + num.id + "  " + "NAME " + " = "  + num.name)
})

//////////////


//let coding=["js","php","java"]
// coding.forEach(function(value,index,array)
// {
//     console.log(value,index,array)
// })

function ooo(item)
{
    console.log(item)
}

console.log(ooo)
a.forEach(ooo)

// how above code works internally
// Simplified version of what JavaScript does under the hood
// Array.prototype.myForEach = function(callback) {
//   for (let i = 0; i < this.length; i++) {
//     // JavaScript calls your function (ooo) and passes the arguments here!
//     callback(this[i], i, this);
//   }
// };


