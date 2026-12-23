const mongoose = require('mongoose')


const userTransactionSchema = new mongoose.Schema({

    fromAccount: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "account",
        required: [true,"Transaction must be associate with from user"],
        index: true
    },

    toAccount:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "account",
        required: [true,"Transaction must be associate with to user"],
        index: true
    },

    status: {
        type: String,
        enum: {
            values: ["PENDING", "COMPLETE", "FAILED", "REVERSED"],
            message: "status can be either PENDING, COMPLETE, FAILED, REVERSED"
        },
        default: "PENDING"
    },

    amount: {
        type: String,
        required: [true, "Amount is required for creating a transaction"],
        min: [0, "Transaction amount  cannot be negative"]
    },

    idempotancykey: {
        type: String,
        required: [true, "Idempotancy key is required for creating a transaction"],
        index: true,
        unique: true
    }

},{
    timestamps: true
})


const transactionModel = mongoose.model("transaction",userTransactionSchema)

module.exports = transactionModel