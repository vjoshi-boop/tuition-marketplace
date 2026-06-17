import {
  Schema,
  model,
  models,
  Types,
} from "mongoose";

export interface IDocument {
  _id?: Types.ObjectId;

  originalName: string;

  mimeType: string;

  size: number;

  cloudinaryPublicId: string;

  cloudinaryUrl: string;

  uploadedBy: Types.ObjectId;

  caseId: Types.ObjectId;

  createdAt?: Date;

  updatedAt?: Date;
}

const DocumentSchema =
  new Schema<IDocument>(
    {
      originalName: {
        type: String,
        required: true,
        trim: true,
      },

      mimeType: {
        type: String,
        required: true,
      },

      size: {
        type: Number,
        required: true,
      },

      cloudinaryPublicId: {
        type: String,
        required: true,
      },

      cloudinaryUrl: {
        type: String,
        required: true,
      },

      uploadedBy: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },

      caseId: {
        type: Schema.Types.ObjectId,
        ref: "TuitionCase",
        required: true,
      },
    },
    {
      timestamps: true,
    }
  );

DocumentSchema.index({
  caseId: 1,
});

DocumentSchema.index({
  uploadedBy: 1,
});

export const DocumentModel =
  models.Document ||
  model<IDocument>(
    "Document",
    DocumentSchema
  );