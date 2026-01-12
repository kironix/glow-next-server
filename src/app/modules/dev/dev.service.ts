import QueryBuilder from 'mongoose-dynamic-querybuilder';
import { IDev } from './dev.interface';
import { Dev } from './dev.model';

const getAllDevs = async (req: any) => {
  const devsQuery = new QueryBuilder(Dev.find({}), req.query);
  await devsQuery
    .filter()
    .extraFilter()
    .search([]) // Add searchable fields here
    .sort()
    .paginate()
    .fields()
    .applyExclusions();

  const [devs, totalDevs] = await Promise.all([
    devsQuery.modelQuery,
    devsQuery.countTotal(),
  ]);

  return { devs, totalDevs };
};

const createDev = async (body: IDev) => {
  const result = await Dev.create(body);
  return result;
};

export const devServices = {
  getAllDevs,
  createDev,
};
