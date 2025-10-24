type Props = {
  src: string;
  description: string;
};

function ImageCard({ src, description }: Props) {
  return (
    <div className="border rounded overflow-hidden">         
      <img
        src={src}
        alt={description}
        className="w-full h-48 object-cover"
      />
      <p className="p-2 text-center text-gray-700">{description}</p>
    </div>
  );
}

export default ImageCard;
