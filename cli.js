import {readdir , stat} from 'node:fs/promises'
import {join} from 'node:path'



//1.Recuperar la carpeta a listar
const dir=process.argv[2] ?? '.' //posicion 2  o la que este actualmente


//2.Formateo simple de los tamaños
const formatbytes=(size)=>{
    if(size >= 1024* 1024) return `${(size/ (1024*1024)).toFixed} MB`
    return `${(size / 1024).toFixed(2)} KB`
}

//3.leer los nombres sin info

const files= await readdir(dir)
console.log(files)

//4.Recuperar la info de cada file
const entries= Promise.all( //lista de promesas
    files.map(async(name)=>{ //mapear cada archivo
        const fullPath = join(dir,name)
        const info =await stat(fullPath) //recuperar informacion del fichero

        return {
            name,
            isDir: info.isDirectory(),
            size: formatbytes(info.size)
        }
    })
)

console.log(`${isDir}`)
for (const entry of entries){
    //renderizar la informacion
    const icon = entry.isDir ? '📁' : '📄'
    const size = entry.isDir ? '-' : `${entry.size} bites`
    console.log(`${icon}  ${entry.name.padEnd(25)} ${size}`)
}