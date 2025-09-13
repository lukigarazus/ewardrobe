import * as z from "zod/v4";

export const ClothingPiece = z.object({
  id: z.uuid(),
  name: z.string(),
  photoUrl: z.url(),
  dominantColor: z.string().optional(),
});

export const FitPosition = z.object({
  id: z.uuid(),
  clotingPiece: ClothingPiece,
  x: z.number(),
  y: z.number(),
});

export const FitArrangement = z.object({
  id: z.uuid(),
  name: z.string(),
  fitPositions: z.array(FitPosition),
});

export const Fit = z.object({
  id: z.uuid(),
  name: z.string(),
  clothingPieces: z.array(ClothingPiece),
  fitArrangement: z.array(FitArrangement).optional(),
});

export const Wardrobe = z.object({
  id: z.uuid(),
  name: z.string(),
  fits: z.array(Fit),
  clothingPieces: z.array(ClothingPiece),
});

export type IClothingPiece = z.infer<typeof ClothingPiece>;
export type IFit = z.infer<typeof Fit>;
export type IFitArrangement = z.infer<typeof FitArrangement>;
export type IFitPosition = z.infer<typeof FitPosition>;
export type IWardrobe = z.infer<typeof Wardrobe>;
