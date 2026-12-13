const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res)=>{
    if (req.url == '/') {
        fs.readFile('formValue.txt', (error, data) => {
            let message = '';
            if (!error) {
                message = data.toString();
            }
            res.setHeader('Content-Type', 'text/html');

            res.end(`
                <p>${message}</p>

                <form action='/message' method='POST'>
                    <input type='text' name='username'>
                    <button type='submit'>Send</button>
                </form>
            `);

        });
    } else{
        if(req.url == '/message'){
            res.setHeader('content-Type', 'text/html');

            let datachunks = []
            req.on('data', (chunks) => {
                datachunks.push(chunks)
            })

            req.on('end', ()=>{
                let combined = Buffer.concat(datachunks);
                let value = combined.toString().split('=')[1];
                console.log(value);

                fs.writeFile('formValue.txt', value, (error)=>{
                    res.statusCode = 302;
                    res.setHeader('Location', "/");
                    res.end();
                });
            })
        }
    }
})

server.listen(3000);