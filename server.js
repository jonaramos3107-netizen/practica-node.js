import {createServer} from 'node:http'

const port = 3000

const server = createServer ((req , res) => {
res.end('Hola desde Node!')
    console.log ('Received request :', req.method , req.url) 
        
       
    })

    server.listen (port , () => {
        console.log (`Servidor  escuchando en http://localhost:${port}`)
    })
