import type { DeliveryFormatData, StorageFormatData } from "./types";

// Un repositorio por tipo de formato. Cuando haya base de datos,
// sólo cambia esta fábrica y el resto de la app no se toca.
function createRepo<T extends { id: string }>(key: string) {
  const read = (): T[] => {
    try { return JSON.parse(localStorage.getItem(key) ?? "[]"); } catch { return []; }
  };
  return {
    list: async () => read(),
    get: async (id: string) => read().find((f) => f.id === id) ?? null,
    save: async (f: T) => {
      const all = read().filter((x) => x.id !== f.id);
      localStorage.setItem(key, JSON.stringify([f, ...all]));
    },
    remove: async (id: string) =>
      localStorage.setItem(key, JSON.stringify(read().filter((x) => x.id !== id))),
  };
}

export const storageRepo = createRepo<StorageFormatData>("modulos:formatos:almacenamiento");
export const deliveryRepo = createRepo<DeliveryFormatData>("modulos:formatos:entrega");

// Alias para no romper la página de almacenamiento existente
export const formatosRepo = storageRepo;