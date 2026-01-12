import { Types } from 'mongoose';

export type ITest = {
  _id: Types.ObjectId;
  name: string;
  // Add your fields here
  createdAt?: Date;
  updatedAt?: Date;
};
