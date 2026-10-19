// Baseline data and configuration for Sheet V: Bioenergy Power & Feedstock Generation
// Extracted directly from MPSEC_UpdatedVersion-05 May.xlsx sheets:
// - V.a-KD : Biomass Based Electricity & Biogas
// - V.b-PB : First & Second Generation Bio Fuels
// - V.c-PB : Advanced Bio Fuels (Offshore & Onshore Algae)
// - V.d-PB : Bio-feedstock Production & Bio-conversion

export const BIO_PROJECTION_YEARS = [
  "2021",
  "2025",
  "2029",
  "2035",
  "2040",
  "2045",
  "2050"
];

export const BIO_UTILIZATION_YEARS = [
  "2010",
  "2021",
  "2025",
  "2029",
  "2035",
  "2040",
  "2045",
  "2050"
];

export const BIO_TRAJECTORIES = [
  { id: "t1", label: "Trajectory 1", short: "T1" },
  { id: "t2", label: "Trajectory 2", short: "T2" },
  { id: "t3", label: "Trajectory 3", short: "T3" },
  { id: "t4", label: "Trajectory 4", short: "T4" }
];

export const BIO_LEVELS = [
  { id: "l1", label: "Level 1" },
  { id: "l2", label: "Level 2" },
  { id: "l3", label: "Level 3" },
  { id: "l4", label: "Level 4" }
];

