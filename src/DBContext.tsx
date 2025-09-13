import {
  createContext,
  FC,
  PropsWithChildren,
  useContext,
  useEffect,
  useState,
} from "react";
import { listWardrobes, saveWardrobe } from "./DB";
import { IClothingPiece, IWardrobe } from "./domain";
import { saveClothingPhoto } from "./fileManager";

const DBContext = createContext({ kind: "loading" } as
  | { kind: "loading" }
  | {
      kind: "loaded";
      currentWardrobe: IWardrobe;
      saveClothingPiece: (piece: IClothingPiece) => Promise<void>;
      saveClothingPiecePhoto: (id: string, blob: Blob) => Promise<string>;
    });

export const DBContextProvider: FC<PropsWithChildren> = ({ children }) => {
  const [wardrobes, setWardrobes] = useState<IWardrobe[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    listWardrobes().then((wardrobes) => {
      setWardrobes(wardrobes);
      setReady(true);
    });
  }, []);
  return (
    <DBContext.Provider
      value={
        ready
          ? {
              kind: "loaded",
              saveClothingPiece: async (piece) => {
                const wardrobe = wardrobes[0]!;
                wardrobe.clothingPieces.push(piece);
                await saveWardrobe(wardrobe);
              },
              saveClothingPiecePhoto: async (id: string, blob) => {
                await saveClothingPhoto(id, blob);
                return "local-photo-for-now";
              },
              // loadClothingPiece: () => {},
              // listClothingPieces: () => {},
              currentWardrobe: wardrobes[0]!,
              // loadWardrobe: () => {},
              // listWardrobes: () => {},
            }
          : { kind: "loading" }
      }
    >
      {children}
    </DBContext.Provider>
  );
};

export const useDBContext = () => {
  return useContext(DBContext);
};
