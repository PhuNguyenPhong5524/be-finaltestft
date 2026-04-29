import mongoose from "mongoose";

const teacherSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    isActive: {
      type: Boolean,
      default: true
    },

    isDeleted: {
      type: Boolean,
      default: false
    },

    code: {
      type: String,
      required: true,
      unique: true
    },

    startDate: {
      type: Date,
      default: null
    },

    endDate: {
      type: Date,
      default: null
    },

    teacherPositionsId: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "TeacherPosition"
      }
    ],

    degrees: [
      {
        type: {
          type: String,
          required: true
        },
        school: {
          type: String,
          required: true
        },
        major: {
          type: String,
          required: true
        },
        year: {
          type: Number,
          required: true
        },
        isGraduated: {
          type: Boolean,
          default: true
        }
      }
    ]
  },
  {
    timestamps: true
  }
);

    const TeacherModel = mongoose.model("Teacher", teacherSchema);
    export default TeacherModel;