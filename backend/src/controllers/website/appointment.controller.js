import ServiceModel from "../../models/service.model.js";
import slotModel from "../../models/slot.model.js";
import appointmentModel from "../../models/appointment.model.js";
import mongoose from "mongoose";
import { getSlotDateTime } from "../../utils/slotTime.js";

export const book = async (request, response,next) => {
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
    const selectedSlot = await slotModel.findOne({
      _id: slot_id,
      deleted_at: null,
    });
    if (
      selectedSlot &&
      !(getSlotDateTime(selectedSlot.date, selectedSlot.start_time) > new Date())
    ) {
      return response.status(400).send({
        _status: false,
        _message: "Past slots cannot be booked.",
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
    next(error);
  }
};


export const myAppointments = async (request, response,next) => {
  try {
    const appointments = await appointmentModel
      .find({
        user_id: request.userId,
      })
      .populate("user_id", "name email")
      .populate("service_id", "service_name price duration")
      .populate("slot_id", "date start_time end_time")
      .sort({ created_at: -1 });

    return response.status(200).send({
      _status: true,
      _message: "My appointments fetched successfully.",
      _data: appointments,
    });
  } catch (error) {
    next(error);
  }
};

export const cancelAppointment = async (request, response,next) => {
  try {
    const { appointment_id } = request.params;

    if (!appointment_id) {
      return response.status(400).send({
        _status: false,
        _message: "Appointment ID is required.",
        _data: null,
      });
    }

    if (!mongoose.Types.ObjectId.isValid(appointment_id)) {
      return response.status(400).send({
        _status: false,
        _message: "Invalid appointment ID.",
        _data: null,
      });
    }

    const appointment = await appointmentModel.findOne({
      _id: appointment_id,
      user_id: request.userId,
      appointment_status: "booked",
    }).populate("slot_id");

    if (!appointment) {
      return response.status(404).send({
        _status: false,
        _message: "Appointment not found or cannot be cancelled.",
        _data: null,
      });
    }

    const { date, start_time } = appointment.slot_id;
    if (getSlotDateTime(date, start_time) <= new Date()) {
      return response.status(400).send({
        _status: false,
        _message: "Past appointments cannot be cancelled.",
        _data: null,
      });
    }

    appointment.appointment_status = "cancelled";
    appointment.updated_at = new Date();
    await appointment.save();

    await slotModel.findByIdAndUpdate(appointment.slot_id._id, {
      status: "available",
      updated_at: new Date(),
    });

    return response.status(200).send({
      _status: true,
      _message: "Appointment cancelled successfully.",
      _data: appointment,
    });

  } catch (error) {
    next(error);
  }
};