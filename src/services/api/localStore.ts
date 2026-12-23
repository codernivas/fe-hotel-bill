// Starts from the JSON file, then keeps your changes in localStorage.
export function localStore<T extends object>(key: string, seed: T[], idKey: keyof T) {
  const read = (): T[] => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : seed;
    } catch {
      return seed;
    }
  };
  const write = (rows: T[]) => localStorage.setItem(key, JSON.stringify(rows));

  return {
    list: async () => read(),
    save: async (row: T) => {
      const rows = read();
      write(row[idKey]
        ? rows.map((r) => (r[idKey] === row[idKey] ? row : r))
        : [...rows, { ...row, [idKey]: Date.now() }]);
    },
    remove: async (id: number) => write(read().filter((r) => r[idKey] !== id)),
  };
}
