const { validateTask, addTask, deleteTask } = require('./app');

describe('validateTask', () => {
  test('returns true for a valid non-empty string', () => {
    expect(validateTask('Buy groceries')).toBe(true);
  });

  test('returns false for an empty string', () => {
    expect(validateTask('')).toBe(false);
  });

  test('returns false for a whitespace-only string', () => {
    expect(validateTask('   ')).toBe(false);
  });

  test('returns false for a number', () => {
    expect(validateTask(42)).toBe(false);
  });

  test('returns false for null', () => {
    expect(validateTask(null)).toBe(false);
  });

  test('returns false for undefined', () => {
    expect(validateTask(undefined)).toBe(false);
  });

  test('returns false for an object', () => {
    expect(validateTask({})).toBe(false);
  });
});

describe('addTask', () => {
  test('appends a new task to an empty array', () => {
    const result = addTask([], 'Write tests');
    expect(result).toHaveLength(1);
    expect(result[0].text).toBe('Write tests');
  });

  test('returns original array unchanged when text is invalid', () => {
    const original = [{ id: 1, text: 'Existing task' }];
    const result = addTask(original, '');
    expect(result).toBe(original);
  });

  test('returns original array unchanged when text is whitespace only', () => {
    const original = [];
    const result = addTask(original, '   ');
    expect(result).toBe(original);
  });

  test('trims whitespace from the task text', () => {
    const result = addTask([], '  Trimmed task  ');
    expect(result[0].text).toBe('Trimmed task');
  });

  test('each new task has a unique numeric id', () => {
    const first = addTask([], 'Task A');
    const second = addTask(first, 'Task B');
    expect(typeof second[0].id).toBe('number');
    expect(typeof second[1].id).toBe('number');
    expect(second[0].id).not.toBe(second[1].id);
  });

  test('does not mutate the original array', () => {
    const original = [];
    const result = addTask(original, 'New task');
    expect(original).toHaveLength(0);
    expect(result).toHaveLength(1);
  });

  test('appends to an existing list without losing prior tasks', () => {
    const start = addTask([], 'First');
    const result = addTask(start, 'Second');
    expect(result).toHaveLength(2);
    expect(result[0].text).toBe('First');
    expect(result[1].text).toBe('Second');
  });
});

describe('deleteTask', () => {
  test('removes the task with the matching id', () => {
    const tasks = [
      { id: 1, text: 'Keep me' },
      { id: 2, text: 'Delete me' },
    ];
    const result = deleteTask(tasks, 2);
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe(1);
  });

  test('returns all tasks when id is not found', () => {
    const tasks = [{ id: 1, text: 'Only task' }];
    const result = deleteTask(tasks, 999);
    expect(result).toHaveLength(1);
  });

  test('returns an empty array when the only task is deleted', () => {
    const tasks = [{ id: 1, text: 'Solo task' }];
    const result = deleteTask(tasks, 1);
    expect(result).toHaveLength(0);
  });

  test('does not mutate the original array', () => {
    const tasks = [{ id: 1, text: 'Task' }];
    deleteTask(tasks, 1);
    expect(tasks).toHaveLength(1);
  });

  test('handles deletion from an empty array gracefully', () => {
    const result = deleteTask([], 1);
    expect(result).toEqual([]);
  });
});
