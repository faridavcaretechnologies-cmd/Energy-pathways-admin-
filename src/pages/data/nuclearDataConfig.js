// Baseline data and configuration for Sheet II: Nuclear Power Generation
// Extracted directly from MPSEC_UpdatedVersion-05 May.xlsx sheet "II-ND"

export const NUCLEAR_YEARS = [
  "2021",
  "2025",
  "2029",
  "2035",
  "2040",
  "2045",
  "2050"
];

export const NUCLEAR_TRAJECTORIES = [
  { id: 1, label: "Trajectory 1" },
  { id: 2, label: "Trajectory 2" },
  { id: 3, label: "Trajectory 3" },
  { id: 4, label: "Trajectory 4" }
];

export const INITIAL_NUCLEAR_VALUES = {
  // 1. Cumulative Nuclear Capacity (PHWR and Boiling water reactors) (GW)
  // Trajectory 1
  ii_nuc_cap_t1_2021: "0.273",
  ii_nuc_cap_t1_2025: "0.492",
  ii_nuc_cap_t1_2029: "0.671",
  ii_nuc_cap_t1_2035: "1.071",
  ii_nuc_cap_t1_2040: "1.579",
  ii_nuc_cap_t1_2045: "2.329",
  ii_nuc_cap_t1_2050: "3.436",

  // Trajectory 2
  ii_nuc_cap_t2_2021: "0.273",
  ii_nuc_cap_t2_2025: "0.492",
  ii_nuc_cap_t2_2029: "0.889",
  ii_nuc_cap_t2_2035: "1.286",
  ii_nuc_cap_t2_2040: "2.079",
  ii_nuc_cap_t2_2045: "3.361",
  ii_nuc_cap_t2_2050: "5.434",

  // Trajectory 3
  ii_nuc_cap_t3_2021: "0.273",
  ii_nuc_cap_t3_2025: "0.492",
  ii_nuc_cap_t3_2029: "0.633",
  ii_nuc_cap_t3_2035: "1.189",
  ii_nuc_cap_t3_2040: "2.012",
  ii_nuc_cap_t3_2045: "3.403",
  ii_nuc_cap_t3_2050: "5.756",

  // Trajectory 4
  ii_nuc_cap_t4_2021: "0.273",
  ii_nuc_cap_t4_2025: "0.492",
  ii_nuc_cap_t4_2029: "0.680",
  ii_nuc_cap_t4_2035: "1.348",
  ii_nuc_cap_t4_2040: "2.385",
  ii_nuc_cap_t4_2045: "4.220",
  ii_nuc_cap_t4_2050: "7.465",

  // 2. Fixed Assumptions
  // 2.1 Thermal efficiency (based on gross calorific values) (Ratio)
  ii_fixed_thermal_eff_2021: "0.35",
  ii_fixed_thermal_eff_2025: "0.35",
  ii_fixed_thermal_eff_2029: "0.35",
  ii_fixed_thermal_eff_2035: "0.35",
  ii_fixed_thermal_eff_2040: "0.35",
  ii_fixed_thermal_eff_2045: "0.35",
  ii_fixed_thermal_eff_2050: "0.35",

  // 2.2 Load factor (Ratio)
  ii_fixed_load_factor_2021: "0.78",
  ii_fixed_load_factor_2025: "0.80",
  ii_fixed_load_factor_2029: "0.80",
  ii_fixed_load_factor_2035: "0.80",
  ii_fixed_load_factor_2040: "0.80",
  ii_fixed_load_factor_2045: "0.80",
  ii_fixed_load_factor_2050: "0.80",

  // 2.3 Legacy plant capacities (added prior to 2012) (GW)
  ii_fixed_legacy_cap_2021: "0"
};
