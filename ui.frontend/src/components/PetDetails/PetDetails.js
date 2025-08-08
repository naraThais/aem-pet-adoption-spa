import React, { useEffect, useState } from "react";
import "./PetDetails.css";
import { MapTo } from "@adobe/aem-spa-component-mapping";

function PetDetails() {
  const [data, setData] = useState(null);

  useEffect(() => {
    const stored = sessionStorage.getItem("petDetail");
    if (stored) {
      setData(JSON.parse(stored));
    }
  }, []);

  if (!data) {
    return <p className="no-pet">Nenhum Pet selecionado.</p>;
  }

  const { name, bread, age, description, image } = data;

  return (
    <main className="pet-details">
      {image && (
        <div
          className="pet-hero"
          style={{ backgroundImage: `url(${image})` }}
        />
      )}

      <section className="pet-info">
        <h1 className="pet-title">
          {name} <span className="pet-breed">({bread})</span>
        </h1>

        <div className="pet-infos">
          <h3>Idade:</h3>
          <p>{age}</p>
          <h3>Descrição:</h3>
          <p>{description}</p>
        </div>
      </section>
    </main>
  );
}

export default MapTo("catalogo/components/petdetails")(PetDetails);
