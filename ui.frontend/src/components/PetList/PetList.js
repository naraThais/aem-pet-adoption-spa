import React from "react";
import {
  MapTo,
  withComponentMappingContext,
  AllowedComponentsContainer
} from "@adobe/aem-react-editable-components";
import "./PetList.css";

const EditConfig = {
  emptyLabel: "Pet List",
  isEmpty: (props) =>
    !props || !props.cqItems || Object.keys(props.cqItems).length === 0
};

const PetList = (props) => (
<>
<h1 className="pet-list-title">Pets para adoção</h1>
  <AllowedComponentsContainer className="pet-list-grid pet-card-container" {...props} /></>
);

export default MapTo('catalogo/components/petlist')(
  withComponentMappingContext(PetList),
  EditConfig
);