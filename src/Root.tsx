import React from "react";
import {Composition} from "remotion";
import {Opening15} from "./Opening15";

export const RemotionRoot:React.FC=()=>(
  <Composition
    id="Opening15"
    component={Opening15}
    durationInFrames={1470}
    fps={30}
    width={1920}
    height={1080}
  />
);
