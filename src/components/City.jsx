import React from "react";

const CityInfo = () => {
  const city = {
    name: "Вінниця",
    country: "Україна",
    yearOfFoundation: 1363,
    photos: [
      {
        id: 1,
        name: "Водонапірна вежа",
        src: "https://aws-travel-guide.s3.eu-west-1.amazonaws.com/default_image_size/6121696d56a4d_%D0%92%D1%96%D0%BD%D0%BD%D0%B8%D1%86%D1%8C%D0%BA%D0%B0_%D0%B2%D0%BE%D0%B4%D0%BE%D0%BD%D0%B0%D0%BF%D1%96%D1%80%D0%BD%D0%B0_%D0%B1%D0%B0%D1%88%D1%82%D0%B0.jpg",
      },
      {
        id: 2,
        name: "Площа міста",
        src: "https://hotel-savoy.vn.ua/wp-content/uploads/2016/04/9187.jpg",
      },
    ],
  };

  return (
    <div>
      <h1>{city.name}</h1>
      <p>Країна: {city.country}</p>
      <p>Рік заснування: {city.yearOfFoundation}</p>

      <h2>Фотографії:</h2>
      <div >
        {city.photos.map((photo) => (
          <div key={photo.id} style={{ textAlign: "center" }}>
            <img src={photo.src} alt={photo.name} width={300} />
            <p>{photo.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CityInfo;
