import {
  writeFile,
  readFile,
  BaseDirectory,
  readDir,
  mkdir,
} from "@tauri-apps/plugin-fs";

async function saveFileBlob(path: string, data: Blob) {
  const uint8Array = new Uint8Array(await data.arrayBuffer());
  await writeFile(path, uint8Array, { baseDir: BaseDirectory.AppData });
}

export const init = async () => {
  try {
    const dir = await readDir("images", { baseDir: BaseDirectory.AppData });
  } catch (e) {
    await mkdir("images", { baseDir: BaseDirectory.AppData });
  }
};

export const saveClothingPhoto = async (name: string, data: Blob) => {
  await saveFileBlob(`images/${name}.png`, data);
};
export const getClothingPhotoAsURL = async (name: string) => {
  const file = await readFile(`images/${name}.png`, {
    baseDir: BaseDirectory.AppData,
  });
  const fileBlob = new Blob([file]);
  return URL.createObjectURL(fileBlob);
};
