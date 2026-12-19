import appointmentModel from "../../models/appointment.model.js";
import UserModel from "../../models/user.model.js";

export const dashboardStats = async (request, response, next) => {
  try {
    const [
      totalAppointments,
      pendingAppointments,
      completedAppointments,
      totalPatients,
    ] = await Promise.all([
      appointmentModel.countDocuments(),

      appointmentModel.countDocuments({
        appointment_status: "booked",
      }),

      appointmentModel.countDocuments({
        appointment_status: "completed",
      }),

      UserModel.countDocuments({
        role_type: "user",
        status: true,
        deleted_at: null,
      }),
    ]);

    return response.status(200).send({
      _status: true,
      _message: "Dashboard statistics fetched successfully.",
      _data: {
        totalAppointments,
        pendingAppointments,
        completedAppointments,
        totalPatients,
      },
    });
  } catch (error) {
    next(error);
  }
};


export const recentAppointments = async (request, response, next) => {
  try {
    const result = await appointmentModel
      .find()
      .populate("user_id", "name email")
      .populate("service_id", "service_name")
      .populate("slot_id", "date start_time end_time")
      .sort({ created_at: -1 })
      .limit(5);

    return response.status(200).send({
      _status: true,
      _message: "Recent appointments fetched successfully.",
      _data: result,
    });
  } catch (error) {
    next(error);
  }
};
