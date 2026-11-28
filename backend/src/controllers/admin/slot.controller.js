import slotModel from "../../models/slot.model.js";

export const create = async (request, response) => {
  try {
    const { date, start_time, end_time } = request.body;

    if (!date || !start_time || !end_time) {
      return response.status(400).send({
        _status: false,
        _message: "All fields are required.",
        _data: null,
      });
    }
    const result = await slotModel(request.body).save();

    return response.status(201).send({
      _status: true,
      _message: "Slot created successfully.",
      _data: result,
    });
  } catch (error) {
    return response.status(500).send({
      _status: false,
      _message: "Something went wrong.",
      _data: null,
    });
  }
};
