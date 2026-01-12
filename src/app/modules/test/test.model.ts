import { model, Schema } from 'mongoose';
import { type ITest } from './test.interface';

const TestSchema = new Schema<ITest>(
  {
    name: { type: String, required: true },
    // Add your schema fields here
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

export const Test = model<ITest>('Test', TestSchema);
