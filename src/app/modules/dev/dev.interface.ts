import { Types } from 'mongoose';

export type IDev = {
  _id: Types.ObjectId;
  name: string;
  // Add your fields here
  createdAt?: Date;
  updatedAt?: Date;
};
