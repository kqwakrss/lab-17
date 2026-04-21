import { useEffect, useState } from "react";
import { fetchPhotos } from "../api/photosApi";

const Gallery = () => {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const loadPhotos = async () => {
      setLoading(true);

      try {
        const data = await fetchPhotos(page, 4);
        setPhotos(data);
      } catch (error) {
        console.error(error);
      }

      setLoading(false);
    };

    loadPhotos();
  }, [page]);

  const nextPage = () => setPage(prev => prev + 1);

  const prevPage = () => {
    if (page > 1) {
      setPage(prev => prev - 1);
    }
  };

  return (
    <div>
      <h2>Gallery</h2>

      <button onClick={prevPage} disabled={page === 1}>
        Previous
      </button>

      <button onClick={nextPage}>
        Next
      </button>

      {loading && <p>Loading...</p>}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "10px" }}>
        {photos.map(photo => (
          <div key={photo.id}>
            <img src={photo.download_url} alt={photo.author} width="100%" />
            <p>{photo.author}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;