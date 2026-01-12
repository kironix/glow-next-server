import { model, Schema } from 'mongoose';
import { type IDev } from './dev.interface';

const DevSchema = new Schema<IDev>(
  {
    name: { type: String, required: true },
    // Add your schema fields here
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

export const Dev = model<IDev>('Dev', DevSchema);
