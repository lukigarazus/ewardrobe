import { useState } from "react";
import BackgroiundRemover from "./BackgroundRemover";
import { useDBContext } from "./DBContext";

const CONTAINER_STYLE = {
  border: "1px solid black",
  padding: "5px",
};

const ClothingPieceCreator = () => {
  const context = useDBContext();
  if (context.kind === "loading") return <div>Loading</div>;
  const [name, setName] = useState("");
  const [photo, setPhoto] = useState<Blob | null>(null);
  return (
    <div style={CONTAINER_STYLE}>
      <h3>New piece</h3>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <BackgroiundRemover
        onAccept={(blob) => {
          setPhoto(blob);
        }}
      />
      <button
        disabled={!photo || !name}
        onClick={async () => {
          const id = crypto.randomUUID();
          await context.saveClothingPiecePhoto(id, photo!);
          console.log("SAVED PHOTO");
          await context.saveClothingPiece({ id, name, photoUrl: "" });
          console.log("SAVED PIECE");
        }}
      >
        Save
      </button>
    </div>
  );
};

const App = () => {
  const context = useDBContext();
  if (context.kind === "loading") return <div>Loading</div>;
  console.log(context.currentWardrobe);
  return (
    <div>
      {/* <div style={{ border: "1px solid black", padding: "5px" }}> */}
      {/*   <BackgroiundRemover onAccept={() => {}} /> */}
      {/* </div> */}
      <div style={CONTAINER_STYLE}>
        <h2>Clothing pieces</h2>
        <div>
          {context.currentWardrobe.clothingPieces.map((piece) => (
            <div>Piece</div>
          ))}
        </div>
        <ClothingPieceCreator />
      </div>
      <div style={CONTAINER_STYLE}>
        <h2>Fits</h2>
        <div>
          {context.currentWardrobe.fits.map((fit) => (
            <div>Fit</div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
