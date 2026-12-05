console.log("dddd")




// let fs = require("fs")
// const user = require('./back2')

//    const obj = require('./back2')

// console.log(obj.id)
// console.log(user)


//const { user } = require('./back2')

//fs.writeFileSync('file.txt',"HJello smir")

////////// Core /////////

let os = require('os')


console.log("Windows x64 : " + os.arch())
console.log("CPU CORE : " + os.availableParallelism())
//console.log(os.cpus())
console.log(os.getPriority())

console.log("Returns the amount of free system memory in bytes as an integer. : " + os.freemem())
console.log("Returns the string path of the current user's home directory : " + os.homedir())
console.log("Returns the host name of the operating system as a string : " + os.hostname())
console.log("Returns an array containing the 1, 5, and 15 minute load averages." + os.loadavg())
//console.log(os.networkInterfaces())
console.log("OS : " + os.platform())
console.log(os.release()) //returns the operating system's kernel/build version as a string.
//console.log(os.setPriority()) //The scheduling priority to assign to the process.
console.log(os.totalmem())  //Returns the total amount of system memory in bytes as an integer.
console.log(os.type()) // Returns the operating system name as returned by uname(3).
console.log(os.userInfo()) //Returns information about the currently effective user. 
console.log(os.uptime()) //Returns the system uptime in number of seconds.
console.log(os.version()) // Returns a string identifying the kernel version.
console.log(os.machine()) //Returns the machine type as a string, such as arm, arm64,
                            // aarch64, mips, mips64, ppc64, ppc64le, s390x, i386, i686, x86_64.

console.log(process) //