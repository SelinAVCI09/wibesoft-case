// @ts-expect-error - Kutuphanenin tip dosyasi bulunmuyor
import { defineConfig } from '@7nohe/openapi-react-query-codegen';

export default defineConfig({
  input: './openapi.json',
  output: {
    workspace: './src/api/generated',
  },
  plugins: ['@hey-api/client-fetch']
});