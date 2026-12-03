const express = require('express')
const router = express.Router()

const teamsControllers = require('../controllers/TeamsController')

router.get('/',teamsControllers.index)
router.post('/show',teamsControllers.show)
router.post('/save',teamsControllers.save)

module.exports=router