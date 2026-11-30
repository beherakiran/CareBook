
import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema({

    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: [true, "User ID is required"]
    },

    service_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Service",
        required: [true, "Service ID is required"]
    },

    slot_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Slot",
        required: [true, "Slot ID is required"],
    },

    appointment_status: {
        type: String,
        enum: ["booked", "completed", "cancelled", "no-show"],
        default: "booked"
    },

    created_at: {
        type: Date,
        default: Date.now
    },

    updated_at: {
        type: Date,
        default: Date.now
    }

});

const appointmentModel = mongoose.model("Appointment", appointmentSchema);

export default appointmentModel;
