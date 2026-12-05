console.log("Hello")

let arr = [
    {
        id:100,
        name:"John",
        age:78
    },
    {
        id:101,
        name:"Marry",
        age:56,
    }
    ,
    {
        id:102,
        name:"Peter",
        age:23
    }
]

let http = require('http')
let env = require('dotenv').config()
const fs = require('fs')
const path = require('path');


console.log(`File is rinning on Port ${process.env.PORT}`)

    // const arg = process.argv;
    // const port = arg[2]
    // console.log(arg[2]);

    // codde written inside the http.createServer((req,res) exexcutes only when the browser page is refreshed
http.createServer((req,res)=>{

    res.setHeader("Content-type","text/html");

    if (req.url === "/wolf.jpg") {
        const imgPath = path.join(__dirname, 'wolf.jpg');
    fs.readFile(imgPath,(err,data)=>{
        if(err)
        {
            res.writeHead(404)
            res.end("Imag not found")
        }
        else{
            res.writeHead(200,{'Content-type': "image/jpeg"})
            res.end(data)
        }
    })
    return;
}
    
    if(req.url=="/login")
    {
        res.write(`
                <img src = 'wolf.jpg' height='100px' width='100px'>
            `)
        res.write("<h1>Login Page</h1>")
    }
    else if(req.url=="/register")
    {
        res.write("<h1>Register Page</h1>")
    }
    else
    {
        res.write("<H1>Other Page</H1>")
    }
    console.log(arr)
    res.write(JSON.stringify(arr))
    res.end()

    
    
}).listen(process.env.PORT)