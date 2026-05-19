const router = require('express').Router()

const {
  resetQuota
} = require('../controllers/webhookController')

router.post('/reset-quota', resetQuota)

module.exports = router