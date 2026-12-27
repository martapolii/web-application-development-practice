let tasks = []; // Simulated in-memory database

export const Task = {
  getAll: () => tasks,
  create: task => {
    tasks.push(task);
    return task;
  },
  update: (id, updatedTask) => {
    tasks = tasks.map(task => (task.id === parseInt(id) ? updatedTask : task));
    return updatedTask;
  },
  delete: id => {
    tasks = tasks.filter(task => task.id !== parseInt(id));
  }
};
