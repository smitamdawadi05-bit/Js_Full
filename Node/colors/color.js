console.log("Hello")

let colors = require('colors')

console.log(colors.red("Hello this is India"))
console.log(colors.yellow("Hello this is India"))
console.log(colors.blue("Hello this is India"))
console.log(colors.cyan("Hello, this is India"))

let http = require('http')

http.createServer((req,res)=>{
    res.setHeader('Content-type','text/html')
    res.write("Helllo Smit sfsddfhfgf fdhfd fdd sdfd")
    res.write(`
            <h1>Hello JS</h1>
            <input type='text'>
        `)
    res.end()
    //process.exit()
}).listen(5000)



