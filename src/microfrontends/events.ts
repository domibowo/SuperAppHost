import EventEmitter from 'eventemitter3';

export const eventBus = new EventEmitter();

export const emitEvent = (event: string, data?: any) => {
  eventBus.emit(event, data);
};

export const listenEvent = (event: string, handler: (data?: any) => void) => {
  eventBus.on(event, handler);
  return () => eventBus.off(event, handler);
};
