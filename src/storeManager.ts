import { load } from "@tauri-apps/plugin-store";
// import type { IClothingPiece } from "./domain";
// when using `"withGlobalTauri": true`, you may use
// const { load } = window.__TAURI__.store;

// Create a new store or load the existing one,
// note that the options will be ignored if a `Store` with that path has already been created
const store = await load("store.json", { autoSave: true });

const CLOTHING_PIECE_PREFIX = "CLOTHING_";
export const saveClothingPiece = async (id: string, data: string) => {
  await store.set(`${CLOTHING_PIECE_PREFIX}${id}`, data);
};
export const loadClothingPiece = async (id: string) => {
  return await store.get(`${CLOTHING_PIECE_PREFIX}${id}`);
};
export const listClothingPieces = async () => {
  return await Promise.all(
    (await store.keys())
      .filter((key) => key.startsWith(CLOTHING_PIECE_PREFIX))
      .map(async (key) => {
        return await store.get(key);
      }),
  );
};

const WARDROBE_PREFIX = "WARDROBE_";
export const saveWardrobe = async (id: string, data: string) => {
  await store.set(`${WARDROBE_PREFIX}${id}`, data);
};
export const loadWardrobe = async (id: string) => {
  console.log(store);
  return await store.get(`${WARDROBE_PREFIX}${id}`);
};
export const listWardrobes = async () => {
  return await Promise.all(
    (await store.keys())
      .filter((key) => key.startsWith(WARDROBE_PREFIX))
      .map(async (key) => {
        return await store.get(key);
      }),
  );
};
