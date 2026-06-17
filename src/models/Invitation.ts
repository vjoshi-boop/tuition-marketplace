import { Schema, model, models, Types } from "mongoose";

export interface IInvitation {
  _id?: Types.ObjectId;

  caseId: Types.ObjectId;

  tutorId: Types.ObjectId;

  invitedBy: Types.ObjectId;

  createdAt?: Date;
  updatedAt?: Date;
}

const InvitationSchema = new Schema<IInvitation>(
  {
    caseId: {
      type: Schema.Types.ObjectId,
      ref: "TuitionCase",
      required: true,
    },

    tutorId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    invitedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

InvitationSchema.index(
  {
    caseId: 1,
    tutorId: 1,
  },
  {
    unique: true,
  }
);

export const Invitation =
  models.Invitation ||
  model<IInvitation>("Invitation", InvitationSchema);