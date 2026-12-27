import ServiceModel from "../../models/service.model.js";

export const view = async (request, response ,next) => {
  try{
 const result = await ServiceModel.find({
    status: true,
    deleted_at: null,
  })
    .select("service_name description price duration image")
    .sort({
      service_name: "asc",
      _id: "desc",
    })
    
      if (result.length !== 0) {
        const data = {
          _status: true,
          _message: "record found",
          _data: result,
        };

        return response.status(200).send(data);
      } else {
        const data = {
          _status: false,
          _message: "No record found",
          _data: [],
        };
        return response.status(404).send(data);
      }
} catch(error) {
      next(error);
    }
  }


export const details = async (request, response,next) => {
  try {
    const result = await ServiceModel.findOne({
      _id: request.params.id,
      status: true,
      deleted_at: null,
    }).select("service_name description price duration");

    if (result) {
      const data = {
        _status: true,
        _message: "Record Found.",
        _data: result,
      };

      return response.send(data);
    } else {
      const data = {
        _status: false,
        _message: "No Record Found.",
        _data: null,
      };

      return response.send(data);
    }
  } catch (error) {
    next(error);
  }
};