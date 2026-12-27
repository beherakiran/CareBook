import slotModel from "../../models/slot.model.js";
import { getSlotDateTime } from "../../utils/slotTime.js";

const getSlotError = (date, start_time, end_time) => {
  const start = getSlotDateTime(date, start_time);
  const end = getSlotDateTime(date, end_time);

  if (isNaN(start) || isNaN(end)) return "Invalid slot date or time.";
  if (end <= start) return "End time must be later than start time.";
  if (start <= new Date()) return "Slot cannot be in the past.";

  return "";
};

export const create = async (request, response,next) => {
  try {
    const { date, start_time, end_time } = request.body;

    if (!date || !start_time || !end_time) {
      return response.status(400).send({
        _status: false,
        _message: "All fields are required.",
        _data: null,
      });
    }
    const slotError = getSlotError(date, start_time, end_time);
    if (slotError) {
      return response.status(400).send({
        _status: false,
        _message: slotError,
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
    if (error.code === 11000) {
    return response.status(409).send({
        _status: false,
        _message: "Slot already exists.",
        _data: null
    });
}
   next(error);
  }
};


export const view = async (request, response,next) => {
    try {
        const page = Number(request.query.page) || 1;
        const limit = Number(request.query.limit) || 10;

        const skip = (page - 1) * limit;

        const result = await slotModel.find({
            deleted_at: null
        })
        .skip(skip)
        .limit(limit);

           if (result.length === 0) {
            return response.status(404).send({
                _status: false,
                _message: "No slots found.",
                _data: null
            });
        }

        const totalRecords = await slotModel.countDocuments({
            deleted_at: null
        });

        return response.status(200).send({
            _status: true,
            _message: "Slots found successfully.",
            _data: result,
            _pagination: {
                totalRecords,
                currentPage: page,
                totalPages: Math.ceil(totalRecords / limit),
                limit
            }
        });

    } catch (error) {
       next(error);
    }
};

export const details = async (request, response,next) => {
    try {
        const { id } = request.params;

        const result = await slotModel.findOne({
            _id: id,
            deleted_at: null
        });

        if (!result) {
            return response.status(404).send({
                _status: false,
                _message: "Slot not found.",
                _data: null
            });
        }

        return response.status(200).send({
            _status: true,
            _message: "Slot details found successfully.",
            _data: result
        });

    } catch (error) {
         next(error);
    }
};

export const update = async (request, response,next) => {
    try {
        const { id } = request.params;
        const { date, start_time, end_time } = request.body;
        if (!id || !date || !start_time || !end_time) {
            return response.status(400).send({
                _status: false,
                _message: "All fields are required.",
                _data: null
            });
        }
        const slotError = getSlotError(date, start_time, end_time);
        if (slotError) {
          return response.status(400).send({
            _status: false,
            _message: slotError,
            _data: null,
          });
        }

        const result = await slotModel.findOneAndUpdate(
            {
                _id: id,
                deleted_at: null,
                status: "available"
            },
            {
                date,
                start_time,
                end_time,
                updated_at: new Date()
            },
            {returnDocument:"after" }
        );

        if (!result) {
            return response.status(404).send({
                _status: false,
                _message: "Slot not found or cannot be updated.",
                _data: null
            });
        }

        return response.status(200).send({
            _status: true,
            _message: "Slot updated successfully.",
            _data: result
        });

    } catch (error) {
      next(error);
    }
};

export const deleteSlot = async (request, response,next) => {
    try {
        const { id } = request.params;

        const result = await slotModel.findOneAndUpdate(
            {
                _id: id,
                deleted_at: null,
                status: "available"
            },
            {
                deleted_at: new Date(),
                updated_at: new Date()
            },
            {
                returnDocument: "after"
            }
        );

        if (!result) {
            return response.status(404).send({
                _status: false,
                _message: "Slot not found or cannot be deleted.",
                _data: null
            });
        }

        return response.status(200).send({
            _status: true,
            _message: "Slot deleted successfully.",
            _data: result
        });

    } catch (error) {
       next(error);
    }
};