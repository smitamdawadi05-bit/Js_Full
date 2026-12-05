console.log("Hello")

let http = require('http')

http.createServer((req,res)=>{
    
    res.write("<h1>Hello World</h1>")
    res.end("Hello world")
}).listen(4800)


http.createServer((req,res)=>{
    res.write("Helllo Smit")
    res.end()
}).listen(4900)