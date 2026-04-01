import express, { Express, Request, Response } from "express";
import dotenv from "dotenv";
import swaggerUI from 'swagger-ui-express';
import yaml from 'yamljs';
import cors from 'cors';

import accountRouter from './routes/account/account';
import serviceRouter from './routes/service/service';
import reactionRouter from './routes/reaction/reaction';
import areaRouter, { restartArea } from './routes/area/area'
import aboutRouter from './routes/about/about'
import actionRouter from './routes/actions/actions'
import connectRouter from './routes/connect/connect'
dotenv.config();

const app: Express = express();
const port = process.env.PORT || 3000;
// Load Swagger documentation
const swaggerDoc = yaml.load('./swagger.yaml');

// Middleware
app.use(cors());

// Body-parser middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Swagger UI setup
app.use('/api-doc', swaggerUI.serve, swaggerUI.setup(swaggerDoc));

// Routes
app.use('/accounts', accountRouter);
app.use('/services', serviceRouter);
app.use('/reactions', reactionRouter);
app.use('/actions', actionRouter);
app.use('/areas', areaRouter);
app.use('/about.json', aboutRouter);
app.use('/connect', connectRouter);

app.get("/", (req: Request, res: Response): void => {
  res.send("Express + TypeScript Server");
});

app.listen(port, (): void => {
  console.log(`Swagger link: http://localhost:${port}/api-doc/`);
  console.log(`Get documentation of the code: npm run doc`);
});

import { jobWeather } from "./actionFunc/weather";

jobWeather();

import { exchangeRate } from "./actionFunc/exchangeRate";

exchangeRate();

restartArea()
