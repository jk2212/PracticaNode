const express=require('express')
const mongoose=require('mongoose')
const morgan=require('morgan')
const bodyParser=require('body-parser')
const clave='Jk2212.'

const teamsRouter =require('../PracticaNode/routes/TeamsRoute')

const dns = require('node:dns')
dns.setServers(['8.8.8.8', '8.8.4.4'])

mongoose.connect('mongodb+srv://jk:'+ clave +'@cluster0.k6ev6sy.mongodb.net/Actividad1')
const db=mongoose.connection
db.on('error',(err)=>{
    console.log('Error en conexion')
})

db.once('open',()=>{
    console.log('Conexión exitosa')
})

const app = express()
app.use(morgan('dev'))
app.use(bodyParser.urlencoded({extends:true}))
app.use(bodyParser.json())


const PORT=process.env.PORT || 3000

app.listen(PORT,()=>{
    console.log('servidor corriendo por el pueto',PORT)
})

app.use('/api/team',teamsRouter)
