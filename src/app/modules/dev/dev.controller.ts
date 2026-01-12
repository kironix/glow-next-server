import httpStatus from 'http-status';
import { catchAsync } from '../../../utils/catch-async';
import { sendResponse } from '../../../utils/send-response';
import { devServices } from './dev.service';

const getAllDevs = catchAsync(async (req, res) => {
  const result = await devServices.getAllDevs(req as any);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Devs fetched successfully',
    data: result,
  });
});

const createDev = catchAsync(async (req, res) => {
  const result = await devServices.createDev(req.body);

  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: 'Dev created successfully',
    data: result,
  });
});

export const devControllers = {
  getAllDevs,
  createDev,
};
