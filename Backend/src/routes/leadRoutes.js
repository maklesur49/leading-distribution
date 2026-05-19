const router = require('express').Router()

const {
  createLead
} = require('../controllers/leadController')

router.post('/', createLead)

module.exports = router