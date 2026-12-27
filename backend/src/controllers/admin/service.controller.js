import ServiceModel from "../../models/service.model.js";

import fs from "fs/promises";
import path from "path";
import { uploadDir } from "../../middleware/upload.middleware.js";
import {
  deleteServiceImage,
  uploadServiceImage,
} from "../../utils/serviceImage.js";

// Removes a file from the local uploads folder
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
  let newImage = null;
  try{
  const existingService = await ServiceModel.findOne({
   service_name: request.body.service_name,
    deleted_at: null,
  });
    if (existingService) {
      const data = {
        _status: false,
        _message: "Service already exists",
        _data: "",
      };
      return response.status(409).send(data);
    }

   if (request.file) {
     newImage = await uploadServiceImage(request.file.path);
   }

   const result = await new ServiceModel({...request.body,
   image: newImage?.image || "",
   image_public_id: newImage?.image_public_id || "",
  }).save();
        const data = {
          _status: true,
          _message: "record created",
          _data: result,
        };
        return response.status(201).send(data);
      }
  catch (error) {
    await deleteServiceImage(newImage?.image_public_id);
    next(error)
  }
  finally {
    // The local file is only temporary
    if (request.file) {
      await removeImage(request.file.filename);
    }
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
  let newImage = null;
  try {
    var dateUpdate = {
      ...request.body,
      updated_at: Date.now(),
  };

    // The image only changes when a new file is uploaded
    delete dateUpdate.image;
    delete dateUpdate.image_public_id;
    let existingService = null;

    if (request.file) {
      existingService = await ServiceModel.findOne({
        _id: request.params.id,
        deleted_at: null,
      }).select("image image_public_id");

      if (!existingService) {
        return response.send({
          _status: false,
          _message: "Service not found",
          _data: "",
        });
      }

      newImage = await uploadServiceImage(request.file.path);
      Object.assign(dateUpdate, newImage);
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
        await deleteServiceImage(newImage?.image_public_id);
        return response.send({
          _status: false,
          _message: "Service not found",
          _data: "",
        });
      }

      // The database now uses the new image, so the old one can be removed
      if (newImage) {
        if (existingService.image_public_id) {
          await deleteServiceImage(existingService.image_public_id);
        } else {
          await removeImage(existingService.image);
        }
      }

      const data = {
        _status: true,
        _message: "record updated",
        _data: result,
      };
      return response.send(data);
    }
    catch(error) {
      await deleteServiceImage(newImage?.image_public_id);
      next(error);
    }
    finally {
      // The local file is only temporary
      if (request.file) {
        await removeImage(request.file.filename);
      }
    }
};


export const deleteService = async (request, response,next) => {
  try {
    const service = await ServiceModel.findOne({
      _id: request.params.id,
      deleted_at: null,
    }).select("image_public_id");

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

    await deleteServiceImage(service?.image_public_id);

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
