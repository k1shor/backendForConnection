const express = require('express')
const { hello, status } = require('../controller/testController')
const router = express.Router()

router.get('/', hello)
router.get('/status', status)

module.exports = router