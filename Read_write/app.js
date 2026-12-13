const http = require('http')
const fs = require('fs')

const server = http.createServer((req, res)=>{
    if(req.url == "/"){
        res.setHeader('content-Type', 'text/html');

        res.end(
            `
            <form action="/message" method="POST">
                <label>Name:</label>
                <input type='text' name='username'></input>
                <button type="submit">Submit</button>
            </form> 
            `
        );
    } else{
        if(req.url == "/message"){
            res.setHeader('content-Type', 'text/html');

            let datachunks = [];
            req.on("data", (chunks)=>{
                console.log(chunks);
                datachunks.push(chunks);
            })

            req.on("end", ()=>{
                let combinedBuffer = Buffer.concat(datachunks);
                console.log(combinedBuffer.toString());
                let value = combinedBuffer.toString().split("=")[1];
                console.log(value);

                fs.writeFile('formValue.txt', value, (error)=>{
                    res.statusCode = 302;
                    res.setHeader('Location', "/");
                    res.end();
                });
            })
        }
        else{
            if(req.url == "/read"){
                fs.readFile('formValue.txt', (error, data) => {
                    console.log(data.toString());

                    res.end(
                        `
                        <h1> ${data.toString()} </h1>
                        `
                    )
                });
            }
        }
    }
})

server.listen(3000);