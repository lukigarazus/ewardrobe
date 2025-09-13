import { useState, useMemo } from "react";
import { removeBackground } from "@imgly/background-removal";

const PhotoPicker = ({ onPick }: { onPick: (file: File) => void }) => {
  return (
    <div>
      <input type="file" onChange={(e) => onPick(e.target.files![0])} />
    </div>
  );
};

const removeBg = async (file: File, onRemoved: (blob: Blob) => void) => {
  removeBackground(file).then((blob: Blob) => {
    // The result is a blob encoded as PNG. It can be converted to an URL to be used as HTMLImage.src
    // const url = URL.createObjectURL(blob);
    onRemoved(blob);
  });
};

const BackgroiundRemover = ({
  onAccept,
}: {
  onAccept: (blob: Blob) => void;
}) => {
  const [photo, setPhoto] = useState<File | null>(null);
  const [bgRemoved, setBgRemoved] = useState<Blob | null>(null);
  const origURL = useMemo(() => {
    return photo && URL.createObjectURL(photo);
  }, [photo]);
  const bgRemovedURL = useMemo(() => {
    return bgRemoved && URL.createObjectURL(bgRemoved);
  }, [bgRemoved]);
  const handlePick = (file: File) => {
    setPhoto(file);
  };
  return (
    <div>
      <PhotoPicker onPick={handlePick} />
      {origURL && (
        <>
          <img
            height={400}
            width={400}
            style={{
              // use photo as background
              background: `url(${origURL})`,
              backgroundSize: "contain",
              backgroundRepeat: "no-repeat",
            }}
          />
          <button onClick={() => removeBg(photo!, setBgRemoved)}>
            Remove background
          </button>
        </>
      )}

      {bgRemovedURL && (
        <>
          <img
            height={400}
            width={400}
            src={bgRemovedURL}
            style={{
              // use photo as background
              background: `url(${bgRemovedURL})`,
              backgroundSize: "contain",
              backgroundRepeat: "no-repeat",
            }}
          />
          <button
            onClick={() => {
              onAccept(bgRemoved!);
            }}
          >
            Accept
          </button>
        </>
      )}
      {/* {photo && <button onClick={() => removeBg(photo, setBgRemoved)}>Remove background</button>} */}
    </div>
  );
};

export default BackgroiundRemover;
