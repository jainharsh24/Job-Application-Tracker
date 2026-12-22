import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    company: {
        type: String,
        required: true,
        trim: true
    },
    role: {
        type: String,
        required: true,
        trim: true
    },
    location: {
        type: String,
        trim: true
    },
    applicationDate: {
        type: Date,
        default: Date.now
    },
    status: {
        type: String,
        enum: ["Applied", "Interview", "Rejected", "Offer"],
        default: "Applied"
    },
    jobLink: String,
    notes: String
}, { timestamps: true });

applicationSchema.index({ userId: 1, applicationDate: -1 });

export default mongoose.model("Application", applicationSchema);