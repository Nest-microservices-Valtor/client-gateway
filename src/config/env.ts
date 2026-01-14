import 'dotenv/config';
import * as joi from 'joi';

interface IEnvVars {
  PORT: number;
  PRODUCTS_MS_HOST: string;
  PRODUCTS_MS_PORT: number;
}

const envsSchema = joi
  .object({
    PORT: joi.number().required(),
    PRODUCTS_MS_HOST: joi.string().required(),
    PRODUCTS_MS_PORT: joi.number().required(),
  })
  .unknown(true);

// eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
const { error, value } = envsSchema.validate(process.env);

if (error) {
  throw new Error(`Config validation error: ${error.message}`);
}

const envVarsToValidate: IEnvVars = value as IEnvVars;

export const envs = {
  port: envVarsToValidate.PORT,
  productsMSHost: envVarsToValidate.PRODUCTS_MS_HOST,
  productMSPort: envVarsToValidate.PRODUCTS_MS_PORT,
};
