import httpStatus from 'http-status';
import { catchAsync } from '../../../utils/catch-async';
import { sendResponse } from '../../../utils/send-response';
import { testServices } from './test.service';

const getAllTests = catchAsync(async (req, res) => {
  const result = await testServices.getAllTests(req as any);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Tests fetched successfully',
    data: result,
  });
});

const createTest = catchAsync(async (req, res) => {
  const result = await testServices.createTest(req.body);

  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: 'Test created successfully',
    data: result,
  });
});

export const testControllers = {
  getAllTests,
  createTest,
};
