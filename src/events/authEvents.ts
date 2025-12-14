type Listener = () => void;

const listeners = new Set<Listener>();

const emitUnauthorized = () => {
  listeners.forEach(l => l());
};

const subscribeUnauthorized = (listener: Listener) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export { emitUnauthorized, subscribeUnauthorized };
