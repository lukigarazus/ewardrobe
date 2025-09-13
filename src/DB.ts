import {
  ClothingPiece,
  Wardrobe,
  FitPosition,
  FitArrangement,
  Fit,
  IWardrobe,
} from "./domain";
import { getClothingPhotoAsURL } from "./fileManager";
import {
  saveClothingPiece,
  loadClothingPiece,
  listClothingPieces,
  loadWardrobe,
  saveWardrobe as storeSaveWardrobe,
} from "./storeManager";

const WARDROBE_NAME = "Test";
const WARDROBE_ID = "cdd130d6-8d68-47af-b18e-9c706af1efe4";

export const getWardrobe = async (id: string): Promise<IWardrobe> => {
  const wardrobe = Wardrobe.safeParse(await loadWardrobe(id));
  if (wardrobe.success) {
    const w = wardrobe.data;
    w.clothingPieces = await Promise.all(
      w.clothingPieces.map(async (piece) => {
        return { ...piece, photoUrl: await getClothingPhotoAsURL(piece.id) };
      }),
    );
    return w;
  }
  return {
    id,
    name: WARDROBE_NAME,
    fits: [],
    clothingPieces: [],
  };
};

export const saveWardrobe = async (wardrobe: IWardrobe) => {
  console.log("Saving wardrobe", wardrobe);
  await storeSaveWardrobe(WARDROBE_ID, JSON.stringify(wardrobe));
  console.log("Saved wardrobe");
};

export const listWardrobes = async () => {
  return [await getWardrobe(WARDROBE_ID)];
};
