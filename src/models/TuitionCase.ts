import { Schema, model, models, Types } from "mongoose";

export enum CaseStatus {
  OPEN = "open",
  MATCHED = "matched",
  CLOSED = "closed",
}

export interface ITuitionCase {
  _id?: Types.ObjectId;

  title: string;

  subject: string;

  level: string;

  location: string;

  budgetPerHour: number;

  status: CaseStatus;

  ownerId: Types.ObjectId;

  createdAt?: Date;

  updatedAt?: Date;
}

const TuitionCaseSchema = new Schema<ITuitionCase>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    subject: {
      type: String,
      required: true,
      trim: true,
    },

    level: {
      type: String,
      required: true,
      trim: true,
    },

    location: {
      type: String,
      required: true,
      trim: true,
    },

    budgetPerHour: {
      type: Number,
      required: true,
      min: 0,
    },

    status: {
      type: String,
      enum: Object.values(CaseStatus),
      default: CaseStatus.OPEN,
    },

    ownerId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export const TuitionCase =
  models.TuitionCase ||
  model<ITuitionCase>("TuitionCase", TuitionCaseSchema);