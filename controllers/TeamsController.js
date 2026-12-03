const Teams = require('../models/Teams')

//consulta  todos los datos 
const index = (req,res,next)=>{
    Teams.find()
    .then(response=>{
        res.json(
            {response}
        )
    })
    .catch(error =>{
        res.json(
            {message:'Ocurrio un error'}
        )
    })
}

//consulta datos por parametro
const show = (req,res,next)=>{
    let id=req.body.id
    Teams.findById(id)
    .then(response=>{
        res.json(
            {response}
        )
    })
    .catch(error =>{
        res.json(
            {message:'Ocurrio un error'}
        )
    })
}

//guarda los datos 
const save = (req,res,next)=>{
    let teams=new Teams(
        {
            id: req.body.id,           
            abbreviation: req.body.abbreviation,            
            country: req.body.country,
            Confederation: req.body.Confederation,

        }
    )
    teams.save()
    .then(response=>{
        res.json(
            {message:'Registro guardado con exito'}
        )
    })
    .catch(error =>{
        res.json(
            {message:'Ocurrio un error'}
        )
    })
}

module.exports = {
    index,show,save
}