import ServiceModel from "../../models/service.model.js";

import fs from "fs/promises";
import path from "path";
import { uploadDir } from "../../middleware/upload.middleware.js";

const removeImage = async (imagePath) => {
  if (!imagePath) return;
  const filename = path.basename(imagePath);
  try {
    await fs.unlink(path.join(uploadDir, filename));
  } catch (error) {
    if (error.code !== "ENOENT") {
      console.error("Unable to remove service image:", error);
    }
  }
};


export const create = async (request, response,next) => {
  try{
  const existingService = await ServiceModel.findOne({
   service_name: request.body.service_name,
    deleted_at: null,
  });
    if (existingService) {
        if (request.file) {
        await removeImage(`/uploads/${request.file.filename}`);
      }
      const data = {
        _status: false,
        _message: "Service already exists",
        _data: "",
      };
      return response.status(409).send(data);
    }

   const result = await new ServiceModel({...request.body,
   image: request.file ? `/uploads/${request.file.filename}` : "",
  }).save();
        const data = {
          _status: true,
          _message: "record created",
          _data: result,
        };
        return response.status(201).send(data);
      }
  catch (error) {
    if (request.file) {
      await removeImage(request.file.filename);
    }
    next(error)
  }
};

export const view = async (request, response,next) => {
 try{
  var page = 1;
  var limit = 15;

  if (request.body) {
    if (request.body.limit) {
      limit = Number(request.body.limit);
    }

    if (request.body.page) {
      page = Number(request.body.page);
    }
  }

  var skip = (page - 1) * limit;

  var condition = {
    deleted_at: null,
  };

  if (request.body && request.body.service_name) {
    condition.service_name = {
      $regex: request.body.service_name,
       $options: "i",               
    };
  }

  var totalRecords = await ServiceModel.countDocuments(condition);

 const result = await ServiceModel.find(condition)
    .select("service_name description price duration image status")
    .sort({
      service_name: "asc",
      _id: "desc",
    })
    .limit(limit)
    .skip(skip);
      if (result.length != 0) {
        const data = {
          _status: true,
          _message: "record found",
          _paginate: {
            current_page: page,
            limit: limit,
            total_pages: Math.ceil(totalRecords / limit),
            total_records: totalRecords,
          },
          _data: result,
        };
        return response.status(200).send(data);
      } else {
        const data = {
          _status: false,
          _message: "No record found",
          _paginate: {
            current_page: page,
            limit: limit,
            total_pages: Math.ceil(totalRecords / limit),
            total_records: totalRecords,
          },
          _data: [],
        };
        return response.status(404).send(data);
      }
    }
    catch(error) {
      next(error);
    };
}

export const details = async (request, response,next) => {
  try {
 const result = await ServiceModel.findOne({
    _id: request.params.id,
    deleted_at: null,
  })
      if (result) {
        const data = {
          _status: true,
          _message: "record found",
          _data: result,
        };
        return response.send(data);
      } else {
        const data = {
          _status: false,
          _message: "No record found",
          _data: null,
        };
        return response.send(data);
      }
    }
    catch(error) {
      next(error);
    }
}

export const update = async (request, response,next) => {
  try {
    var dateUpdate = {
      ...request.body,
      updated_at: Date.now(),
  };

    // The image only changes when a new file is uploaded
    delete dateUpdate.image;
    let oldImage = "";

    if (request.file) {
      const existingService = await ServiceModel.findOne({
        _id: request.params.id,
        deleted_at: null,
      }).select("image");
      oldImage = existingService?.image;
      dateUpdate.image = `/uploads/${request.file.filename}`;
    }

 const result = await ServiceModel.updateOne(
    {
      _id: request.params.id,
      deleted_at: null,
    },
    dateUpdate,
    { runValidators: true }
  )
    
      if (result.matchedCount === 0) {
        if (request.file) {
          await removeImage(request.file.filename);
        }
        return response.send({
          _status: false,
          _message: "Service not found",
          _data: "",
        });
      }

      await removeImage(oldImage);

      const data = {
        _status: true,
        _message: "record updated",
        _data: result,
      };
      return response.send(data);
    }
    catch(error) {
      if (request.file) {
        await removeImage(request.file.filename);
      }
      next(error);
    }
};


export const deleteService = async (request, response,next) => {
  try {
    const result = await ServiceModel.updateOne(
      {
        _id: request.params.id,
        deleted_at: null,
      },
      {
        deleted_at: Date.now(),
      }
    );
      if (result.matchedCount === 0) {
      return response.send({
        _status: false,
        _message: "Service not found",
        _data: "",
      });
    }
    return response.send({
      _status: true,
      _message: "record Deleted",
      _data: result,
    });
  } catch (error) {
    next(error);
  }
};

         

export const changeStatus = async (request, response,next) => {
  try {
  const service = await ServiceModel.findOne({
    _id: request.params.id,
    deleted_at: null,
  });

  if (service) {
    const dateUpdate = {
      status: !service.status,
      updated_at: Date.now(),
    };
    const result = await ServiceModel.updateOne(
      { _id: request.params.id },
      dateUpdate
    )
        return response.status(200).send({
          _status: true,
          _message: "Status changed successfully",
          _data: result,
        });
      } else {
    return response.status(404).send({
      _status: false,
      _message: "Service not found",
      _data: "",
    });
  }
}catch (error) {
  next(error);
}
}
