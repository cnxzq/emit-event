export type ControlEventConstructor = {
  new (): EmitEventEvent;
};

export type EmitEventCallback = (
  event: EmitEventEvent,
  ...args: any[]
) => void;

export interface EmitEventEvent {
  from: EmitEvent;
  formElement: boolean;
  event?: Event;
  name: string;
}

export type EventsItem = {
  time: number | undefined;
  context: any;
  callback: EmitEventCallback;
};

export type Events = Record<string, EventsItem[] | undefined>;

export interface EmitEvent {
  on(
    key: string,
    fn: EmitEventCallback,
    context?: any,
    time?: number,
  ): void;
  once(key: string, fn: EmitEventCallback, context?: any): void;
  emit(key: string, ...args: any[]): void;
}

export type EmitEventConstructor = {
  new (): EmitEvent;
  prototype: EmitEvent;
};

type InternalEmitEvent = EmitEvent & {
  _events: Events;
};

export const EmitEvent = function EmitEvent(this: InternalEmitEvent) {
  this._events = {};
} as unknown as EmitEventConstructor;

EmitEvent.prototype.on = function (
  this: InternalEmitEvent,
  key: string,
  fn: EmitEventCallback,
  context?: any,
  time?: number,
): void {
  let events = this._events[key];
  if (events === undefined) {
    events = this._events[key] = [];
  }
  events.push({
    time,
    context,
    callback: fn,
  });
};

EmitEvent.prototype.once = function (
  this: InternalEmitEvent,
  key: string,
  fn: EmitEventCallback,
  context?: any,
): void {
  this.on(key, fn, context, 1);
};

EmitEvent.prototype.emit = function (
  this: InternalEmitEvent,
  key: string,
  ...args: any[]
): void {
  const listeners = this._events[key];
  if (listeners !== undefined) {
    listeners.forEach((item) => {
      item.callback(
        {
          formElement: false,
          from: this,
          name: key,
        },
        ...args,
      );
      if (item.time !== undefined) {
        item.time--;
      }
    });

    // Remove listeners that have responded the requested number of times.
    this._events[key] = listeners.filter(
      (item) => item.time === undefined || item.time > 0,
    );
  }
};

export default EmitEvent;
