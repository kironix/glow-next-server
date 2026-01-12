import express, { Application, Request, Response } from 'express';
import * as path from 'path';
import router from './app/routes';
import { globalErrorHandler } from './errors/global-error-handler';
import { notFound } from './middlewares/not-found';
import { corsHelper } from './utils/cors';

const app: Application = express();

// parsers
app.use(express.json());
app.use(corsHelper);

// Set EJS as the view engine
app.set('view engine', 'ejs');

// Set the path to the views directory
app.set('views', path.join(__dirname, '../views'));

// application routes
app.use('/api/v1', router);

// Welcome route
app.get('/', async (req: Request, res: Response) => {
  res.render('welcome');
});

app.use(globalErrorHandler);

app.use('*', notFound);

export { app };
