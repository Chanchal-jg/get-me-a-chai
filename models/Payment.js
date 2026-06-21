import mongoose from "mongoose";
const { Schema, model } = mongoose

const paymentSchema = new Schema({
    name: { type: String, required: true },
    to_user: { type: String, required: true },
    orderId: { type: String, required: true },
    amount: { type: Number, required: true },
    razorpay_payment_id: String,
    razorpay_order_id: String,
    razorpay_signature: String,
    status: {
        type: String,
        enum: ["pending", "success", "failed"],
        default: "pending",
    },
    message: String,
    createAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },

    done: { type: Boolean, default: false },

})

export default mongoose.models.Payment || model("Payment", paymentSchema);