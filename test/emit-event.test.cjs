const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const vm = require("node:vm");
const EmitEvent = require("../dist/index.cjs");

test("exports the constructor through CommonJS", () => {
  assert.equal(typeof EmitEvent, "function");
});

test("uses an ES5-compatible prototype implementation", () => {
  const outputs = [
    "dist/index.cjs",
    "dist/index.js",
    "dist/index.umd.js",
    "dist/index.system.js",
  ];

  for (const output of outputs) {
    const source = readFileSync(output, "utf8");
    assert.doesNotMatch(source, /\bclass\s+/);
  }

  assert.equal(typeof EmitEvent.prototype.on, "function");
  assert.equal(typeof EmitEvent.prototype.once, "function");
  assert.equal(typeof EmitEvent.prototype.emit, "function");
});

test("exports default and named constructors through ESM", async () => {
  const module = await import("../dist/index.js");

  assert.equal(typeof module.default, "function");
  assert.equal(module.EmitEvent, module.default);
});

test("exposes the constructor through UMD", () => {
  const source = readFileSync("dist/index.umd.js", "utf8");
  const sandbox = {};

  vm.runInNewContext(source, sandbox);

  assert.equal(typeof sandbox.zqzyz.EmitEvent, "function");
});

test("exports the constructor through RequireJS-compatible AMD", () => {
  const source = readFileSync("dist/index.umd.js", "utf8");
  let moduleValue;
  const define = (factory) => {
    moduleValue = factory();
  };
  define.amd = {};

  vm.runInNewContext(source, { define });

  assert.equal(typeof moduleValue, "function");
});

test("exports the constructor through SystemJS", () => {
  const source = readFileSync("dist/index.system.js", "utf8");
  let registration;
  const sandbox = {
    System: {
      register(dependencies, declare) {
        registration = { declare, dependencies };
      },
    },
  };

  vm.runInNewContext(source, sandbox);
  assert.equal(registration.dependencies.length, 0);

  const exports = {};
  const module = registration.declare((name, value) => {
    exports[name] = value;
    return value;
  });
  module.execute();

  assert.equal(typeof exports.default, "function");
});

test("on receives event metadata and emitted arguments", () => {
  const emitter = new EmitEvent();
  const calls = [];

  emitter.on("message", (event, value) => calls.push({ event, value }));
  emitter.emit("message", 42);

  assert.equal(calls.length, 1);
  assert.equal(calls[0].event.from, emitter);
  assert.equal(calls[0].event.formElement, false);
  assert.equal(calls[0].event.name, "message");
  assert.equal(calls[0].value, 42);
});

test("once runs a listener only once", () => {
  const emitter = new EmitEvent();
  let count = 0;

  emitter.once("ready", () => count++);
  emitter.emit("ready");
  emitter.emit("ready");

  assert.equal(count, 1);
});

test("time limits the number of listener calls", () => {
  const emitter = new EmitEvent();
  let count = 0;

  emitter.on("tick", () => count++, undefined, 2);
  emitter.emit("tick");
  emitter.emit("tick");
  emitter.emit("tick");

  assert.equal(count, 2);
});
