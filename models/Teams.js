const mongoose = require('mongoose')
const Schema = mongoose.Schema

const teamsSchema = new Schema({
    id:{type:Number},
    abbreviation:{type:String},
    country:{type:String},
    Confederation:{type:String}
    
},{timestamps:true})

const Teams = mongoose.model('Teams',teamsSchema,'Teams')
module.exports = Teams