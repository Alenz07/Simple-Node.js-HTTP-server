const http = require("http");
const fs = require("fs")
const server = http.createServer((req, res) => {
    console.log("the server is created")
    if (req.url === "/") {
        res.setHeader("Content-Type", "text/html")

        res.end(`<form action = "/mess" method = "POST">
           <label> Name:</label> <input type="text" name="theinput"></input> <button type="submit"> Submit </button>
        </form>`)
    }
    else if (req.url === "/mess") {
         let datachunk = []
        req.on("data", (chunk) => {
            datachunk.push(chunk)
            console.log(chunk)
        })


        req.on("end", () => {
            const datas = Buffer.concat(datachunk)
            const finaldata = datas.toString()
            fs.writeFile("formvalue.txt",finaldata,(err)=>{

            })



        })



    }
    else if(req.url === "/read"){
        fs.readFile("formvalue.txt", (err,data)=>{
            console.log(data.toString())
            res.end(`<h1>${data.toString()}</h1>`)
        })
    }
    

})

const port = 2000
server.listen(port,() =>{
    console.log("yes its working")
})

