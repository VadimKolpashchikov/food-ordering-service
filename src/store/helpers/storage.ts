export function loadState<T>(key: string): T | undefined {
  try {
    const jsonData = localStorage.getItem(key);
    if (!jsonData) return undefined;
    return JSON.parse(jsonData);
  }
  catch (e) {
    console.error(e);
    return undefined;
  }
}

export function saveState<T>(key: string, state: T): void {
  const jsonData = JSON.stringify(state);
  localStorage.setItem(key, jsonData);
}
