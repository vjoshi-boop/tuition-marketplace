import { Schema, model, models, Types } from "mongoose";

export interface ITutorProfile {
  _id?: Types.ObjectId;

  userId: Types.ObjectId;

  displayName: string;

  qualifications: string[];

  experiences: string[];

  createdAt?: Date;

  updatedAt?: Date;
}

const TutorProfileSchema = new Schema<ITutorProfile>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    displayName: {
      type: String,
      required: true,
      trim: true,
    },

    qualifications: [
      {
        type: String,
        trim: true,
      },
    ],

    experiences: [
      {
        type: String,
        trim: true,
      },
    ],
  },
  {
    timestamps: true,
  }
);

export const TutorProfile =
  models.TutorProfile ||
  model<ITutorProfile>("TutorProfile", TutorProfileSchema);