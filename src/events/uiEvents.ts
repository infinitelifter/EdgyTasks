type Listener = () => void;

const openNewTaskListeners = new Set<Listener>();

const emitOpenNewTask = () => {
  openNewTaskListeners.forEach(l => l());
};

const subscribeOpenNewTask = (listener: Listener) => {
  openNewTaskListeners.add(listener);
  return () => {
    openNewTaskListeners.delete(listener);
  };
};

export { emitOpenNewTask, subscribeOpenNewTask };
