import { Typography } from "@mui/material";
import {Slider} from "@mui/material";
import React from "react";

type sliderProps = {
  min: number;
  max: number;
  label: string;
  tickLabel: { value: number; label: string }[];
  value: number,
  onChange: (sliderValue: number) => void;
};

export default function CustomSlider({
  min = 0,
  max = 5,
  label = "",
  tickLabel = [],
  value, 
  onChange
}:sliderProps) {
  return (
    <div>
      <Typography variant="h5">{label}</Typography>
      <Slider value={value} step={1} marks={tickLabel} min={min} max={max} onChange={(event, newValue) => {
           // Lempar newValue-nya saja ke atas (di-cast sebagai number)
           onChange(newValue as number);
        }} />
    </div>
  );
}
