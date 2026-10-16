// Baseline data and configuration for Sheet III: Hydro Electric Power Generation
// Extracted directly from MPSEC_UpdatedVersion-05 May.xlsx sheet "III- ND"

export const HYDRO_YEARS = [
  "2021",
  "2025",
  "2029",
  "2035",
  "2040",
  "2045",
  "2050"
];

export const INITIAL_HYDRO_VALUES = {
  // Fixed assumptions: Load factor for Large Hydro (Fuel R.06)
  iii_fixed_load_factor_2021: "0.3308",
  iii_fixed_load_factor_2025: "0.3885",
  iii_fixed_load_factor_2029: "0.4019",
  iii_fixed_load_factor_2035: "0.4228",
  iii_fixed_load_factor_2040: "0.4411",
  iii_fixed_load_factor_2045: "0.4601",
  iii_fixed_load_factor_2050: "0.4800",

  // Large hydro plant size
  iii_fixed_plant_size: "1"
};
