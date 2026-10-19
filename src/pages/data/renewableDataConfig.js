// Baseline data and configuration for Sheet IV: Renewable Power Generation
// Extracted directly from MPSEC_UpdatedVersion-05 May.xlsx sheets:
// - IV.a-VM : Solar PV (Capacity Utilisation Factors - 2021 & 2025 only)
// - IV.c.1-VM : Onshore Wind (Cumulative capacity & CUFs - 2021 & 2025 only)
// - IV.c.2-VM : Offshore Wind (Fixed assumptions - Capacity factor - all years)
// - IV.d-SD : Small Hydro (Fixed assumptions - CUF of new capacity addition - 2021 & 2025 only)
// - IV.e-VM : Distributed Solar PV (Weighted average CUF - 2021 only)

export const RENEWABLE_YEARS_OFFSHORE = [
  "2021",
  "2025",
  "2029",
  "2035",
  "2040",
  "2045",
  "2050"
];

export const TRAJECTORIES = [
  { id: "t1", label: "Trajectory 1", short: "T1" },
  { id: "t2", label: "Trajectory 2", short: "T2" },
  { id: "t3", label: "Trajectory 3", short: "T3" },
  { id: "t4", label: "Trajectory 4", short: "T4" }
];

export const INITIAL_RENEWABLE_VALUES = {
  // -------------------------------------------------------------
  // 1. IV.a-VM : Solar PV - Capacity Utilisation Factors (2021 & 2025 only)
  // -------------------------------------------------------------
  iv_a_cuf_t1_2021: "0.1885",
  iv_a_cuf_t1_2025: "0.1589",
  iv_a_cuf_t2_2021: "0.1885",
  iv_a_cuf_t2_2025: "0.1589",
  iv_a_cuf_t3_2021: "0.1885",
  iv_a_cuf_t3_2025: "0.1589",
  iv_a_cuf_t4_2021: "0.1885",
  iv_a_cuf_t4_2025: "0.1589",

  // -------------------------------------------------------------
  // 2. IV.c.1-VM : Onshore Wind (2021 & 2025 only)
  // -------------------------------------------------------------
  // Table 1: Onshore wind, cumulative capacity (GW)
  iv_c1_cum_cap_t1_2021: "2.519",
  iv_c1_cum_cap_t1_2025: "3.195",
  iv_c1_cum_cap_t2_2021: "2.519",
  iv_c1_cum_cap_t2_2025: "3.195",
  iv_c1_cum_cap_t3_2021: "2.519",
  iv_c1_cum_cap_t3_2025: "3.195",
  iv_c1_cum_cap_t4_2021: "2.519",
  iv_c1_cum_cap_t4_2025: "3.195",

  // Table 2: Weighted average of cumulative capacities and CUFs (%)
  iv_c1_cuf_t1_2021: "0.1800",
  iv_c1_cuf_t1_2025: "0.1684",
  iv_c1_cuf_t2_2021: "0.1800",
  iv_c1_cuf_t2_2025: "0.1684",
  iv_c1_cuf_t3_2021: "0.1800",
  iv_c1_cuf_t3_2025: "0.1684",
  iv_c1_cuf_t4_2021: "0.1800",
  iv_c1_cuf_t4_2025: "0.1684",

  // -------------------------------------------------------------
  // 3. IV.c.2-VM : Offshore Wind - Fixed assumptions - Capacity factor (2021-2050)
  // -------------------------------------------------------------
  iv_c2_cap_factor_2021: "0.33",
  iv_c2_cap_factor_2025: "0.33",
  iv_c2_cap_factor_2029: "0.33",
  iv_c2_cap_factor_2035: "0.36",
  iv_c2_cap_factor_2040: "0.36",
  iv_c2_cap_factor_2045: "0.37",
  iv_c2_cap_factor_2050: "0.38",

  // -------------------------------------------------------------
  // 4. IV.d-SD : Small Hydro - Fixed assumptions - CUF of new capacity addition (2021 & 2025 only)
  // -------------------------------------------------------------
  iv_d_cuf_new_cap_2021: "0.3226",
  iv_d_cuf_new_cap_2025: "0.4449",

  // -------------------------------------------------------------
  // 5. IV.e-VM : Distributed Solar PV - Weighted average of cumulative capacities and CUFs (2021 only)
  // -------------------------------------------------------------
  iv_e_cuf_t1_2021: "0.1890",
  iv_e_cuf_t2_2021: "0.1890",
  iv_e_cuf_t3_2021: "0.1890",
  iv_e_cuf_t4_2021: "0.1890"
};
