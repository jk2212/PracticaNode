const express=require('Express')
const mongoose=require('mongoose')
const morga=require('morgan')
const bodyParser=require('body-parser')
const clave='Jk2212.'

mongoose.connect('mongodb+srv://jk:'+ clave +'@cluster0.k6ev6sy.mongodb.net/Actividad1')
const db=mongoose.connection
db.on('error',(err)=>{
    console.log('Error en conexion')
})

db.once('open',()=>{
    console.log('Conexión exitosa')
})

const app = express()
app.use(morga('dev'))
app.use(bodyParser.urlencoded({extends:true}))
