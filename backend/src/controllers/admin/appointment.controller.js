import appointmentModel from "../../models/appointment.model.js";
import slotModel from "../../models/slot.model.js";

export const view = async (request, response) => {
  try {
    const page = request.body.page || 1;
    const limit = request.body.limit || 10;
    const skip = (page - 1) * limit;
    const condition = {};

    if (request.body.appointment_status) {
      condition.appointment_status = request.body.appointment_status;
    }

    if (request.body.date) {
      const selectedDate = new Date(request.body.date);

      const startDate = new Date(selectedDate);
      startDate.setUTCHours(0, 0, 0, 0);

      const endDate = new Date(selectedDate);
      endDate.setUTCHours(23, 59, 59, 999);

      condition.slot_id = {
        $in: await slotModel
          .find({
            date: {
              $gte: startDate,
              $lte: endDate,
            },
          })
          .distinct("_id"),
      };
    }

    const totalRecords = await appointmentModel.countDocuments(condition);
    const result = await appointmentModel
      .find(condition)
      .populate("user_id", "name email mobile_number")
      .populate("service_id", "service_name price duration")
      .populate("slot_id", "date start_time end_time")
      .sort({ created_at: -1 })
      .skip(skip)
      .limit(limit);

    if (result.length === 0) {
      return response.status(404).send({
        _status: false,
        _message: "No appointments found.",
        _data: [],
        _pagination: {
          totalRecords,
          currentPage: page,
          totalPages: Math.ceil(totalRecords / limit),
          limit,
        },
      });
    }

    return response.status(200).send({
      _status: true,
      _message: "Appointments fetched successfully.",
      _data: result,
      _pagination: {
        totalRecords,
        currentPage: page,
        totalPages: Math.ceil(totalRecords / limit),
        limit,
      },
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
