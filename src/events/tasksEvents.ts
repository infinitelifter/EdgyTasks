type Listener = () => void;

const listeners = new Set<Listener>();

const emitTasksChanged = () => {
  listeners.forEach(l => l());
};

const subscribeTasksChanged = (listener: Listener) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export { emitTasksChanged, subscribeTasksChanged };
