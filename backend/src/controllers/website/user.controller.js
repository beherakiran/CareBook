import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import UserModel from "../../models/user.model.js";

const saltRounds = 10;

//Register

export const register = async (request, response, next) => {
  try {
    const body = request.body || {};
    const { name, email, mobile_number, address, age, gender, password } = body;

    if (!password) {
      return response.status(400).send({
        _status: false,
        _message: "Password is required.",
        _data: null,
      });
    }
    if (typeof password !== "string" || password.length < 8) {
      return response.status(400).send({
        _status: false,
        _message: "Password must contain at least 8 characters.",
        _data: null,
      });
    }
    const saveData = {
      name,
      email,
      mobile_number,
      address,
      age,
      gender,
      password: await bcrypt.hash(password, saltRounds),
      role_type: "user",
    };
    const result = await UserModel(saveData).save();

    const secretKey = process.env.secret_key;
    var token = jwt.sign(
      { userId: result._id, role_type: result.role_type },
      secretKey,
      { expiresIn: "7d" },
    );

    var userData = result.toObject();
    delete userData.password;

    const data = {
      _status: true,
      _message: "Account registered successfully.",
      _token: token,
      _data: userData,
    };
    return response.status(201).send(data);
  } catch (error) {
    next(error);
  }
};

//login

export const login = async (request, response, next) => {
  try {
    const { email, password } = request.body || {};

    if (!email || !password) {
      return response.status(400).send({
        _status: false,
        _message: "Email and password are required.",
        _data: null,
      });
    }
    if (typeof email !== "string") {
      return response.status(400).send({
        _status: false,
        _message: "Email must be a valid string.",
        _data: null,
      });
    }
    var checkUser = await UserModel.findOne({
      email: request.body.email,
      role_type: "user",
      status: true,
    });

    if (!checkUser) {
      const data = {
        _status: false,
        _message: "Account does not exist.",
        _data: "",
      };

      return response.status(401).send(data);
    }

    var checkPassword = await bcrypt.compare(
      request.body.password,
      checkUser.password,
    );
    if (!checkPassword) {
      const data = {
        _status: false,
        _message: "Password is incorrect.",
        _data: "",
      };

      return response.status(401).send(data);
    }
    const secretKey = process.env.secret_key;

    var token = await jwt.sign(
      {
        userId: checkUser._id,
        role_type: checkUser.role_type,
      },
      secretKey,
      { expiresIn: "7d" },
    );
    var userData = checkUser.toObject();
    delete userData.password;
    const data = {
      _status: true,
      _message: "User login successfully.",
      _token: token,
      _data: userData,
    };
    return response.status(200).send(data);
  } catch (error) {
    next(error);
  }
};

//view

export const viewProfile = async (request, response, next) => {
  try {
    const userData = await UserModel.findOne({
      _id: request.userId,
      role_type: "user",
    }).select("-password");

    if (!userData) {
      const data = {
        _status: false,
        _message: "Account doesn't exist.",
        _data: "",
      };

      return response.status(404).send(data);
    }

    const data = {
      _status: true,
      _message: "Record found.",
      _data: userData,
    };

    return response.status(200).send(data);
  } catch (error) {
    next(error);
  }
};

export const updateProfile = async (request, response, next) => {
  try {
    var userData = await UserModel.findOne({
      _id: request.userId,
      role_type: "user",
    });

    if (!userData) {
      const data = {
        _status: false,
        _message: "Account doesn't exist.",
        _data: "",
      };

      return response.status(404).send(data);
    }

    // Only these fields can be changed from profile
    var body = request.body || {};

    ["name", "email", "mobile_number", "address", "age", "gender"].forEach(
      (key) => {
        if (body[key] !== undefined) {
          // Empty field is saved as null (enum / min / max validators allow null but not '')
          userData[key] = body[key] === "" ? null : body[key];
        }
      },
    );

    userData.updated_at = Date.now();

    // validateModifiedOnly : otherwise the unique email validator finds this same user and fails
    await userData.save({ validateModifiedOnly: true });

    var result = userData.toObject();
    delete result.password;

    const data = {
      _status: true,
      _message: "Profile updated succussfully.",
      _data: result,
    };

    return response.status(200).send(data);
  } catch (error) {
    next(error);
  }
};

export const changePassword = async (request, response, next) => {
  try {
    var { current_password, new_password, confirm_password } =
      request.body || {};

    if (!current_password || !new_password || !confirm_password) {
      const data = {
        _status: false,
        _message:
          "Current password, new password and confirm password are required.",
        _data: "",
      };

      return response.status(400).send(data);
    }

    if (new_password !== confirm_password) {
      const data = {
        _status: false,
        _message: "New password and confirm password do not match.",
        _data: "",
      };

      return response.status(400).send(data);
    }

    if (typeof new_password !== "string" || new_password.length < 8) {
      const data = {
        _status: false,
        _message: "Password must contain at least 8 characters.",
        _data: "",
      };

      return response.status(400).send(data);
    }

    var userData = await UserModel.findOne({
      _id: request.userId,
      role_type: "user",
    });

    if (!userData) {
      const data = {
        _status: false,
        _message: "Account doesn't exist.",
        _data: "",
      };

      return response.status(404).send(data);
    }

    var checkPassword = await bcrypt.compare(
      current_password,
      userData.password,
    );

    if (!checkPassword) {
      const data = {
        _status: false,
        _message: "Current password is incorrect.",
        _data: "",
      };

      return response.status(401).send(data);
    }

    if (current_password === new_password) {
      const data = {
        _status: false,
        _message: "New password must be different from current password.",
        _data: "",
      };

      return response.status(400).send(data);
    }

    userData.password = await bcrypt.hash(new_password, saltRounds);
    userData.updated_at = Date.now();

    await userData.save({ validateModifiedOnly: true });

    const data = {
      _status: true,
      _message: "Password changed succussfully.",
      _data: "",
    };

    return response.status(200).send(data);
  } catch (error) {
    next(error);
  }
};
