/** @type {import('ts-jest').JestConfigWithTsJest} */
module.exports = {
  preset: "ts-jest",
  testEnvironment: "node",
  testMatch: ["**/*.test.ts"],
  globals: {
    "ts-jest": {
      // Override module vers CommonJS pour Jest (le tsconfig principal utilise nodenext)
      tsconfig: {
        module: "commonjs",
        moduleResolution: "node",
        experimentalDecorators: true,
        emitDecoratorMetadata: true,
        types: ["node", "jest"],
      },
    },
  },
};
