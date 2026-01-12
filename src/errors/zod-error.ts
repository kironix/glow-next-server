import { ZodError, z } from 'zod';
import { TErrorSources, TGenericErrorResponse } from '../interface/error';

export function zodError(err: ZodError): TGenericErrorResponse {
  const errorSources: TErrorSources = err.issues.map(
    (issue: z.core.$ZodIssue) => {
      const lastPath = issue?.path[issue.path.length - 1];
      const pathValue: string | number =
        typeof lastPath === 'symbol'
          ? String(lastPath)
          : typeof lastPath === 'string' || typeof lastPath === 'number'
            ? lastPath
            : String(lastPath);
      return {
        path: pathValue,
        message: issue.message,
      };
    },
  );

  const statusCode = 400;

  return {
    statusCode,
    message: 'Validation Error',
    errorSources,
  };
}
