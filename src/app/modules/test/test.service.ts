import QueryBuilder from 'mongoose-dynamic-querybuilder';
import { ITest } from './test.interface';
import { Test } from './test.model';

const getAllTests = async (req: any) => {
  const testsQuery = new QueryBuilder(Test.find({}), req.query);
  await testsQuery
    .filter()
    .extraFilter()
    .search([]) // Add searchable fields here
    .sort()
    .paginate()
    .fields()
    .applyExclusions();

  const [tests, totalTests] = await Promise.all([
    testsQuery.modelQuery,
    testsQuery.countTotal(),
  ]);

  return { tests, totalTests };
};

const createTest = async (body: ITest) => {
  const result = await Test.create(body);
  return result;
};

export const testServices = {
  getAllTests,
  createTest,
};
