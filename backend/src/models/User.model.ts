import mongoose from "mongoose"

const userSchema = new mongoose.Schema(
    {
        firstName: {
            type: String,

            required: true,

            trim: true,
        },

        lastName: {
            type: String,

            required: true,

            trim: true,
        },

        email: {
            type: String,

            unique: true,

            required: true,

            lowercase: true,

            trim: true,
        },

        password: {
            type: String,

            required: true,

            select: false,
        },

        role: {
            type: String,

            enum: ["admin", "user"],

            default: "user",
        },
    },

    {
        timestamps: true,
    }
)

export default mongoose.model(
    "User",

    userSchema
)
