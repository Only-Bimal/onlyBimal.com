import React from "react";
import { useSkin } from "@/hooks/useSkin";
import BlueprintIndex from "@/themes/blueprint/BlueprintIndex";
import ClassicIndex from "@/themes/classic/ClassicIndex";

const Index: React.FC = () => {
  const { skin } = useSkin();
  return skin === "classic" ? <ClassicIndex /> : <BlueprintIndex />;
};

export default Index;
