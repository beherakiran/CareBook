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
    if (error.code === 11000) {
    return response.status(409).send({
        _status: false,
        _message: "Slot already exists.",
        _data: null
    });
}
    return response.status(500).send({
      _status: false,
      _message: "Something went wrong.",
      _data: null,
    });
  }
};


export const view = async (request, response) => {
    try {
        const page = Number(request.body.page) || 1;
        const limit = Number(request.body.limit) || 10;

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
        console.log(error);

        return response.status(500).send({
            _status: false,
            _message: "Something went wrong.",
            _data: null
        });
    }
};

export const details = async (request, response) => {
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
        console.log(error);

        return response.status(500).send({
            _status: false,
            _message: "Something went wrong.",
            _data: null
        });
    }
};

export const update = async (request, response) => {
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
        console.log(error);

        return response.status(500).send({
            _status: false,
            _message: "Something went wrong.",
            _data: null
        });
    }
};

export const deleteSlot = async (request, response) => {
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
        console.log(error);

        return response.status(500).send({
            _status: false,
            _message: "Something went wrong.",
            _data: null
        });
    }
};