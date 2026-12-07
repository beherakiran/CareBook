import mongoose from "mongoose"

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        match: /^[a-zA-Z ]{2,35}$/
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        lowercase: true,
        match: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
        unique:true,
        validate: {
            validator: async function (v) {
                const name = await this.constructor.findOne({ email: v });
                return !name;
            },
            message: props => `The specified email is already in use.`
        }
    },
    mobile_number: {
        type: String,
        match: /^[0-9]{8,15}$/
    },
    address: {
        type: String,
        trim: true,
        maxLength: [200, 'Address should not be more than 200 characters.']
    },
    age: {
        type: Number,
        min: [18, 'Age should be at least 18.'],
        max: [100, 'Age should not be more than 100.'],
        validate: {
            validator: (v) => v == null || Number.isInteger(v),
            message: props => `Age should be a whole number.`
        }
    },
    gender: {
        type: String,
        enum: {
            values: ['male', 'female', 'other'],
            message: 'Gender should be male, female or other.'
        }
    },
    password: {
        type: String,
        required: [true, 'Password is required'],
        minlength: [8, "Password must contain at least 8 characters."]
    },
    role_type : {
        type : String,
        default : 'user',
        required : [true, 'Role Type is required'],
        enum : ['user', 'admin']
    },
    status: {
        type: Boolean,
        default: true
    },
    created_at: {
        type: Date,
        default: Date.now
    },
    updated_at: {
        type: Date,
        default: Date.now
    },
    deleted_at: {
        type: Date,
        default: null
    }

})

const UserModel = mongoose.model("User",userSchema);
export default UserModel;