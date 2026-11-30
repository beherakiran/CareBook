import slotModel from "../../models/slot.model.js";

export const view = async (request, response) => {
  try {
    const result = await slotModel.find({
      status: "available",
      deleted_at: null,
    });

    if (result.length === 0) {
      return response.status(404).send({
        _status: false,
        _message: "No available slots found.",
        _data: null,
      });
    } 

    return response.status(200).send({
      _status: true,
      _message: "Available slots found successfully.",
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


export const details = async (request, response) => {
    try {
        const { id } = request.params;

        const result = await slotModel.findOne({
            _id: id,
            status: "available",
            deleted_at: null
        });

        if (!result) {
            return response.status(404).send({
                _status: false,
                _message: "Available slot not found.",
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

