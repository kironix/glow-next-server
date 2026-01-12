import cors from 'cors';

const allowlist = ['http://localhost:3000'];

type CorsCallback = (err: Error | null, allow?: boolean) => void;

const corsOptions: cors.CorsOptions = {
  origin: function (origin: string | undefined, callback: CorsCallback) {
    if (!origin || allowlist.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('CORS error: This origin is not allowed'), false);
    }
  },
  credentials: true,
};

export const corsHelper = cors(corsOptions);
