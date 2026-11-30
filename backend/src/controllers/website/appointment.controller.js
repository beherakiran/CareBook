import ServiceModel from "../../models/service.model.js";
import slotModel from "../../models/slot.model.js";
import appointmentModel from "../../models/appointment.model.js";
import mongoose from "mongoose";

export const book = async (request, response) => {
  try {
    const { service_id, slot_id } = request.body;

    if (!service_id || !slot_id) {
      return response.status(400).send({
        _status: false,
        _message: "Service ID and Slot ID are required.",
        _data: null,
      });
    }

    if (
      !mongoose.Types.ObjectId.isValid(service_id) ||
      !mongoose.Types.ObjectId.isValid(slot_id)
    ) {
      return response.status(400).send({
        _status: false,
        _message: "Invalid service ID or slot ID.",
        _data: null,
      });
    }
    const service = await ServiceModel.findOne({
      _id: service_id,
      status: true,
      deleted_at: null,
    });
    if (!service) {
      return response.status(404).send({
        _status: false,
        _message: "Service not found or inactive.",
        _data: null,
      });
    }
    const slot = await slotModel.findOneAndUpdate(
      {
        _id: slot_id,
        status: "available",
        deleted_at: null,
      },
      {
        status: "booked",
        updated_at: new Date(),
      },
      {
        returnDocument: "after",
      },
    );

    if (!slot) {
      return response.status(409).send({
        _status: false,
        _message: "This slot is no longer available.",
        _data: null,
      });
    }

    let appointment;

    try {
      appointment = await appointmentModel.create({
        user_id: request.userId,
        service_id: service_id,
        slot_id: slot_id,
      });
    } catch (error) {
      await slotModel.findByIdAndUpdate(slot_id, {
        status: "available",
        updated_at: new Date(),
      });

      throw error;
    }
    const result = await appointmentModel
      .findById(appointment._id)
      .populate("user_id", "name email")
      .populate("service_id", "service_name price duration")
      .populate("slot_id", "date start_time end_time");

    return response.status(201).send({
      _status: true,
      _message: "Appointment booked successfully.",
      _data: result,
    });
  } catch (error) {
    console.log(error);

    return response.status(500).send({
      _status: false,
      _message: "Something went wrong.",
      _data: null,
    });
  }
};
