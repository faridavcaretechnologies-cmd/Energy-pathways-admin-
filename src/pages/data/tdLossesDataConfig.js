// Baseline data and configuration for Sheet VII: Electricity Distribution, Storage, and Balancing
// Extracted directly from MPSEC_UpdatedVersion-05 May.xlsx sheet "VII.b-KS" (T&D Losses)
// Section: Trajectory assumptions - T&D- Technical Losses and T&D Technical and Commercial Losses (2020, 2021, 2025)

export const TD_LOSSES_YEARS = ["2020", "2021", "2025"];

export const TD_TRAJECTORIES = [
  { id: "t1", label: "Trajectory 1", short: "T1" },
  { id: "t2", label: "Trajectory 2", short: "T2" },
  { id: "t3", label: "Trajectory 3", short: "T3" },
  { id: "t4", label: "Trajectory 4", short: "T4" }
];

export const INITIAL_TD_LOSSES_VALUES = {
  // -------------------------------------------------------------
  // Table 1: T&D- Technical Losses (Unit: % / Ratio)
  // -------------------------------------------------------------
  td_tech_loss_t1_2020: "0.2730",
  td_tech_loss_t1_2021: "0.2759",
  td_tech_loss_t1_2025: "0.2588",

  td_tech_loss_t2_2020: "0.2730",
  td_tech_loss_t2_2021: "0.2759",
  td_tech_loss_t2_2025: "0.2588",

  td_tech_loss_t3_2020: "0.2730",
  td_tech_loss_t3_2021: "0.2759",
  td_tech_loss_t3_2025: "0.2588",

  td_tech_loss_t4_2020: "0.2730",
  td_tech_loss_t4_2021: "0.2759",
  td_tech_loss_t4_2025: "0.2588",

  // -------------------------------------------------------------
  // Table 2: T&D Technical and Commercial Losses (Unit: % / Ratio)
  // -------------------------------------------------------------
  td_comm_loss_t1_2020: "0.3038",
  td_comm_loss_t1_2021: "0.2136",
  td_comm_loss_t1_2025: "0.2276",

  td_comm_loss_t2_2020: "0.3038",
  td_comm_loss_t2_2021: "0.2136",
  td_comm_loss_t2_2025: "0.2276",

  td_comm_loss_t3_2020: "0.3038",
  td_comm_loss_t3_2021: "0.2136",
  td_comm_loss_t3_2025: "0.2276",

  td_comm_loss_t4_2020: "0.3038",
  td_comm_loss_t4_2021: "0.2136",
  td_comm_loss_t4_2025: "0.2276"
};
