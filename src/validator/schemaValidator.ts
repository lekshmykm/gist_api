import Ajv from 'ajv';
import addFormats from 'ajv-formats'
import { expect } from '@playwright/test';

const ajv = new Ajv({ allErrors: true });
addFormats(ajv)
export function validateSchema(schema: object, data: object) {
  const validate = ajv.compile(schema);
  const valid = validate(data);

  if (!valid) {
    throw new Error(`Schema validation failed: ${JSON.stringify(validate.errors)}`)
  }

  expect(valid).toBe(true);
}