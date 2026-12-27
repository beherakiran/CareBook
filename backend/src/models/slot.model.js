import mongoose from "mongoose";

const slotSchema = new mongoose.Schema({
    date:{
          type: Date,
        required: [true, "Slot date is required"] 
    },
    start_time:{
         type: String,
        required: [true, "Start time is required"]
    },
    end_time:{
           type: String,
        required: [true, "End time is required"]
    },
    status:{
          type: String,
        enum: ["available", "booked", "inactive"],
        default: "available"
    },
    created_at:{
         type: Date,
        default: Date.now
    },
    updated_at:{
           type: Date,
        default: Date.now
    },
    deleted_at: {
    type: Date,
    default: null
}
});

slotSchema.index(
    { date: 1, start_time: 1 },
    { unique: true, partialFilterExpression: { deleted_at: null } }
);

const slotModel = mongoose.model("Slot",slotSchema);
export default slotModel;