export const INITIAL_BIOENERGY_VALUES = {
  // =============================================================
  // 1. V.a-KD : Biomass Based Electricity & Biogas
  // =============================================================
  // 1.1 Efficiency of Electricity Generation from Solid Bio Feedstock
  va_eff_t1_2021: "0.20",
  va_eff_t1_2025: "0.20",
  va_eff_t1_2029: "0.20",
  va_eff_t1_2035: "0.20",
  va_eff_t1_2040: "0.20",
  va_eff_t1_2045: "0.20",
  va_eff_t1_2050: "0.20",

  va_eff_t2_2021: "0.25",
  va_eff_t2_2025: "0.25",
  va_eff_t2_2029: "0.25",
  va_eff_t2_2035: "0.25",
  va_eff_t2_2040: "0.25",
  va_eff_t2_2045: "0.25",
  va_eff_t2_2050: "0.25",

  va_eff_t3_2021: "0.30",
  va_eff_t3_2025: "0.30",
  va_eff_t3_2029: "0.30",
  va_eff_t3_2035: "0.30",
  va_eff_t3_2040: "0.30",
  va_eff_t3_2045: "0.30",
  va_eff_t3_2050: "0.30",

  va_eff_t4_2021: "0.35",
  va_eff_t4_2025: "0.35",
  va_eff_t4_2029: "0.35",
  va_eff_t4_2035: "0.35",
  va_eff_t4_2040: "0.35",
  va_eff_t4_2045: "0.35",
  va_eff_t4_2050: "0.35",

  // 1.2 Fixed assumptions
  va_fixed_plf_biomass: "0.1768",
  va_fixed_lifecycle_biomass: "20",
  va_fixed_cuf_biogas: "0.35",
  va_fixed_asset_life_biogas: "25",

  // 1.3 Calculations - Net Electricity Units Generated from Biomass Plants (2021 & 2025 inputs)
  va_calc_net_elec_2021: "0.1410",
  va_calc_net_elec_2025: "0.1770",

  // =============================================================
  // 2. V.b-PB : First & Second Generation Bio Fuels
  // =============================================================
  // 2.1 Production Scenarios for Non Sugar Bio Energy Feedstock (Corn Production) - 2010 & 2021
  vb_corn_t1_2010: "0.0135",
  vb_corn_t1_2021: "4563.958",
  vb_corn_t2_2010: "0.0235",
  vb_corn_t2_2021: "3881.550",
  vb_corn_t3_2010: "0.0385",
  vb_corn_t3_2021: "3881.550",
  vb_corn_t4_2010: "0.0535",
  vb_corn_t4_2021: "3881.550",

  // 2.2 Fraction Sugarcane feedstock Utilized for Sugar Production (2 periods)
  vb_sugarcane_util_l1_p1: "0.85",
  vb_sugarcane_util_l1_p2: "0.80",
  vb_sugarcane_util_l2_p1: "0.85",
  vb_sugarcane_util_l2_p2: "0.85",
  vb_sugarcane_util_l3_p1: "0.85",
  vb_sugarcane_util_l3_p2: "0.90",
  vb_sugarcane_util_l4_p1: "0.85",
  vb_sugarcane_util_l4_p2: "0.95",

  // 2.3 Sugar yield from Sugarcane (2 periods)
  vb_sugar_yield_l1_p1: "0.10",
  vb_sugar_yield_l1_p2: "0.10",
  vb_sugar_yield_l2_p1: "0.10",
  vb_sugar_yield_l2_p2: "0.11",
  vb_sugar_yield_l3_p1: "0.10",
  vb_sugar_yield_l3_p2: "0.12",
  vb_sugar_yield_l4_p1: "0.10",
  vb_sugar_yield_l4_p2: "0.13",

  // 2.4 Population of State - 2010
  vb_pop_state_2010: "1128.8317",

  // 2.5 Annual Per Capita Consumption of Sugar
  vb_sugar_capita_t1_type: "0.0800",
  vb_sugar_capita_t1_2010: "18.40",
  vb_sugar_capita_t1_2021: "2.66",

  vb_sugar_capita_t2_type: "0.0977", // data display for T2 type
  vb_sugar_capita_t2_2010: "18.40",
  vb_sugar_capita_t2_2021: "2.66",

  vb_sugar_capita_t3_type: "0.1200",
  vb_sugar_capita_t3_2010: "18.40",
  vb_sugar_capita_t3_2021: "2.66",

  vb_sugar_capita_t4_type: "0.1400",
  vb_sugar_capita_t4_2010: "18.40",
  vb_sugar_capita_t4_2021: "2.66",

  // 2.6 Annual Sugar Exports (2010, 2021, 2025)
  vb_sugar_export_t1_2010: "1728000",
  vb_sugar_export_t1_2021: "0",
  vb_sugar_export_t1_2025: "0",

  vb_sugar_export_t2_2010: "1728000",
  vb_sugar_export_t2_2021: "0",
  vb_sugar_export_t2_2025: "0",

  vb_sugar_export_t3_2010: "1728000",
  vb_sugar_export_t3_2021: "0",
  vb_sugar_export_t3_2025: "0",

  vb_sugar_export_t4_2010: "1728000",
  vb_sugar_export_t4_2021: "0",
  vb_sugar_export_t4_2025: "0",

  // 2.7 Sugar (Minimum Closing Stock Required) - 2 fields
  vb_sugar_min_stock_p1: "206234.66",
  vb_sugar_min_stock_p2: "257793.32",

  // 2.8 Molasses yield from Sugarcane & Molasses available for Bioethanol
  vb_molasses_yield_sugarcane: "0.40",
  vb_molasses_avail_bioethanol: "0.85",

  // 2.9 Utilization factor for Bioethanol conversion table
  vb_util_factor_t1_2010: "0.00",
  vb_util_factor_t1_2021: "0.10",
  vb_util_factor_t1_2025: "0.20",
  vb_util_factor_t1_2029: "0.30",
  vb_util_factor_t1_2035: "0.30",
  vb_util_factor_t1_2040: "0.30",
  vb_util_factor_t1_2045: "0.30",
  vb_util_factor_t1_2050: "0.30",

  vb_util_factor_t2_2010: "0.00",
  vb_util_factor_t2_2021: "0.15",
  vb_util_factor_t2_2025: "0.25",
  vb_util_factor_t2_2029: "0.40",
  vb_util_factor_t2_2035: "0.40",
  vb_util_factor_t2_2040: "0.40",
  vb_util_factor_t2_2045: "0.40",
  vb_util_factor_t2_2050: "0.40",

  vb_util_factor_t3_2010: "0.00",
  vb_util_factor_t3_2021: "0.20",
  vb_util_factor_t3_2025: "0.30",
  vb_util_factor_t3_2029: "0.50",
  vb_util_factor_t3_2035: "0.50",
  vb_util_factor_t3_2040: "0.50",
  vb_util_factor_t3_2045: "0.50",
  vb_util_factor_t3_2050: "0.50",

  vb_util_factor_t4_2010: "0.00",
  vb_util_factor_t4_2021: "0.25",
  vb_util_factor_t4_2025: "0.35",
  vb_util_factor_t4_2029: "0.60",
  vb_util_factor_t4_2035: "0.60",
  vb_util_factor_t4_2040: "0.60",
  vb_util_factor_t4_2045: "0.60",
  vb_util_factor_t4_2050: "0.60",

  // 2.10 Surplus Corn Residue available as a bio energy feedstock table
  vb_corn_residue_t1_2010: "0.01",
  vb_corn_residue_t1_2021: "0.01",
  vb_corn_residue_t1_2025: "0.01",
  vb_corn_residue_t1_2029: "0.01",
  vb_corn_residue_t1_2035: "0.01",
  vb_corn_residue_t1_2040: "0.05",
  vb_corn_residue_t1_2045: "0.10",
  vb_corn_residue_t1_2050: "0.10",

  vb_corn_residue_t2_2010: "0.01",
  vb_corn_residue_t2_2021: "0.02",
  vb_corn_residue_t2_2025: "0.02",
  vb_corn_residue_t2_2029: "0.02",
  vb_corn_residue_t2_2035: "0.02",
  vb_corn_residue_t2_2040: "0.07",
  vb_corn_residue_t2_2045: "0.12",
  vb_corn_residue_t2_2050: "0.12",

  vb_corn_residue_t3_2010: "0.01",
  vb_corn_residue_t3_2021: "0.03",
  vb_corn_residue_t3_2025: "0.03",
  vb_corn_residue_t3_2029: "0.03",
  vb_corn_residue_t3_2035: "0.03",
  vb_corn_residue_t3_2040: "0.10",
  vb_corn_residue_t3_2045: "0.15",
  vb_corn_residue_t3_2050: "0.15",

  vb_corn_residue_t4_2010: "0.01",
  vb_corn_residue_t4_2021: "0.04",
  vb_corn_residue_t4_2025: "0.04",
  vb_corn_residue_t4_2029: "0.04",
  vb_corn_residue_t4_2035: "0.04",
  vb_corn_residue_t4_2040: "0.12",
  vb_corn_residue_t4_2045: "0.20",
  vb_corn_residue_t4_2050: "0.20",

  // 2.11 Surplus Baggase available as a bioenergy Feedstock table
  vb_bagasse_t1_2010: "0.00",
  vb_bagasse_t1_2021: "0.00",
  vb_bagasse_t1_2025: "0.00",
  vb_bagasse_t1_2029: "0.01",
  vb_bagasse_t1_2035: "0.01",
  vb_bagasse_t1_2040: "0.04",
  vb_bagasse_t1_2045: "0.10",
  vb_bagasse_t1_2050: "0.10",

  vb_bagasse_t2_2010: "0.00",
  vb_bagasse_t2_2021: "0.01",
  vb_bagasse_t2_2025: "0.01",
  vb_bagasse_t2_2029: "0.02",
  vb_bagasse_t2_2035: "0.02",
  vb_bagasse_t2_2040: "0.06",
  vb_bagasse_t2_2045: "0.15",
  vb_bagasse_t2_2050: "0.15",

  vb_bagasse_t3_2010: "0.00",
  vb_bagasse_t3_2021: "0.01",
  vb_bagasse_t3_2025: "0.01",
  vb_bagasse_t3_2029: "0.03",
  vb_bagasse_t3_2035: "0.03",
  vb_bagasse_t3_2040: "0.08",
  vb_bagasse_t3_2045: "0.20",
  vb_bagasse_t3_2050: "0.20",

  vb_bagasse_t4_2010: "0.00",
  vb_bagasse_t4_2021: "0.02",
  vb_bagasse_t4_2025: "0.02",
  vb_bagasse_t4_2029: "0.04",
  vb_bagasse_t4_2035: "0.04",
  vb_bagasse_t4_2040: "0.10",
  vb_bagasse_t4_2045: "0.25",
  vb_bagasse_t4_2050: "0.25",

  // =============================================================
  // 3. V.c-PB : Advanced Bio Fuels
  // =============================================================
  // 3.1 Input assumptions( Offshore based Macro Algae)
  vc_macro_eff_t1: "0.35",
  vc_macro_eff_t2: "0.43",
  vc_macro_eff_t3: "0.52",
  vc_macro_eff_t4: "0.60",

  vc_macro_prod_t1: "0.00293",
  vc_macro_prod_t2: "0.00410",
  vc_macro_prod_t3: "0.00645",
  vc_macro_prod_t4: "0.00879",

  // 3.2 Input assumptions( Onshore based Micro Algae)
  vc_micro_matter_t1: "0.18",
  vc_micro_matter_t2: "0.23",
  vc_micro_matter_t3: "0.28",
  vc_micro_matter_t4: "0.38",

  vc_micro_prod_t1: "0.00293",
  vc_micro_prod_t2: "0.00410",
  vc_micro_prod_t3: "0.00645",
  vc_micro_prod_t4: "0.00879",

  vc_micro_lipid_yield: "0.90",

  // =============================================================
  // 4. V.d-PB : Bio-feedstock Production & Bio-conversion
  // =============================================================
  // 4.1 Total Non Fodder Agriculture Residue (Notes col & 2015 col with first row input)
  vd_agri_notes_t1: "0.0090",
  vd_agri_notes_t2: "0.0130",
  vd_agri_notes_t3: "0.0170",
  vd_agri_notes_t4: "0.0210",
  vd_agri_base_2015: "42.9267",

  // 4.2 Total Non Fodder Forestry Arisings (Notes col & 2015 col with first row input)
  vd_forestry_notes_t1: "0.0000",
  vd_forestry_notes_t2: "0.0010",
  vd_forestry_notes_t3: "0.0020",
  vd_forestry_notes_t4: "0.0030",
  vd_forestry_base_2015: "8.6547",

  // 4.3 End Usage Split for Solid Bio Energy Feedstock in 2050 (3 columns)
  vd_split_cooking_t1: "0.20",
  vd_split_electricity_t1: "0.57",
  vd_split_liquid_t1: "0.0733",

  vd_split_cooking_t2: "0.25",
  vd_split_electricity_t2: "0.42",
  vd_split_liquid_t2: "0.1500",

  vd_split_cooking_t3: "0.20",
  vd_split_electricity_t3: "0.40",
  vd_split_liquid_t3: "0.2200",

  vd_split_cooking_t4: "0.00",
  vd_split_electricity_t4: "0.34",
  vd_split_liquid_t4: "0.3800",

  // 4.4 Trajectory for Bio Gas Projections (2 columns: 2021 & 2025)
  vd_biogas_proj_t1_2021: "0.1200",
  vd_biogas_proj_t1_2025: "0.2486",
  vd_biogas_proj_t2_2021: "0.1200",
  vd_biogas_proj_t2_2025: "0.2486",
  vd_biogas_proj_t3_2021: "0.1200",
  vd_biogas_proj_t3_2025: "0.2486",
  vd_biogas_proj_t4_2021: "0.1200",
  vd_biogas_proj_t4_2025: "0.2486",

  // 4.5 End Use Specific Split for Bio Energy (1 column: Delta)
  vd_end_split_delta_cooking: "-0.00987",
  vd_end_split_delta_electricity: "0.01300",
  vd_end_split_delta_liquid: "0.00183",
  vd_end_split_delta_others: "-0.00497"
};
