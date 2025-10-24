import { useState } from "react";
import ImageCard from "../image-card";

type GalleryImage = {
  src: string;
  description: string;
};

function Gallery() {
  const [inputSrc, setInputSrc] = useState("");
  const [inputDescription, setInputinputDescription] = useState("");
  const [images, setImages] = useState<GalleryImage[]>([]);

  const addImage = () => {
    if (inputSrc.trim() === "" || inputDescription.trim() === "") return;
    const image: GalleryImage = {
      src: inputSrc,
      description: inputDescription,
    };
    setImages([...images, image]);
    setInputSrc("");
    setInputinputDescription("");
  };

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="flex flex-col md:flex-row gap-2 mb-4">
        <input
          type="text"
          placeholder="URL da imagem"
          className="border rounded p-2 flex-1"
          value={inputSrc}
          onChange={(e) => setInputSrc(e.target.value)}
        />
        <input
          type="text"
          placeholder="Legenda"
          className="border rounded p-2 flex-1"
          value={inputDescription}
          onChange={(e) => setInputinputDescription(e.target.value)}
        />
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          onClick={addImage}
        >
          Adicionar
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {images.map(image => (
          <ImageCard
            src={image.src}
            description={image.description}
          />
        ))}
      </div>
    </div>
  );
}

export default Gallery;
