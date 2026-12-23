const express = require('express')
const authMiddleware = require('../middleware/auth.middleware')
const transactionController = require('../controller/transaction.controller')

const router = express.Router()

router.post("/",authMiddleware.authMiddleware, transactionController.createTransaction)
router.post("/system/initial-funds",authMiddleware.authSystemUserMiddleware, transactionController.createInitialFundTransaction)

module.exports = router