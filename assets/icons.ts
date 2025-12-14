export const icons = {
  dashboard: require('./dashboard.png'),
  filters: require('./filters.png'),
  plus: require('./plus.png'),
  orientation: require('./orientation.png'),
  task: require('./task.png'),
  taskHeart: require('./task-heart.png'),
  taskDone: require('./task-done.png'),
  profile: require('./profile.png'),
  check: require('./check.png'),
} as const;

export type IconName = keyof typeof icons;
