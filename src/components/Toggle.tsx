import React from "react";
// 1. Import FormControlLabel dari MUI
import { Switch, FormControlLabel } from "@mui/material";

type toggleProps = {
  checked: boolean;
  label: string; // Anda sudah menambahkannya di sini, mantap!
  onChange: (checked: boolean) => void;
};

// 2. Jangan lupa tangkap properti 'label' di sini
export default function Toggle({ checked = true, label="Label", onChange }: toggleProps) {
  return (
    <div>
      {/* 3. Gunakan FormControlLabel */}
      <FormControlLabel
        // label={teks_anda}
        label={label}
        
        // control={komponen_input_anda}
        control={
          <Switch
            checked={checked}
            onChange={(event, isChecked) => onChange(isChecked)}
            slotProps={{ input: { "aria-label": "controlled" } }}
          />
        }
      />
    </div>
  );
}
