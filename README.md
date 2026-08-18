# @zqzyz/emit-event

[中文](#中文) | [English](#english)

## 中文

一个小巧、运行时零依赖的 JavaScript/TypeScript 事件发布订阅库。

- 支持 ESM、CommonJS、UMD 和 SystemJS
- 内置 TypeScript 类型声明
- 使用函数构造器和 prototype，不依赖 `class` 语法
- 构建目标为 ES5，便于兼容旧环境
- 支持永久监听、单次监听和指定触发次数

### 安装

```sh
pnpm add @zqzyz/emit-event
```

也可以使用 npm 或 Yarn：

```sh
npm install @zqzyz/emit-event
# 或
yarn add @zqzyz/emit-event
```

### ESM / TypeScript

默认导入和命名导入均可使用：

```ts
import EmitEvent, { EmitEvent as NamedEmitEvent } from "@zqzyz/emit-event";

const events = new EmitEvent();

events.on("message", (event, message: string) => {
  console.log(event.name, message);
});

events.emit("message", "你好");
```

### CommonJS

```js
const EmitEvent = require("@zqzyz/emit-event");

const events = new EmitEvent();
events.emit("ready");
```

### UMD

通过普通 `<script>` 标签加载后，构造器位于 `zqzyz.EmitEvent`：

```html
<script src="https://unpkg.com/@zqzyz/emit-event/dist/index.umd.js"></script>
<script>
  var events = new zqzyz.EmitEvent();
  events.on("ready", function (event) {
    console.log(event.name);
  });
  events.emit("ready");
</script>
```

### RequireJS / AMD

UMD 产物会自动识别 RequireJS，不需要额外的 AMD 构建。`paths` 中的地址不要添加
`.js` 后缀，因为 RequireJS 会自动补全：

```js
require.config({
  paths: {
    "emit-event":
      "https://unpkg.com/@zqzyz/emit-event/dist/index.umd",
  },
});

require(["emit-event"], function (EmitEvent) {
  var events = new EmitEvent();

  events.on("ready", function (event) {
    console.log(event.name);
  });

  events.emit("ready");
});
```

存在 AMD 加载器时，构造器会作为模块返回，不会写入全局
`zqzyz.EmitEvent`。

### SystemJS

```js
System.import(
  "https://unpkg.com/@zqzyz/emit-event/dist/index.system.js"
).then(function (module) {
  var events = new module.default();
  events.emit("ready");
});
```

### API

#### `on(name, callback, context?, time?)`

注册事件监听器。提供 `time` 时，监听器执行指定次数后自动移除。

`context` 参数是为了兼容原始 API 而保留的；当前版本不会将它绑定为回调函数的
`this`。

#### `once(name, callback, context?)`

注册只执行一次的监听器。

```ts
events.once("ready", (event) => {
  console.log(event.name);
});
```

#### `emit(name, ...args)`

触发事件。回调函数首先收到事件信息对象，随后收到传给 `emit` 的其他参数：

```ts
interface EmitEventEvent {
  from: EmitEvent;
  formElement: boolean;
  event?: Event;
  name: string;
}
```

### 兼容性

库的实现代码以 ES5 为目标，并且不使用 `class`。浏览器兼容范围取决于选择的
模块格式：

| 模块格式 | 浏览器兼容范围 | 说明 |
| --- | --- | --- |
| UMD | IE 9+、Chrome 5+、Firefox 4+、Safari 5+、Edge 全版本 | 推荐用于不支持原生 ES 模块的旧浏览器，通过普通 `<script>` 标签加载 |
| ESM | Chrome 61+、Firefox 60+、Safari 10.1+、iOS Safari 10.3+、Edge 16+ | 需要原生 ES 模块支持，或通过现代构建工具处理 |
| SystemJS | IE 11+ 及现代浏览器 | 需要 SystemJS 加载器；IE 11 还需要 Promise polyfill，使用 import map 时需要 fetch polyfill |
| CommonJS | 不直接在浏览器中运行 | 需要 Browserify、Webpack、Rollup 等构建工具转换或打包 |

上述 UMD 范围根据产物使用的 ES5 语法和 API 推导。目前自动化测试在 Node.js
中执行，尚未在每个旧版浏览器中逐一运行，因此它是兼容目标而不是所有浏览器的
正式测试保证。如果不需要兼容旧浏览器，推荐优先使用默认的 ESM 入口。
原生模块版本参考 [MDN JavaScript modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules)，
SystemJS 旧浏览器要求参考 [SystemJS 官方说明](https://github.com/systemjs/systemjs#ie11-support)。

### 开发

项目使用 pnpm：

```sh
pnpm install
pnpm typecheck
pnpm test
pnpm build
```

`pnpm build` 会在 `dist` 目录生成所有模块格式和 TypeScript 类型声明。
`pnpm test` 会先执行完整构建，再使用 Node.js 内置测试器验证所有模块格式和 API
行为。

## English

A small JavaScript/TypeScript event emitter with zero runtime dependencies.

- ESM, CommonJS, UMD, and SystemJS builds
- Bundled TypeScript declarations
- Function constructor and prototype implementation without `class` syntax
- ES5 build target for compatibility with older environments
- Persistent, one-time, and limited-count listeners

### Installation

```sh
pnpm add @zqzyz/emit-event
```

npm and Yarn are also supported:

```sh
npm install @zqzyz/emit-event
# or
yarn add @zqzyz/emit-event
```

### ESM / TypeScript

Both default and named imports are available:

```ts
import EmitEvent, { EmitEvent as NamedEmitEvent } from "@zqzyz/emit-event";

const events = new EmitEvent();

events.on("message", (event, message: string) => {
  console.log(event.name, message);
});

events.emit("message", "hello");
```

### CommonJS

```js
const EmitEvent = require("@zqzyz/emit-event");

const events = new EmitEvent();
events.emit("ready");
```

### UMD

When loaded through a regular `<script>` tag, the constructor is available as
`zqzyz.EmitEvent`:

```html
<script src="https://unpkg.com/@zqzyz/emit-event/dist/index.umd.js"></script>
<script>
  var events = new zqzyz.EmitEvent();
  events.on("ready", function (event) {
    console.log(event.name);
  });
  events.emit("ready");
</script>
```

### RequireJS / AMD

The UMD bundle detects RequireJS automatically, so a separate AMD build is not
needed. Do not include the `.js` extension in `paths`; RequireJS adds it
automatically:

```js
require.config({
  paths: {
    "emit-event":
      "https://unpkg.com/@zqzyz/emit-event/dist/index.umd",
  },
});

require(["emit-event"], function (EmitEvent) {
  var events = new EmitEvent();

  events.on("ready", function (event) {
    console.log(event.name);
  });

  events.emit("ready");
});
```

When an AMD loader is present, the constructor is returned as the module value
and is not assigned to the global `zqzyz.EmitEvent` name.

### SystemJS

```js
System.import(
  "https://unpkg.com/@zqzyz/emit-event/dist/index.system.js"
).then(function (module) {
  var events = new module.default();
  events.emit("ready");
});
```

### API

#### `on(name, callback, context?, time?)`

Registers an event listener. When `time` is provided, the listener is removed
after it has run that number of times.

The `context` argument is retained for compatibility with the original API;
the current version does not bind it as the callback's `this` value.

#### `once(name, callback, context?)`

Registers a listener that runs once.

```ts
events.once("ready", (event) => {
  console.log(event.name);
});
```

#### `emit(name, ...args)`

Emits an event. Each callback receives an event metadata object followed by the
additional arguments passed to `emit`:

```ts
interface EmitEventEvent {
  from: EmitEvent;
  formElement: boolean;
  event?: Event;
  name: string;
}
```

### Compatibility

The implementation targets ES5 and does not use `class`. Browser compatibility
depends on the selected module format:

| Format | Browser compatibility | Notes |
| --- | --- | --- |
| UMD | IE 9+, Chrome 5+, Firefox 4+, Safari 5+, and all Edge versions | Recommended for older browsers without native ES modules; load it with a regular `<script>` tag |
| ESM | Chrome 61+, Firefox 60+, Safari 10.1+, iOS Safari 10.3+, and Edge 16+ | Requires native ES module support or processing by a modern bundler |
| SystemJS | IE 11+ and modern browsers | Requires the SystemJS loader; IE 11 also needs a Promise polyfill and needs a fetch polyfill when import maps are used |
| CommonJS | Does not run directly in browsers | Requires conversion or bundling by Browserify, Webpack, Rollup, or a similar tool |

The UMD range is inferred from the ES5 syntax and APIs used in the generated
bundle. Automated tests currently run in Node.js rather than every listed
legacy browser, so this is a compatibility target rather than a formal test
guarantee for every browser version. Prefer the default ESM entry when legacy
browser support is not required.
Version information for native modules is based on
[MDN JavaScript modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules),
and legacy SystemJS requirements are documented in the
[official SystemJS guide](https://github.com/systemjs/systemjs#ie11-support).

### Development

The project uses pnpm:

```sh
pnpm install
pnpm typecheck
pnpm test
pnpm build
```

`pnpm build` generates every module format and the TypeScript declarations in
`dist`. `pnpm test` performs a complete build and then verifies every module
format and the API behavior with Node.js's built-in test runner.

## License

MIT
