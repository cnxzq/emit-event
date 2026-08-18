import typescript from "@rollup/plugin-typescript";

function typescriptPlugin() {
  return typescript({
    compilerOptions: {
      declaration: false,
      declarationMap: false,
      emitDeclarationOnly: false,
      noEmit: false,
    },
  });
}

export default [
  {
    input: "src/index.ts",
    plugins: [typescriptPlugin()],
    output: {
      file: "dist/index.js",
      format: "es",
      sourcemap: true,
    },
  },
  {
    input: "src/default.ts",
    plugins: [typescriptPlugin()],
    output: [
      {
        file: "dist/index.cjs",
        format: "cjs",
        exports: "default",
        sourcemap: true,
      },
      {
        file: "dist/index.umd.js",
        format: "umd",
        name: "zqzyz.EmitEvent",
        exports: "default",
        sourcemap: true,
      },
      {
        file: "dist/index.system.js",
        format: "system",
        exports: "default",
        sourcemap: true,
      },
    ],
  },
];
