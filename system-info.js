import os from 'node:os'
import ms from 'ms' 

console.log('Informacion del sistema operativo:')

console.log('tipo de SO',os.type())
console.log('Plataforma',os.platform())
console.log('Arquitectura:', os.arch())
console.log('Memoria total (bytes)',os.totalmem())
console.log('Memoria libre (bytes', os.freemem())
console.log('Tiempo de activacion del sistema(segundos)', ms(os.uptime())*1000,{long:true})
console.log('CPUS:', os.cpus())