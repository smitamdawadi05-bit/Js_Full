const students = [
    {
        id: 1,
        name: "Aditya",
        age: 21,
        course: "BSCIT",
        marks: 85
    },
    {
        id: 2,
        name: "Rahul",
        age: 22,
        course: "BCA",
        marks: 78
    },
    {
        id: 3,
        name: "Priya",
        age: 20,
        course: "BSCIT",
        marks: 92
    },
    {
        id: 4,
        name: "Amit",
        age: 21,
        course: "BCA",
        marks: 65
    },
    {
        id: 5,
        name: "Neha",
        age: 22,
        course: "BBA",
        marks: 88
    },
    {
        id: 6,
        name: "Karan",
        age: 23,
        course: "BSCIT",
        marks: 72
    },
    {
        id: 7,
        name: "Sneha",
        age: 20,
        course: "BCA",
        marks: 95
    },
    {
        id: 8,
        name: "Jay",
        age: 21,
        course: "BBA",
        marks: 58
    },
    {
        id: 9,
        name: "Riya",
        age: 22,
        course: "BSCIT",
        marks: 81
    },
    {
        id: 10,
        name: "Vishal",
        age: 23,
        course: "BCA",
        marks: 69
    },
    {
        id: 11,
        name: "Pooja",
        age: 20,
        course: "BBA",
        marks: 90
    },
    {
        id: 12,
        name: "Harsh",
        age: 21,
        course: "BSCIT",
        marks: 76
    },
    {
        id: 13,
        name: "Meera",
        age: 22,
        course: "BCA",
        marks: 87
    },
    {
        id: 14,
        name: "Yash",
        age: 20,
        course: "BBA",
        marks: 62
    },
    {
        id: 15,
        name: "Krish",
        age: 23,
        course: "BSCIT",
        marks: 98
    }
];

let newArr = students.filter((rec)=>rec.marks > 80 && rec.course == "BSCIT")
let newArr2 = students.filter((rec)=>{
    return rec.age > 22
})
console.log(newArr)
console.log(newArr2)

///

let x = [1,2,3,4,5,6]

let c = x.map((num)=>{
    console.log(num)
    return num
    
})
.map((num)=>num+1)
.filter((num)=>num > 5)

console.log(c)

////Reduce()



 let j = [100,200,300]

// let v = j.reduce(function (acc,cur) {
//     return acc+cur
// },0)

let v = j.reduce((acc,curr)=>acc+curr,0)


console.log(v)

let cart = [
    {
        name : "JS",
        price : 1000
    },
    {
        name : "HTML",
        price : 5000
    },
    {
        name : "css",
        price : 200
    },
    {
        name : "C++",
        price : 2500
    },
]

let x2 = cart.reduce((acc,cart)=>{
    return acc + cart.price
},0)

console.log(x2)

