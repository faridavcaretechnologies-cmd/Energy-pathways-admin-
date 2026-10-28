/**
 * Baseline data and configuration for Sheet VII: Electricity Grid, Trade, Losses & Storage
 * Extracted directly from MHSEC_copy.xlsx sheets:
 * - VII.a (Electricity trade, sheet37.xml)
 * - VII.b (T&D Losses, sheet35.xml)
 * - VII.c (Storage, sheet40.xml)
 * All milestone years (2021..2070) supported.
 * Formula-calculated "Chosen" rows removed per user request.
 */

export const GRID_STORAGE_YEARS = [
  "2021",
  "2022",
  "2023",
  "2030",
  "2035",
  "2040",
  "2045",
  "2047",
  "2050",
  "2055",
  "2060",
  "2065",
  "2070"
];

export const STORAGE_PROJECTION_YEARS = [
  "2021",
  "2022",
  "2023",
  "2030",
  "2035",
  "2040",
  "2045",
  "2047"
];

export const GRID_STORAGE_TRAJECTORIES = [
  { id: "t1", label: "1", name: "Trajectory 1", desc: "Low Scenario" },
  { id: "t2", label: "2", name: "Trajectory 2", desc: "Medium Scenario" },
  { id: "t3", label: "3", name: "Trajectory 3", desc: "High Scenario" },
  { id: "t4", label: "4", name: "Trajectory 4", desc: "Very High Scenario" },
  { id: "user", label: "User Input", name: "User Input", desc: "User-defined custom driver" }
];

export const GRID_STORAGE_COST_LEVELS = [
  { id: "high", label: "High estimate" },
  { id: "point", label: "Point estimate" },
  { id: "low", label: "Low estimate" }
];

export const INITIAL_GRID_STORAGE_VALUES = {
  "vii_a_import_t1_2021": "1.82",
  "vii_a_import_t1_2022": "2.25",
  "vii_a_import_t1_2023": "3.051563",
  "vii_a_import_t1_2030": "7.875",
  "vii_a_import_t1_2035": "15.75",
  "vii_a_import_t1_2040": "20.101435",
  "vii_a_import_t1_2045": "25.65509",
  "vii_a_import_t1_2047": "28.284737",
  "vii_a_import_t1_2050": "32.743119",
  "vii_a_import_t1_2055": "41.789439",
  "vii_a_import_t1_2060": "53.33509",
  "vii_a_import_t1_2065": "68.070592",
  "vii_a_import_t1_2070": "86.877242",
  "vii_a_import_t2_2021": "1.82",
  "vii_a_import_t2_2022": "2.25",
  "vii_a_import_t2_2023": "2.90625",
  "vii_a_import_t2_2030": "7.5",
  "vii_a_import_t2_2035": "15",
  "vii_a_import_t2_2040": "19.144223",
  "vii_a_import_t2_2045": "24.433419",
  "vii_a_import_t2_2047": "26.937845",
  "vii_a_import_t2_2050": "31.183923",
  "vii_a_import_t2_2055": "39.799466",
  "vii_a_import_t2_2060": "50.795324",
  "vii_a_import_t2_2065": "64.829136",
  "vii_a_import_t2_2070": "82.740231",
  "vii_a_import_t3_2021": "1.82",
  "vii_a_import_t3_2022": "2.25",
  "vii_a_import_t3_2023": "2.760937",
  "vii_a_import_t3_2030": "7.125",
  "vii_a_import_t3_2035": "14.25",
  "vii_a_import_t3_2040": "18.187012",
  "vii_a_import_t3_2045": "23.211748",
  "vii_a_import_t3_2047": "25.590953",
  "vii_a_import_t3_2050": "29.624727",
  "vii_a_import_t3_2055": "37.809492",
  "vii_a_import_t3_2060": "48.255558",
  "vii_a_import_t3_2065": "61.587679",
  "vii_a_import_t3_2070": "78.603219",
  "vii_a_import_t4_2021": "1.82",
  "vii_a_import_t4_2022": "2.25",
  "vii_a_import_t4_2023": "2.615625",
  "vii_a_import_t4_2030": "6.75",
  "vii_a_import_t4_2035": "13.5",
  "vii_a_import_t4_2040": "17.229801",
  "vii_a_import_t4_2045": "21.990077",
  "vii_a_import_t4_2047": "24.24406",
  "vii_a_import_t4_2050": "28.06553",
  "vii_a_import_t4_2055": "35.819519",
  "vii_a_import_t4_2060": "45.715792",
  "vii_a_import_t4_2065": "58.346222",
  "vii_a_import_t4_2070": "74.466207",
  "vii_a_import_user_2021": "1.82",
  "vii_a_import_user_2022": "2.25",
  "vii_a_import_user_2023": "2.90625",
  "vii_a_import_user_2030": "7.5",
  "vii_a_import_user_2035": "15",
  "vii_a_import_user_2040": "19.144223",
  "vii_a_import_user_2045": "24.433419",
  "vii_a_import_user_2047": "26.937845",
  "vii_a_import_user_2050": "31.183923",
  "vii_a_import_user_2055": "39.799466",
  "vii_a_import_user_2060": "50.795324",
  "vii_a_import_user_2065": "64.829136",
  "vii_a_import_user_2070": "82.740231",
  "vii_a_export_t1_2021": "1.889",
  "vii_a_export_t1_2022": "2.363",
  "vii_a_export_t1_2023": "2.771744",
  "vii_a_export_t1_2030": "6.46",
  "vii_a_export_t1_2035": "10.355",
  "vii_a_export_t1_2040": "13.215896",
  "vii_a_export_t1_2045": "16.867204",
  "vii_a_export_t1_2047": "18.596092",
  "vii_a_export_t1_2050": "21.527301",
  "vii_a_export_t1_2055": "27.474898",
  "vii_a_export_t1_2060": "35.065705",
  "vii_a_export_t1_2065": "44.753713",
  "vii_a_export_t1_2070": "57.118339",
  "vii_a_export_t2_2021": "1.889",
  "vii_a_export_t2_2022": "2.363",
  "vii_a_export_t2_2023": "2.917625",
  "vii_a_export_t2_2030": "6.8",
  "vii_a_export_t2_2035": "10.9",
  "vii_a_export_t2_2040": "13.911469",
  "vii_a_export_t2_2045": "17.754951",
  "vii_a_export_t2_2047": "19.574834",
  "vii_a_export_t2_2050": "22.660317",
  "vii_a_export_t2_2055": "28.920945",
  "vii_a_export_t2_2060": "36.911269",
  "vii_a_export_t2_2065": "47.109172",
  "vii_a_export_t2_2070": "60.124568",
  "vii_a_export_t3_2021": "1.889",
  "vii_a_export_t3_2022": "2.363",
  "vii_a_export_t3_2023": "3.063506",
  "vii_a_export_t3_2030": "7.14",
  "vii_a_export_t3_2035": "11.445",
  "vii_a_export_t3_2040": "14.607042",
  "vii_a_export_t3_2045": "18.642699",
  "vii_a_export_t3_2047": "20.553576",
  "vii_a_export_t3_2050": "23.793333",
  "vii_a_export_t3_2055": "30.366992",
  "vii_a_export_t3_2060": "38.756832",
  "vii_a_export_t3_2065": "49.46463",
  "vii_a_export_t3_2070": "63.130796",
  "vii_a_export_t4_2021": "1.889",
  "vii_a_export_t4_2022": "2.363",
  "vii_a_export_t4_2023": "3.209388",
  "vii_a_export_t4_2030": "7.48",
  "vii_a_export_t4_2035": "11.99",
  "vii_a_export_t4_2040": "15.302616",
  "vii_a_export_t4_2045": "19.530447",
  "vii_a_export_t4_2047": "21.532317",
  "vii_a_export_t4_2050": "24.926349",
  "vii_a_export_t4_2055": "31.813039",
  "vii_a_export_t4_2060": "40.602396",
  "vii_a_export_t4_2065": "51.820089",
  "vii_a_export_t4_2070": "66.137024",
  "vii_a_export_user_2021": "1.889",
  "vii_a_export_user_2022": "2.363",
  "vii_a_export_user_2023": "2.917625",
  "vii_a_export_user_2030": "6.8",
  "vii_a_export_user_2035": "10.9",
  "vii_a_export_user_2040": "13.911469",
  "vii_a_export_user_2045": "17.754951",
  "vii_a_export_user_2047": "19.574834",
  "vii_a_export_user_2050": "22.660317",
  "vii_a_export_user_2055": "28.920945",
  "vii_a_export_user_2060": "36.911269",
  "vii_a_export_user_2065": "47.109172",
  "vii_a_export_user_2070": "60.124568",
  "vii_a_plf_import_2021": "0.3957",
  "vii_a_plf_import_2022": "0.3957",
  "vii_a_plf_import_2023": "0.3957",
  "vii_a_plf_import_2030": "0.3957",
  "vii_a_plf_import_2035": "0.3957",
  "vii_a_plf_import_2040": "0.3957",
  "vii_a_plf_import_2045": "0.3957",
  "vii_a_plf_import_2047": "0.3957",
  "vii_a_plf_import_2050": "0.3957",
  "vii_a_plf_import_2055": "0.3957",
  "vii_a_plf_import_2060": "0.3957",
  "vii_a_plf_import_2065": "0.3957",
  "vii_a_plf_import_2070": "0.3957",
  "vii_a_plf_export_2021": "0.565",
  "vii_a_plf_export_2022": "0.446",
  "vii_a_plf_export_2023": "0.45",
  "vii_a_plf_export_2030": "0.45",
  "vii_a_plf_export_2035": "0.45",
  "vii_a_plf_export_2040": "0.45",
  "vii_a_plf_export_2045": "0.45",
  "vii_a_plf_export_2047": "0.45",
  "vii_a_plf_export_2050": "0.45",
  "vii_a_plf_export_2055": "0.45",
  "vii_a_plf_export_2060": "0.45",
  "vii_a_plf_export_2065": "0.45",
  "vii_a_plf_export_2070": "0.45",
  "vii_a_import_cost_high_2021": "317",
  "vii_a_import_cost_high_2022": "317",
  "vii_a_import_cost_high_2023": "0",
  "vii_a_import_cost_high_2030": "317",
  "vii_a_import_cost_high_2035": "317",
  "vii_a_import_cost_high_2040": "317",
  "vii_a_import_cost_high_2045": "317",
  "vii_a_import_cost_high_2047": "317",
  "vii_a_import_cost_high_2050": "0",
  "vii_a_import_cost_high_2055": "0",
  "vii_a_import_cost_high_2060": "0",
  "vii_a_import_cost_high_2065": "0",
  "vii_a_import_cost_high_2070": "0",
  "vii_a_import_cost_point_2021": "317",
  "vii_a_import_cost_point_2022": "317",
  "vii_a_import_cost_point_2023": "0",
  "vii_a_import_cost_point_2030": "317",
  "vii_a_import_cost_point_2035": "317",
  "vii_a_import_cost_point_2040": "317",
  "vii_a_import_cost_point_2045": "317",
  "vii_a_import_cost_point_2047": "317",
  "vii_a_import_cost_point_2050": "0",
  "vii_a_import_cost_point_2055": "0",
  "vii_a_import_cost_point_2060": "0",
  "vii_a_import_cost_point_2065": "0",
  "vii_a_import_cost_point_2070": "0",
  "vii_a_import_cost_low_2021": "317",
  "vii_a_import_cost_low_2022": "317",
  "vii_a_import_cost_low_2023": "0",
  "vii_a_import_cost_low_2030": "317",
  "vii_a_import_cost_low_2035": "317",
  "vii_a_import_cost_low_2040": "317",
  "vii_a_import_cost_low_2045": "317",
  "vii_a_import_cost_low_2047": "317",
  "vii_a_import_cost_low_2050": "0",
  "vii_a_import_cost_low_2055": "0",
  "vii_a_import_cost_low_2060": "0",
  "vii_a_import_cost_low_2065": "0",
  "vii_a_import_cost_low_2070": "0",
  "vii_a_export_cost_high_2021": "360",
  "vii_a_export_cost_high_2022": "287",
  "vii_a_export_cost_high_2023": "0",
  "vii_a_export_cost_high_2030": "287",
  "vii_a_export_cost_high_2035": "287",
  "vii_a_export_cost_high_2040": "287",
  "vii_a_export_cost_high_2045": "287",
  "vii_a_export_cost_high_2047": "287",
  "vii_a_export_cost_high_2050": "0",
  "vii_a_export_cost_high_2055": "0",
  "vii_a_export_cost_high_2060": "0",
  "vii_a_export_cost_high_2065": "0",
  "vii_a_export_cost_high_2070": "0",
  "vii_a_export_cost_point_2021": "360",
  "vii_a_export_cost_point_2022": "287",
  "vii_a_export_cost_point_2023": "0",
  "vii_a_export_cost_point_2030": "287",
  "vii_a_export_cost_point_2035": "287",
  "vii_a_export_cost_point_2040": "287",
  "vii_a_export_cost_point_2045": "287",
  "vii_a_export_cost_point_2047": "287",
  "vii_a_export_cost_point_2050": "0",
  "vii_a_export_cost_point_2055": "0",
  "vii_a_export_cost_point_2060": "0",
  "vii_a_export_cost_point_2065": "0",
  "vii_a_export_cost_point_2070": "0",
  "vii_a_export_cost_low_2021": "360",
  "vii_a_export_cost_low_2022": "287",
  "vii_a_export_cost_low_2023": "0",
  "vii_a_export_cost_low_2030": "287",
  "vii_a_export_cost_low_2035": "287",
  "vii_a_export_cost_low_2040": "287",
  "vii_a_export_cost_low_2045": "287",
  "vii_a_export_cost_low_2047": "287",
  "vii_a_export_cost_low_2050": "0",
  "vii_a_export_cost_low_2055": "0",
  "vii_a_export_cost_low_2060": "0",
  "vii_a_export_cost_low_2065": "0",
  "vii_a_export_cost_low_2070": "0",
  "vii_b_td_losses_t1_2021": "0.2046",
  "vii_b_td_losses_t1_2022": "0.1927",
  "vii_b_td_losses_t1_2023": "0.19",
  "vii_b_td_losses_t1_2030": "0.185388",
  "vii_b_td_losses_t1_2035": "0.174714",
  "vii_b_td_losses_t1_2040": "0.164041",
  "vii_b_td_losses_t1_2045": "0.153367",
  "vii_b_td_losses_t1_2047": "0.149098",
  "vii_b_td_losses_t1_2050": "0.142694",
  "vii_b_td_losses_t1_2055": "0.13202",
  "vii_b_td_losses_t1_2060": "0.121347",
  "vii_b_td_losses_t1_2065": "0.110673",
  "vii_b_td_losses_t1_2070": "0.1",
  "vii_b_td_losses_t2_2021": "0.2046",
  "vii_b_td_losses_t2_2022": "0.1927",
  "vii_b_td_losses_t2_2023": "0.19",
  "vii_b_td_losses_t2_2030": "0.185388",
  "vii_b_td_losses_t2_2035": "0.174714",
  "vii_b_td_losses_t2_2040": "0.164041",
  "vii_b_td_losses_t2_2045": "0.153367",
  "vii_b_td_losses_t2_2047": "0.149098",
  "vii_b_td_losses_t2_2050": "0.142694",
  "vii_b_td_losses_t2_2055": "0.13202",
  "vii_b_td_losses_t2_2060": "0.121347",
  "vii_b_td_losses_t2_2065": "0.110673",
  "vii_b_td_losses_t2_2070": "0.1",
  "vii_b_td_losses_t3_2021": "0.2046",
  "vii_b_td_losses_t3_2022": "0.1927",
  "vii_b_td_losses_t3_2023": "0.19",
  "vii_b_td_losses_t3_2030": "0.157917",
  "vii_b_td_losses_t3_2035": "0.135",
  "vii_b_td_losses_t3_2040": "0.112083",
  "vii_b_td_losses_t3_2045": "0.089167",
  "vii_b_td_losses_t3_2047": "0.08",
  "vii_b_td_losses_t3_2050": "0.08",
  "vii_b_td_losses_t3_2055": "0.08",
  "vii_b_td_losses_t3_2060": "0.08",
  "vii_b_td_losses_t3_2065": "0.08",
  "vii_b_td_losses_t3_2070": "0.08",
  "vii_b_td_losses_t4_2021": "0.2046",
  "vii_b_td_losses_t4_2022": "0.1927",
  "vii_b_td_losses_t4_2023": "0.19",
  "vii_b_td_losses_t4_2030": "0.171612",
  "vii_b_td_losses_t4_2035": "0.153286",
  "vii_b_td_losses_t4_2040": "0.134959",
  "vii_b_td_losses_t4_2045": "0.116633",
  "vii_b_td_losses_t4_2047": "0.109302",
  "vii_b_td_losses_t4_2050": "0.098306",
  "vii_b_td_losses_t4_2055": "0.07998",
  "vii_b_td_losses_t4_2060": "0.061653",
  "vii_b_td_losses_t4_2065": "0.043327",
  "vii_b_td_losses_t4_2070": "0.025",
  "vii_b_td_losses_user_2021": "0.2046",
  "vii_b_td_losses_user_2022": "0.1927",
  "vii_b_td_losses_user_2023": "0.19",
  "vii_b_td_losses_user_2030": "0.185388",
  "vii_b_td_losses_user_2035": "0.174714",
  "vii_b_td_losses_user_2040": "0.164041",
  "vii_b_td_losses_user_2045": "0.153367",
  "vii_b_td_losses_user_2047": "0.149098",
  "vii_b_td_losses_user_2050": "0.142694",
  "vii_b_td_losses_user_2055": "0.13202",
  "vii_b_td_losses_user_2060": "0.121347",
  "vii_b_td_losses_user_2065": "0.110673",
  "vii_b_td_losses_user_2070": "0.1",
  "vii_b_life_trans": "25",
  "vii_b_life_dist": "25",
  "vii_b_capex_trans_high_2021": "299.08584",
  "vii_b_capex_trans_high_2022": "299.08584",
  "vii_b_capex_trans_high_2023": "299.08584",
  "vii_b_capex_trans_high_2030": "299.08584",
  "vii_b_capex_trans_high_2035": "299.08584",
  "vii_b_capex_trans_high_2040": "299.08584",
  "vii_b_capex_trans_high_2045": "299.08584",
  "vii_b_capex_trans_high_2047": "299.08584",
  "vii_b_capex_trans_high_2050": "299.08584",
  "vii_b_capex_trans_high_2055": "299.08584",
  "vii_b_capex_trans_high_2060": "299.08584",
  "vii_b_capex_trans_high_2065": "299.08584",
  "vii_b_capex_trans_high_2070": "299.08584",
  "vii_b_capex_trans_point_2021": "299.08584",
  "vii_b_capex_trans_point_2022": "297.195732",
  "vii_b_capex_trans_point_2023": "295.305623",
  "vii_b_capex_trans_point_2030": "282.074865",
  "vii_b_capex_trans_point_2035": "272.624323",
  "vii_b_capex_trans_point_2040": "263.173781",
  "vii_b_capex_trans_point_2045": "253.723239",
  "vii_b_capex_trans_point_2047": "249.943022",
  "vii_b_capex_trans_point_2050": "244.272697",
  "vii_b_capex_trans_point_2055": "234.822156",
  "vii_b_capex_trans_point_2060": "225.371614",
  "vii_b_capex_trans_point_2065": "215.921072",
  "vii_b_capex_trans_point_2070": "206.47053",
  "vii_b_capex_trans_low_2021": "299.08584",
  "vii_b_capex_trans_low_2022": "295.305623",
  "vii_b_capex_trans_low_2023": "291.525407",
  "vii_b_capex_trans_low_2030": "265.063889",
  "vii_b_capex_trans_low_2035": "246.162806",
  "vii_b_capex_trans_low_2040": "227.261722",
  "vii_b_capex_trans_low_2045": "208.360638",
  "vii_b_capex_trans_low_2047": "200.800205",
  "vii_b_capex_trans_low_2050": "189.459555",
  "vii_b_capex_trans_low_2055": "170.558471",
  "vii_b_capex_trans_low_2060": "151.657387",
  "vii_b_capex_trans_low_2065": "132.756304",
  "vii_b_capex_trans_low_2070": "113.85522",
  "vii_b_opex_trans_high_2021": "15.74136",
  "vii_b_opex_trans_high_2022": "15.74136",
  "vii_b_opex_trans_high_2023": "15.74136",
  "vii_b_opex_trans_high_2030": "15.74136",
  "vii_b_opex_trans_high_2035": "15.74136",
  "vii_b_opex_trans_high_2040": "15.74136",
  "vii_b_opex_trans_high_2045": "15.74136",
  "vii_b_opex_trans_high_2047": "15.74136",
  "vii_b_opex_trans_high_2050": "15.74136",
  "vii_b_opex_trans_high_2055": "15.74136",
  "vii_b_opex_trans_high_2060": "15.74136",
  "vii_b_opex_trans_high_2065": "15.74136",
  "vii_b_opex_trans_high_2070": "15.74136",
  "vii_b_opex_trans_point_2021": "15.74136",
  "vii_b_opex_trans_point_2022": "15.641881",
  "vii_b_opex_trans_point_2023": "15.542401",
  "vii_b_opex_trans_point_2030": "14.846046",
  "vii_b_opex_trans_point_2035": "14.348649",
  "vii_b_opex_trans_point_2040": "13.851252",
  "vii_b_opex_trans_point_2045": "13.353855",
  "vii_b_opex_trans_point_2047": "13.154896",
  "vii_b_opex_trans_point_2050": "12.856458",
  "vii_b_opex_trans_point_2055": "12.359061",
  "vii_b_opex_trans_point_2060": "11.861664",
  "vii_b_opex_trans_point_2065": "11.364267",
  "vii_b_opex_trans_point_2070": "10.86687",
  "vii_b_opex_trans_low_2021": "15.74136",
  "vii_b_opex_trans_low_2022": "15.542401",
  "vii_b_opex_trans_low_2023": "15.343442",
  "vii_b_opex_trans_low_2030": "13.950731",
  "vii_b_opex_trans_low_2035": "12.955937",
  "vii_b_opex_trans_low_2040": "11.961143",
  "vii_b_opex_trans_low_2045": "10.966349",
  "vii_b_opex_trans_low_2047": "10.568432",
  "vii_b_opex_trans_low_2050": "9.971556",
  "vii_b_opex_trans_low_2055": "8.976762",
  "vii_b_opex_trans_low_2060": "7.981968",
  "vii_b_opex_trans_low_2065": "6.987174",
  "vii_b_opex_trans_low_2070": "5.99238",
  "vii_b_capex_dist_high_2021": "35.81616",
  "vii_b_capex_dist_high_2022": "35.81616",
  "vii_b_capex_dist_high_2023": "35.81616",
  "vii_b_capex_dist_high_2030": "35.81616",
  "vii_b_capex_dist_high_2035": "35.81616",
  "vii_b_capex_dist_high_2040": "35.81616",
  "vii_b_capex_dist_high_2045": "35.81616",
  "vii_b_capex_dist_high_2047": "35.81616",
  "vii_b_capex_dist_high_2050": "35.81616",
  "vii_b_capex_dist_high_2055": "35.81616",
  "vii_b_capex_dist_high_2060": "35.81616",
  "vii_b_capex_dist_high_2065": "35.81616",
  "vii_b_capex_dist_high_2070": "35.81616",
  "vii_b_capex_dist_point_2021": "35.81616",
  "vii_b_capex_dist_point_2022": "35.81616",
  "vii_b_capex_dist_point_2023": "35.81616",
  "vii_b_capex_dist_point_2030": "35.81616",
  "vii_b_capex_dist_point_2035": "35.81616",
  "vii_b_capex_dist_point_2040": "35.81616",
  "vii_b_capex_dist_point_2045": "35.81616",
  "vii_b_capex_dist_point_2047": "35.81616",
  "vii_b_capex_dist_point_2050": "35.81616",
  "vii_b_capex_dist_point_2055": "35.81616",
  "vii_b_capex_dist_point_2060": "35.81616",
  "vii_b_capex_dist_point_2065": "35.81616",
  "vii_b_capex_dist_point_2070": "35.81616",
  "vii_b_capex_dist_low_2021": "35.81616",
  "vii_b_capex_dist_low_2022": "35.81616",
  "vii_b_capex_dist_low_2023": "35.81616",
  "vii_b_capex_dist_low_2030": "35.81616",
  "vii_b_capex_dist_low_2035": "35.81616",
  "vii_b_capex_dist_low_2040": "35.81616",
  "vii_b_capex_dist_low_2045": "35.81616",
  "vii_b_capex_dist_low_2047": "35.81616",
  "vii_b_capex_dist_low_2050": "35.81616",
  "vii_b_capex_dist_low_2055": "35.81616",
  "vii_b_capex_dist_low_2060": "35.81616",
  "vii_b_capex_dist_low_2065": "35.81616",
  "vii_b_capex_dist_low_2070": "35.81616",
  "vii_b_opex_dist_high_2021": "1.790808",
  "vii_b_opex_dist_high_2022": "1.790808",
  "vii_b_opex_dist_high_2023": "1.790808",
  "vii_b_opex_dist_high_2030": "1.790808",
  "vii_b_opex_dist_high_2035": "1.790808",
  "vii_b_opex_dist_high_2040": "1.790808",
  "vii_b_opex_dist_high_2045": "1.790808",
  "vii_b_opex_dist_high_2047": "1.790808",
  "vii_b_opex_dist_high_2050": "1.790808",
  "vii_b_opex_dist_high_2055": "1.790808",
  "vii_b_opex_dist_high_2060": "1.790808",
  "vii_b_opex_dist_high_2065": "1.790808",
  "vii_b_opex_dist_high_2070": "1.790808",
  "vii_b_opex_dist_point_2021": "1.790808",
  "vii_b_opex_dist_point_2022": "1.790808",
  "vii_b_opex_dist_point_2023": "1.790808",
  "vii_b_opex_dist_point_2030": "1.790808",
  "vii_b_opex_dist_point_2035": "1.790808",
  "vii_b_opex_dist_point_2040": "1.790808",
  "vii_b_opex_dist_point_2045": "1.790808",
  "vii_b_opex_dist_point_2047": "1.790808",
  "vii_b_opex_dist_point_2050": "1.790808",
  "vii_b_opex_dist_point_2055": "1.790808",
  "vii_b_opex_dist_point_2060": "1.790808",
  "vii_b_opex_dist_point_2065": "1.790808",
  "vii_b_opex_dist_point_2070": "1.790808",
  "vii_b_opex_dist_low_2021": "1.790808",
  "vii_b_opex_dist_low_2022": "1.790808",
  "vii_b_opex_dist_low_2023": "1.790808",
  "vii_b_opex_dist_low_2030": "1.790808",
  "vii_b_opex_dist_low_2035": "1.790808",
  "vii_b_opex_dist_low_2040": "1.790808",
  "vii_b_opex_dist_low_2045": "1.790808",
  "vii_b_opex_dist_low_2047": "1.790808",
  "vii_b_opex_dist_low_2050": "1.790808",
  "vii_b_opex_dist_low_2055": "1.790808",
  "vii_b_opex_dist_low_2060": "1.790808",
  "vii_b_opex_dist_low_2065": "1.790808",
  "vii_b_opex_dist_low_2070": "1.790808",
  "vii_b_smart_grid_cost": "1327100",
  "vii_b_grid_size_considered": "1250",
  "vii_b_hist_td_loss_1990": "0.2328",
  "vii_b_hist_peak_demand_1990": "40385",
  "vii_b_hist_td_loss_1992": "0.2283",
  "vii_b_hist_peak_demand_1992": "48055",
  "vii_b_hist_td_loss_1997": "0.2453",
  "vii_b_hist_peak_demand_1997": "63853",
  "vii_b_hist_td_loss_2002": "0.3398",
  "vii_b_hist_peak_demand_2002": "78441",
  "vii_b_hist_td_loss_2007": "0.2865",
  "vii_b_hist_peak_demand_2007": "100715",
  "vii_b_hist_td_loss_2010": "0.2539",
  "vii_b_hist_peak_demand_2010": "119166",
  "vii_b_hist_td_loss_2011": "0.2397",
  "vii_b_hist_peak_demand_2011": "122287",
  "vii_b_hist_td_loss_2012": "0.2365",
  "vii_b_hist_peak_demand_2012": "130006",
  "vii_b_hist_td_loss_2013": "0.2304",
  "vii_b_hist_peak_demand_2013": "135453",
  "vii_b_hist_td_loss_2014": "0.2284",
  "vii_b_hist_peak_demand_2014": "135918",
  "vii_b_hist_td_loss_2015": "0.2277",
  "vii_b_hist_peak_demand_2015": "148166",
  "vii_b_hist_td_loss_2016": "0.2181",
  "vii_b_hist_peak_demand_2016": "153366",
  "vii_b_hist_td_loss_2017": "0.2142",
  "vii_b_hist_peak_demand_2017": "159542",
  "vii_b_hist_td_loss_2018": "0.2104",
  "vii_b_hist_peak_demand_2018": "164066",
  "vii_b_hist_td_loss_2019": "0.2066",
  "vii_b_hist_peak_demand_2019": "177022",
  "vii_b_hist_td_loss_2020": "0.2033",
  "vii_b_hist_peak_demand_2020": "183804",
  "vii_c_pv_storage_multiplier": "1.694",
  "vii_c_pv_storage_offset": "0.302",
  "vii_c_battery_lifetime": "10",
  "vii_c_batt_cost_high_2021": "2.4",
  "vii_c_batt_cost_point_2021": "2.3",
  "vii_c_batt_cost_low_2021": "2.2",
  "vii_c_batt_cost_high_2022": "2.4",
  "vii_c_batt_cost_point_2022": "2.3",
  "vii_c_batt_cost_low_2022": "2.2",
  "vii_c_batt_cost_high_2023": "2.4",
  "vii_c_batt_cost_point_2023": "2.3",
  "vii_c_batt_cost_low_2023": "2.2",
  "vii_c_batt_cost_high_2030": "2.4",
  "vii_c_batt_cost_point_2030": "2.3",
  "vii_c_batt_cost_low_2030": "2.2",
  "vii_c_batt_cost_high_2035": "2.047059",
  "vii_c_batt_cost_point_2035": "1.873529",
  "vii_c_batt_cost_low_2035": "1.7",
  "vii_c_batt_cost_high_2040": "1.694118",
  "vii_c_batt_cost_point_2040": "1.447059",
  "vii_c_batt_cost_low_2040": "1.2",
  "vii_c_batt_cost_high_2045": "1.341176",
  "vii_c_batt_cost_point_2045": "1.020588",
  "vii_c_batt_cost_low_2045": "0.7",
  "vii_c_batt_cost_high_2047": "1.2",
  "vii_c_batt_cost_point_2047": "0.85",
  "vii_c_batt_cost_low_2047": "0.5",
  "vii_c_gen_gas_2021": "6.578529",
  "vii_c_gen_gas_2022": "2.610288",
  "vii_c_gen_gas_2023": "4.25492",
  "vii_c_gen_gas_2030": "9.187346",
  "vii_c_gen_gas_2035": "9.517189",
  "vii_c_gen_gas_2040": "9.847033",
  "vii_c_gen_gas_2045": "10.176876",
  "vii_c_gen_gas_2047": "10.308814",
  "vii_c_gen_gas_2050": "10.50672",
  "vii_c_gen_gas_2055": "10.836563",
  "vii_c_gen_gas_2060": "11.166406",
  "vii_c_gen_gas_2065": "11.49625",
  "vii_c_gen_gas_2070": "11.826093",
  "vii_c_gen_coal_2021": "317.393866",
  "vii_c_gen_coal_2022": "342.016191",
  "vii_c_gen_coal_2023": "349.538901",
  "vii_c_gen_coal_2030": "435.114096",
  "vii_c_gen_coal_2035": "522.296079",
  "vii_c_gen_coal_2040": "584.61532",
  "vii_c_gen_coal_2045": "621.193406",
  "vii_c_gen_coal_2047": "670.232239",
  "vii_c_gen_coal_2050": "628.882197",
  "vii_c_gen_coal_2055": "564.773422",
  "vii_c_gen_coal_2060": "459.989095",
  "vii_c_gen_coal_2065": "292.73188",
  "vii_c_gen_coal_2070": "130.64591",
  "vii_c_gen_ccs_2021": "0",
  "vii_c_gen_ccs_2022": "0",
  "vii_c_gen_ccs_2023": "0",
  "vii_c_gen_ccs_2030": "0",
  "vii_c_gen_ccs_2035": "0",
  "vii_c_gen_ccs_2040": "0",
  "vii_c_gen_ccs_2045": "0",
  "vii_c_gen_ccs_2047": "0",
  "vii_c_gen_ccs_2050": "2.847337",
  "vii_c_gen_ccs_2055": "3.796449",
  "vii_c_gen_ccs_2060": "4.745562",
  "vii_c_gen_ccs_2065": "5.694674",
  "vii_c_gen_ccs_2070": "6.643786",
  "vii_c_gen_nuclear_2021": "3.889816",
  "vii_c_gen_nuclear_2022": "4.242446",
  "vii_c_gen_nuclear_2023": "5.960403",
  "vii_c_gen_nuclear_2030": "7.551032",
  "vii_c_gen_nuclear_2035": "7.900138",
  "vii_c_gen_nuclear_2040": "9.661022",
  "vii_c_gen_nuclear_2045": "11.793234",
  "vii_c_gen_nuclear_2047": "12.766534",
  "vii_c_gen_nuclear_2050": "14.372299",
  "vii_c_gen_nuclear_2055": "17.488717",
  "vii_c_gen_nuclear_2060": "21.250872",
  "vii_c_gen_nuclear_2065": "25.788514",
  "vii_c_gen_nuclear_2070": "31.256886",
  "vii_c_gen_hydro_2021": "6.570845",
  "vii_c_gen_hydro_2022": "6.448886",
  "vii_c_gen_hydro_2023": "5.744999",
  "vii_c_gen_hydro_2030": "8.040041",
  "vii_c_gen_hydro_2035": "10.137678",
  "vii_c_gen_hydro_2040": "12.166542",
  "vii_c_gen_hydro_2045": "14.507917",
  "vii_c_gen_hydro_2047": "15.541439",
  "vii_c_gen_hydro_2050": "17.204879",
  "vii_c_gen_hydro_2055": "20.306083",
  "vii_c_gen_hydro_2060": "23.866462",
  "vii_c_gen_hydro_2065": "27.948002",
  "vii_c_gen_hydro_2070": "32.620622",
  "vii_c_gen_solar_pv_2021": "2.351566",
  "vii_c_gen_solar_pv_2022": "2.214686",
  "vii_c_gen_solar_pv_2023": "3.452119",
  "vii_c_gen_solar_pv_2030": "21.278214",
  "vii_c_gen_solar_pv_2035": "32.751429",
  "vii_c_gen_solar_pv_2040": "50.020516",
  "vii_c_gen_solar_pv_2045": "75.931495",
  "vii_c_gen_solar_pv_2047": "89.577791",
  "vii_c_gen_solar_pv_2050": "114.456209",
  "vii_c_gen_solar_pv_2055": "171.616498",
  "vii_c_gen_solar_pv_2060": "257.493457",
  "vii_c_gen_solar_pv_2065": "385.351346",
  "vii_c_gen_solar_pv_2070": "520.39649",
  "vii_c_gen_onshore_wind_2021": "6.390836",
  "vii_c_gen_onshore_wind_2022": "7.993076",
  "vii_c_gen_onshore_wind_2023": "8.510056",
  "vii_c_gen_onshore_wind_2030": "22.895361",
  "vii_c_gen_onshore_wind_2035": "36.585888",
  "vii_c_gen_onshore_wind_2040": "55.012524",
  "vii_c_gen_onshore_wind_2045": "77.271912",
  "vii_c_gen_onshore_wind_2047": "86.813731",
  "vii_c_gen_onshore_wind_2050": "114.799561",
  "vii_c_gen_onshore_wind_2055": "135.979184",
  "vii_c_gen_onshore_wind_2060": "154.74646",
  "vii_c_gen_onshore_wind_2065": "171.152884",
  "vii_c_gen_onshore_wind_2070": "193.704493",
  "vii_c_gen_small_hydro_2021": "0.806561",
  "vii_c_gen_small_hydro_2022": "0.941521",
  "vii_c_gen_small_hydro_2023": "1.072318",
  "vii_c_gen_small_hydro_2030": "2.024976",
  "vii_c_gen_small_hydro_2035": "2.849587",
  "vii_c_gen_small_hydro_2040": "3.737928",
  "vii_c_gen_small_hydro_2045": "4.694922",
  "vii_c_gen_small_hydro_2047": "5.08929",
  "vii_c_gen_small_hydro_2050": "5.707863",
  "vii_c_gen_small_hydro_2055": "6.818495",
  "vii_c_gen_small_hydro_2060": "8.01496",
  "vii_c_gen_small_hydro_2065": "9.303894",
  "vii_c_gen_small_hydro_2070": "10.692441",
  "vii_c_gen_dist_solar_2021": "1.072716",
  "vii_c_gen_dist_solar_2022": "1.54998",
  "vii_c_gen_dist_solar_2023": "1.723396",
  "vii_c_gen_dist_solar_2030": "3.566604",
  "vii_c_gen_dist_solar_2035": "5.995408",
  "vii_c_gen_dist_solar_2040": "10.077106",
  "vii_c_gen_dist_solar_2045": "16.935855",
  "vii_c_gen_dist_solar_2047": "20.844095",
  "vii_c_gen_dist_solar_2050": "28.288124",
  "vii_c_gen_dist_solar_2055": "47.058633",
  "vii_c_gen_dist_solar_2060": "78.284265",
  "vii_c_gen_dist_solar_2065": "130.229583",
  "vii_c_gen_dist_solar_2070": "166.000866",
  "vii_c_gen_biomass_2021": "4.84542",
  "vii_c_gen_biomass_2022": "4.840597",
  "vii_c_gen_biomass_2023": "4.85147",
  "vii_c_gen_biomass_2030": "6.869692",
  "vii_c_gen_biomass_2035": "7.724491",
  "vii_c_gen_biomass_2040": "8.685653",
  "vii_c_gen_biomass_2045": "9.766413",
  "vii_c_gen_biomass_2047": "10.235478",
  "vii_c_gen_biomass_2050": "10.981653",
  "vii_c_gen_biomass_2055": "12.348105",
  "vii_c_gen_biomass_2060": "13.884586",
  "vii_c_gen_biomass_2065": "15.612251",
  "vii_c_gen_biomass_2070": "11.742402",
  "vii_c_gen_waste_2021": "0.908158",
  "vii_c_gen_waste_2022": "0.004344",
  "vii_c_gen_waste_2023": "0.004348",
  "vii_c_gen_waste_2030": "0.004952",
  "vii_c_gen_waste_2035": "0.005364",
  "vii_c_gen_waste_2040": "0.005809",
  "vii_c_gen_waste_2045": "0.006292",
  "vii_c_gen_waste_2047": "0.006496",
  "vii_c_gen_waste_2050": "0.006815",
  "vii_c_gen_waste_2055": "0.007381",
  "vii_c_gen_waste_2060": "0.007994",
  "vii_c_gen_waste_2065": "0.008658",
  "vii_c_gen_waste_2070": "0.009378"
};

export const GRID_STORAGE_CELL_METADATA = {
  "vii_a_import_t1_2021": {
    "excelCell": "VII.a!H16",
    "excelRow": 16,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 1 (2021)",
    "isFormula": false
  },
  "vii_a_import_t1_2022": {
    "excelCell": "VII.a!I16",
    "excelRow": 16,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 1 (2022)",
    "isFormula": false
  },
  "vii_a_import_t1_2023": {
    "excelCell": "VII.a!J16",
    "excelRow": 16,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 1 (2023)",
    "isFormula": false
  },
  "vii_a_import_t1_2030": {
    "excelCell": "VII.a!K16",
    "excelRow": 16,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 1 (2030)",
    "isFormula": false
  },
  "vii_a_import_t1_2035": {
    "excelCell": "VII.a!L16",
    "excelRow": 16,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 1 (2035)",
    "isFormula": false
  },
  "vii_a_import_t1_2040": {
    "excelCell": "VII.a!M16",
    "excelRow": 16,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 1 (2040)",
    "isFormula": false
  },
  "vii_a_import_t1_2045": {
    "excelCell": "VII.a!N16",
    "excelRow": 16,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 1 (2045)",
    "isFormula": false
  },
  "vii_a_import_t1_2047": {
    "excelCell": "VII.a!O16",
    "excelRow": 16,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 1 (2047)",
    "isFormula": false
  },
  "vii_a_import_t1_2050": {
    "excelCell": "VII.a!P16",
    "excelRow": 16,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 1 (2050)",
    "isFormula": false
  },
  "vii_a_import_t1_2055": {
    "excelCell": "VII.a!Q16",
    "excelRow": 16,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 1 (2055)",
    "isFormula": false
  },
  "vii_a_import_t1_2060": {
    "excelCell": "VII.a!R16",
    "excelRow": 16,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 1 (2060)",
    "isFormula": false
  },
  "vii_a_import_t1_2065": {
    "excelCell": "VII.a!S16",
    "excelRow": 16,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 1 (2065)",
    "isFormula": false
  },
  "vii_a_import_t1_2070": {
    "excelCell": "VII.a!T16",
    "excelRow": 16,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 1 (2070)",
    "isFormula": false
  },
  "vii_a_import_t2_2021": {
    "excelCell": "VII.a!H17",
    "excelRow": 17,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 2 (2021)",
    "isFormula": false
  },
  "vii_a_import_t2_2022": {
    "excelCell": "VII.a!I17",
    "excelRow": 17,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 2 (2022)",
    "isFormula": false
  },
  "vii_a_import_t2_2023": {
    "excelCell": "VII.a!J17",
    "excelRow": 17,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 2 (2023)",
    "isFormula": false
  },
  "vii_a_import_t2_2030": {
    "excelCell": "VII.a!K17",
    "excelRow": 17,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 2 (2030)",
    "isFormula": false
  },
  "vii_a_import_t2_2035": {
    "excelCell": "VII.a!L17",
    "excelRow": 17,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 2 (2035)",
    "isFormula": false
  },
  "vii_a_import_t2_2040": {
    "excelCell": "VII.a!M17",
    "excelRow": 17,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 2 (2040)",
    "isFormula": false
  },
  "vii_a_import_t2_2045": {
    "excelCell": "VII.a!N17",
    "excelRow": 17,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 2 (2045)",
    "isFormula": false
  },
  "vii_a_import_t2_2047": {
    "excelCell": "VII.a!O17",
    "excelRow": 17,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 2 (2047)",
    "isFormula": false
  },
  "vii_a_import_t2_2050": {
    "excelCell": "VII.a!P17",
    "excelRow": 17,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 2 (2050)",
    "isFormula": false
  },
  "vii_a_import_t2_2055": {
    "excelCell": "VII.a!Q17",
    "excelRow": 17,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 2 (2055)",
    "isFormula": false
  },
  "vii_a_import_t2_2060": {
    "excelCell": "VII.a!R17",
    "excelRow": 17,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 2 (2060)",
    "isFormula": false
  },
  "vii_a_import_t2_2065": {
    "excelCell": "VII.a!S17",
    "excelRow": 17,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 2 (2065)",
    "isFormula": false
  },
  "vii_a_import_t2_2070": {
    "excelCell": "VII.a!T17",
    "excelRow": 17,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 2 (2070)",
    "isFormula": false
  },
  "vii_a_import_t3_2021": {
    "excelCell": "VII.a!H18",
    "excelRow": 18,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 3 (2021)",
    "isFormula": false
  },
  "vii_a_import_t3_2022": {
    "excelCell": "VII.a!I18",
    "excelRow": 18,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 3 (2022)",
    "isFormula": false
  },
  "vii_a_import_t3_2023": {
    "excelCell": "VII.a!J18",
    "excelRow": 18,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 3 (2023)",
    "isFormula": false
  },
  "vii_a_import_t3_2030": {
    "excelCell": "VII.a!K18",
    "excelRow": 18,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 3 (2030)",
    "isFormula": false
  },
  "vii_a_import_t3_2035": {
    "excelCell": "VII.a!L18",
    "excelRow": 18,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 3 (2035)",
    "isFormula": false
  },
  "vii_a_import_t3_2040": {
    "excelCell": "VII.a!M18",
    "excelRow": 18,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 3 (2040)",
    "isFormula": false
  },
  "vii_a_import_t3_2045": {
    "excelCell": "VII.a!N18",
    "excelRow": 18,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 3 (2045)",
    "isFormula": false
  },
  "vii_a_import_t3_2047": {
    "excelCell": "VII.a!O18",
    "excelRow": 18,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 3 (2047)",
    "isFormula": false
  },
  "vii_a_import_t3_2050": {
    "excelCell": "VII.a!P18",
    "excelRow": 18,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 3 (2050)",
    "isFormula": false
  },
  "vii_a_import_t3_2055": {
    "excelCell": "VII.a!Q18",
    "excelRow": 18,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 3 (2055)",
    "isFormula": false
  },
  "vii_a_import_t3_2060": {
    "excelCell": "VII.a!R18",
    "excelRow": 18,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 3 (2060)",
    "isFormula": false
  },
  "vii_a_import_t3_2065": {
    "excelCell": "VII.a!S18",
    "excelRow": 18,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 3 (2065)",
    "isFormula": false
  },
  "vii_a_import_t3_2070": {
    "excelCell": "VII.a!T18",
    "excelRow": 18,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 3 (2070)",
    "isFormula": false
  },
  "vii_a_import_t4_2021": {
    "excelCell": "VII.a!H19",
    "excelRow": 19,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 4 (2021)",
    "isFormula": false
  },
  "vii_a_import_t4_2022": {
    "excelCell": "VII.a!I19",
    "excelRow": 19,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 4 (2022)",
    "isFormula": false
  },
  "vii_a_import_t4_2023": {
    "excelCell": "VII.a!J19",
    "excelRow": 19,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 4 (2023)",
    "isFormula": false
  },
  "vii_a_import_t4_2030": {
    "excelCell": "VII.a!K19",
    "excelRow": 19,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 4 (2030)",
    "isFormula": false
  },
  "vii_a_import_t4_2035": {
    "excelCell": "VII.a!L19",
    "excelRow": 19,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 4 (2035)",
    "isFormula": false
  },
  "vii_a_import_t4_2040": {
    "excelCell": "VII.a!M19",
    "excelRow": 19,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 4 (2040)",
    "isFormula": false
  },
  "vii_a_import_t4_2045": {
    "excelCell": "VII.a!N19",
    "excelRow": 19,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 4 (2045)",
    "isFormula": false
  },
  "vii_a_import_t4_2047": {
    "excelCell": "VII.a!O19",
    "excelRow": 19,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 4 (2047)",
    "isFormula": false
  },
  "vii_a_import_t4_2050": {
    "excelCell": "VII.a!P19",
    "excelRow": 19,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 4 (2050)",
    "isFormula": false
  },
  "vii_a_import_t4_2055": {
    "excelCell": "VII.a!Q19",
    "excelRow": 19,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 4 (2055)",
    "isFormula": false
  },
  "vii_a_import_t4_2060": {
    "excelCell": "VII.a!R19",
    "excelRow": 19,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 4 (2060)",
    "isFormula": false
  },
  "vii_a_import_t4_2065": {
    "excelCell": "VII.a!S19",
    "excelRow": 19,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 4 (2065)",
    "isFormula": false
  },
  "vii_a_import_t4_2070": {
    "excelCell": "VII.a!T19",
    "excelRow": 19,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports Trajectory 4 (2070)",
    "isFormula": false
  },
  "vii_a_import_user_2021": {
    "excelCell": "VII.a!H17",
    "excelRow": 17,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports User Input (2021)",
    "isFormula": false
  },
  "vii_a_import_user_2022": {
    "excelCell": "VII.a!I17",
    "excelRow": 17,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports User Input (2022)",
    "isFormula": false
  },
  "vii_a_import_user_2023": {
    "excelCell": "VII.a!J17",
    "excelRow": 17,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports User Input (2023)",
    "isFormula": false
  },
  "vii_a_import_user_2030": {
    "excelCell": "VII.a!K17",
    "excelRow": 17,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports User Input (2030)",
    "isFormula": false
  },
  "vii_a_import_user_2035": {
    "excelCell": "VII.a!L17",
    "excelRow": 17,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports User Input (2035)",
    "isFormula": false
  },
  "vii_a_import_user_2040": {
    "excelCell": "VII.a!M17",
    "excelRow": 17,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports User Input (2040)",
    "isFormula": false
  },
  "vii_a_import_user_2045": {
    "excelCell": "VII.a!N17",
    "excelRow": 17,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports User Input (2045)",
    "isFormula": false
  },
  "vii_a_import_user_2047": {
    "excelCell": "VII.a!O17",
    "excelRow": 17,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports User Input (2047)",
    "isFormula": false
  },
  "vii_a_import_user_2050": {
    "excelCell": "VII.a!P17",
    "excelRow": 17,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports User Input (2050)",
    "isFormula": false
  },
  "vii_a_import_user_2055": {
    "excelCell": "VII.a!Q17",
    "excelRow": 17,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports User Input (2055)",
    "isFormula": false
  },
  "vii_a_import_user_2060": {
    "excelCell": "VII.a!R17",
    "excelRow": 17,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports User Input (2060)",
    "isFormula": false
  },
  "vii_a_import_user_2065": {
    "excelCell": "VII.a!S17",
    "excelRow": 17,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports User Input (2065)",
    "isFormula": false
  },
  "vii_a_import_user_2070": {
    "excelCell": "VII.a!T17",
    "excelRow": 17,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Imports User Input (2070)",
    "isFormula": false
  },
  "vii_a_export_t1_2021": {
    "excelCell": "VII.a!H25",
    "excelRow": 25,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 1 (2021)",
    "isFormula": false
  },
  "vii_a_export_t1_2022": {
    "excelCell": "VII.a!I25",
    "excelRow": 25,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 1 (2022)",
    "isFormula": false
  },
  "vii_a_export_t1_2023": {
    "excelCell": "VII.a!J25",
    "excelRow": 25,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 1 (2023)",
    "isFormula": false
  },
  "vii_a_export_t1_2030": {
    "excelCell": "VII.a!K25",
    "excelRow": 25,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 1 (2030)",
    "isFormula": false
  },
  "vii_a_export_t1_2035": {
    "excelCell": "VII.a!L25",
    "excelRow": 25,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 1 (2035)",
    "isFormula": false
  },
  "vii_a_export_t1_2040": {
    "excelCell": "VII.a!M25",
    "excelRow": 25,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 1 (2040)",
    "isFormula": false
  },
  "vii_a_export_t1_2045": {
    "excelCell": "VII.a!N25",
    "excelRow": 25,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 1 (2045)",
    "isFormula": false
  },
  "vii_a_export_t1_2047": {
    "excelCell": "VII.a!O25",
    "excelRow": 25,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 1 (2047)",
    "isFormula": false
  },
  "vii_a_export_t1_2050": {
    "excelCell": "VII.a!P25",
    "excelRow": 25,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 1 (2050)",
    "isFormula": false
  },
  "vii_a_export_t1_2055": {
    "excelCell": "VII.a!Q25",
    "excelRow": 25,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 1 (2055)",
    "isFormula": false
  },
  "vii_a_export_t1_2060": {
    "excelCell": "VII.a!R25",
    "excelRow": 25,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 1 (2060)",
    "isFormula": false
  },
  "vii_a_export_t1_2065": {
    "excelCell": "VII.a!S25",
    "excelRow": 25,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 1 (2065)",
    "isFormula": false
  },
  "vii_a_export_t1_2070": {
    "excelCell": "VII.a!T25",
    "excelRow": 25,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 1 (2070)",
    "isFormula": false
  },
  "vii_a_export_t2_2021": {
    "excelCell": "VII.a!H26",
    "excelRow": 26,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 2 (2021)",
    "isFormula": false
  },
  "vii_a_export_t2_2022": {
    "excelCell": "VII.a!I26",
    "excelRow": 26,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 2 (2022)",
    "isFormula": false
  },
  "vii_a_export_t2_2023": {
    "excelCell": "VII.a!J26",
    "excelRow": 26,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 2 (2023)",
    "isFormula": false
  },
  "vii_a_export_t2_2030": {
    "excelCell": "VII.a!K26",
    "excelRow": 26,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 2 (2030)",
    "isFormula": false
  },
  "vii_a_export_t2_2035": {
    "excelCell": "VII.a!L26",
    "excelRow": 26,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 2 (2035)",
    "isFormula": false
  },
  "vii_a_export_t2_2040": {
    "excelCell": "VII.a!M26",
    "excelRow": 26,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 2 (2040)",
    "isFormula": false
  },
  "vii_a_export_t2_2045": {
    "excelCell": "VII.a!N26",
    "excelRow": 26,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 2 (2045)",
    "isFormula": false
  },
  "vii_a_export_t2_2047": {
    "excelCell": "VII.a!O26",
    "excelRow": 26,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 2 (2047)",
    "isFormula": false
  },
  "vii_a_export_t2_2050": {
    "excelCell": "VII.a!P26",
    "excelRow": 26,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 2 (2050)",
    "isFormula": false
  },
  "vii_a_export_t2_2055": {
    "excelCell": "VII.a!Q26",
    "excelRow": 26,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 2 (2055)",
    "isFormula": false
  },
  "vii_a_export_t2_2060": {
    "excelCell": "VII.a!R26",
    "excelRow": 26,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 2 (2060)",
    "isFormula": false
  },
  "vii_a_export_t2_2065": {
    "excelCell": "VII.a!S26",
    "excelRow": 26,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 2 (2065)",
    "isFormula": false
  },
  "vii_a_export_t2_2070": {
    "excelCell": "VII.a!T26",
    "excelRow": 26,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 2 (2070)",
    "isFormula": false
  },
  "vii_a_export_t3_2021": {
    "excelCell": "VII.a!H27",
    "excelRow": 27,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 3 (2021)",
    "isFormula": false
  },
  "vii_a_export_t3_2022": {
    "excelCell": "VII.a!I27",
    "excelRow": 27,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 3 (2022)",
    "isFormula": false
  },
  "vii_a_export_t3_2023": {
    "excelCell": "VII.a!J27",
    "excelRow": 27,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 3 (2023)",
    "isFormula": false
  },
  "vii_a_export_t3_2030": {
    "excelCell": "VII.a!K27",
    "excelRow": 27,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 3 (2030)",
    "isFormula": false
  },
  "vii_a_export_t3_2035": {
    "excelCell": "VII.a!L27",
    "excelRow": 27,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 3 (2035)",
    "isFormula": false
  },
  "vii_a_export_t3_2040": {
    "excelCell": "VII.a!M27",
    "excelRow": 27,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 3 (2040)",
    "isFormula": false
  },
  "vii_a_export_t3_2045": {
    "excelCell": "VII.a!N27",
    "excelRow": 27,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 3 (2045)",
    "isFormula": false
  },
  "vii_a_export_t3_2047": {
    "excelCell": "VII.a!O27",
    "excelRow": 27,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 3 (2047)",
    "isFormula": false
  },
  "vii_a_export_t3_2050": {
    "excelCell": "VII.a!P27",
    "excelRow": 27,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 3 (2050)",
    "isFormula": false
  },
  "vii_a_export_t3_2055": {
    "excelCell": "VII.a!Q27",
    "excelRow": 27,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 3 (2055)",
    "isFormula": false
  },
  "vii_a_export_t3_2060": {
    "excelCell": "VII.a!R27",
    "excelRow": 27,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 3 (2060)",
    "isFormula": false
  },
  "vii_a_export_t3_2065": {
    "excelCell": "VII.a!S27",
    "excelRow": 27,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 3 (2065)",
    "isFormula": false
  },
  "vii_a_export_t3_2070": {
    "excelCell": "VII.a!T27",
    "excelRow": 27,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 3 (2070)",
    "isFormula": false
  },
  "vii_a_export_t4_2021": {
    "excelCell": "VII.a!H28",
    "excelRow": 28,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 4 (2021)",
    "isFormula": false
  },
  "vii_a_export_t4_2022": {
    "excelCell": "VII.a!I28",
    "excelRow": 28,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 4 (2022)",
    "isFormula": false
  },
  "vii_a_export_t4_2023": {
    "excelCell": "VII.a!J28",
    "excelRow": 28,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 4 (2023)",
    "isFormula": false
  },
  "vii_a_export_t4_2030": {
    "excelCell": "VII.a!K28",
    "excelRow": 28,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 4 (2030)",
    "isFormula": false
  },
  "vii_a_export_t4_2035": {
    "excelCell": "VII.a!L28",
    "excelRow": 28,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 4 (2035)",
    "isFormula": false
  },
  "vii_a_export_t4_2040": {
    "excelCell": "VII.a!M28",
    "excelRow": 28,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 4 (2040)",
    "isFormula": false
  },
  "vii_a_export_t4_2045": {
    "excelCell": "VII.a!N28",
    "excelRow": 28,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 4 (2045)",
    "isFormula": false
  },
  "vii_a_export_t4_2047": {
    "excelCell": "VII.a!O28",
    "excelRow": 28,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 4 (2047)",
    "isFormula": false
  },
  "vii_a_export_t4_2050": {
    "excelCell": "VII.a!P28",
    "excelRow": 28,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 4 (2050)",
    "isFormula": false
  },
  "vii_a_export_t4_2055": {
    "excelCell": "VII.a!Q28",
    "excelRow": 28,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 4 (2055)",
    "isFormula": false
  },
  "vii_a_export_t4_2060": {
    "excelCell": "VII.a!R28",
    "excelRow": 28,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 4 (2060)",
    "isFormula": false
  },
  "vii_a_export_t4_2065": {
    "excelCell": "VII.a!S28",
    "excelRow": 28,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 4 (2065)",
    "isFormula": false
  },
  "vii_a_export_t4_2070": {
    "excelCell": "VII.a!T28",
    "excelRow": 28,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports Trajectory 4 (2070)",
    "isFormula": false
  },
  "vii_a_export_user_2021": {
    "excelCell": "VII.a!H26",
    "excelRow": 26,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports User Input (2021)",
    "isFormula": false
  },
  "vii_a_export_user_2022": {
    "excelCell": "VII.a!I26",
    "excelRow": 26,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports User Input (2022)",
    "isFormula": false
  },
  "vii_a_export_user_2023": {
    "excelCell": "VII.a!J26",
    "excelRow": 26,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports User Input (2023)",
    "isFormula": false
  },
  "vii_a_export_user_2030": {
    "excelCell": "VII.a!K26",
    "excelRow": 26,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports User Input (2030)",
    "isFormula": false
  },
  "vii_a_export_user_2035": {
    "excelCell": "VII.a!L26",
    "excelRow": 26,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports User Input (2035)",
    "isFormula": false
  },
  "vii_a_export_user_2040": {
    "excelCell": "VII.a!M26",
    "excelRow": 26,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports User Input (2040)",
    "isFormula": false
  },
  "vii_a_export_user_2045": {
    "excelCell": "VII.a!N26",
    "excelRow": 26,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports User Input (2045)",
    "isFormula": false
  },
  "vii_a_export_user_2047": {
    "excelCell": "VII.a!O26",
    "excelRow": 26,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports User Input (2047)",
    "isFormula": false
  },
  "vii_a_export_user_2050": {
    "excelCell": "VII.a!P26",
    "excelRow": 26,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports User Input (2050)",
    "isFormula": false
  },
  "vii_a_export_user_2055": {
    "excelCell": "VII.a!Q26",
    "excelRow": 26,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports User Input (2055)",
    "isFormula": false
  },
  "vii_a_export_user_2060": {
    "excelCell": "VII.a!R26",
    "excelRow": 26,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports User Input (2060)",
    "isFormula": false
  },
  "vii_a_export_user_2065": {
    "excelCell": "VII.a!S26",
    "excelRow": 26,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports User Input (2065)",
    "isFormula": false
  },
  "vii_a_export_user_2070": {
    "excelCell": "VII.a!T26",
    "excelRow": 26,
    "sheet": "VII.a",
    "unit": "GW",
    "description": "VII.a Electricity Exports User Input (2070)",
    "isFormula": false
  },
  "vii_a_plf_import_2021": {
    "excelCell": "VII.a!H39",
    "excelRow": 39,
    "sheet": "VII.a",
    "unit": "%",
    "description": "VII.a Import PLF (2021)",
    "isFormula": false
  },
  "vii_a_plf_import_2022": {
    "excelCell": "VII.a!I39",
    "excelRow": 39,
    "sheet": "VII.a",
    "unit": "%",
    "description": "VII.a Import PLF (2022)",
    "isFormula": false
  },
  "vii_a_plf_import_2023": {
    "excelCell": "VII.a!J39",
    "excelRow": 39,
    "sheet": "VII.a",
    "unit": "%",
    "description": "VII.a Import PLF (2023)",
    "isFormula": false
  },
  "vii_a_plf_import_2030": {
    "excelCell": "VII.a!K39",
    "excelRow": 39,
    "sheet": "VII.a",
    "unit": "%",
    "description": "VII.a Import PLF (2030)",
    "isFormula": false
  },
  "vii_a_plf_import_2035": {
    "excelCell": "VII.a!L39",
    "excelRow": 39,
    "sheet": "VII.a",
    "unit": "%",
    "description": "VII.a Import PLF (2035)",
    "isFormula": false
  },
  "vii_a_plf_import_2040": {
    "excelCell": "VII.a!M39",
    "excelRow": 39,
    "sheet": "VII.a",
    "unit": "%",
    "description": "VII.a Import PLF (2040)",
    "isFormula": false
  },
  "vii_a_plf_import_2045": {
    "excelCell": "VII.a!N39",
    "excelRow": 39,
    "sheet": "VII.a",
    "unit": "%",
    "description": "VII.a Import PLF (2045)",
    "isFormula": false
  },
  "vii_a_plf_import_2047": {
    "excelCell": "VII.a!O39",
    "excelRow": 39,
    "sheet": "VII.a",
    "unit": "%",
    "description": "VII.a Import PLF (2047)",
    "isFormula": false
  },
  "vii_a_plf_import_2050": {
    "excelCell": "VII.a!P39",
    "excelRow": 39,
    "sheet": "VII.a",
    "unit": "%",
    "description": "VII.a Import PLF (2050)",
    "isFormula": false
  },
  "vii_a_plf_import_2055": {
    "excelCell": "VII.a!Q39",
    "excelRow": 39,
    "sheet": "VII.a",
    "unit": "%",
    "description": "VII.a Import PLF (2055)",
    "isFormula": false
  },
  "vii_a_plf_import_2060": {
    "excelCell": "VII.a!R39",
    "excelRow": 39,
    "sheet": "VII.a",
    "unit": "%",
    "description": "VII.a Import PLF (2060)",
    "isFormula": false
  },
  "vii_a_plf_import_2065": {
    "excelCell": "VII.a!S39",
    "excelRow": 39,
    "sheet": "VII.a",
    "unit": "%",
    "description": "VII.a Import PLF (2065)",
    "isFormula": false
  },
  "vii_a_plf_import_2070": {
    "excelCell": "VII.a!T39",
    "excelRow": 39,
    "sheet": "VII.a",
    "unit": "%",
    "description": "VII.a Import PLF (2070)",
    "isFormula": false
  },
  "vii_a_plf_export_2021": {
    "excelCell": "VII.a!H40",
    "excelRow": 40,
    "sheet": "VII.a",
    "unit": "%",
    "description": "VII.a Export PLF (2021)",
    "isFormula": false
  },
  "vii_a_plf_export_2022": {
    "excelCell": "VII.a!I40",
    "excelRow": 40,
    "sheet": "VII.a",
    "unit": "%",
    "description": "VII.a Export PLF (2022)",
    "isFormula": false
  },
  "vii_a_plf_export_2023": {
    "excelCell": "VII.a!J40",
    "excelRow": 40,
    "sheet": "VII.a",
    "unit": "%",
    "description": "VII.a Export PLF (2023)",
    "isFormula": false
  },
  "vii_a_plf_export_2030": {
    "excelCell": "VII.a!K40",
    "excelRow": 40,
    "sheet": "VII.a",
    "unit": "%",
    "description": "VII.a Export PLF (2030)",
    "isFormula": false
  },
  "vii_a_plf_export_2035": {
    "excelCell": "VII.a!L40",
    "excelRow": 40,
    "sheet": "VII.a",
    "unit": "%",
    "description": "VII.a Export PLF (2035)",
    "isFormula": false
  },
  "vii_a_plf_export_2040": {
    "excelCell": "VII.a!M40",
    "excelRow": 40,
    "sheet": "VII.a",
    "unit": "%",
    "description": "VII.a Export PLF (2040)",
    "isFormula": false
  },
  "vii_a_plf_export_2045": {
    "excelCell": "VII.a!N40",
    "excelRow": 40,
    "sheet": "VII.a",
    "unit": "%",
    "description": "VII.a Export PLF (2045)",
    "isFormula": false
  },
  "vii_a_plf_export_2047": {
    "excelCell": "VII.a!O40",
    "excelRow": 40,
    "sheet": "VII.a",
    "unit": "%",
    "description": "VII.a Export PLF (2047)",
    "isFormula": false
  },
  "vii_a_plf_export_2050": {
    "excelCell": "VII.a!P40",
    "excelRow": 40,
    "sheet": "VII.a",
    "unit": "%",
    "description": "VII.a Export PLF (2050)",
    "isFormula": false
  },
  "vii_a_plf_export_2055": {
    "excelCell": "VII.a!Q40",
    "excelRow": 40,
    "sheet": "VII.a",
    "unit": "%",
    "description": "VII.a Export PLF (2055)",
    "isFormula": false
  },
  "vii_a_plf_export_2060": {
    "excelCell": "VII.a!R40",
    "excelRow": 40,
    "sheet": "VII.a",
    "unit": "%",
    "description": "VII.a Export PLF (2060)",
    "isFormula": false
  },
  "vii_a_plf_export_2065": {
    "excelCell": "VII.a!S40",
    "excelRow": 40,
    "sheet": "VII.a",
    "unit": "%",
    "description": "VII.a Export PLF (2065)",
    "isFormula": false
  },
  "vii_a_plf_export_2070": {
    "excelCell": "VII.a!T40",
    "excelRow": 40,
    "sheet": "VII.a",
    "unit": "%",
    "description": "VII.a Export PLF (2070)",
    "isFormula": false
  },
  "vii_a_import_cost_high_2021": {
    "excelCell": "VII.a!H47",
    "excelRow": 47,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Importing Electricity High (2021)",
    "isFormula": false
  },
  "vii_a_import_cost_high_2022": {
    "excelCell": "VII.a!I47",
    "excelRow": 47,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Importing Electricity High (2022)",
    "isFormula": false
  },
  "vii_a_import_cost_high_2023": {
    "excelCell": "VII.a!J47",
    "excelRow": 47,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Importing Electricity High (2023)",
    "isFormula": false
  },
  "vii_a_import_cost_high_2030": {
    "excelCell": "VII.a!K47",
    "excelRow": 47,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Importing Electricity High (2030)",
    "isFormula": false
  },
  "vii_a_import_cost_high_2035": {
    "excelCell": "VII.a!L47",
    "excelRow": 47,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Importing Electricity High (2035)",
    "isFormula": false
  },
  "vii_a_import_cost_high_2040": {
    "excelCell": "VII.a!M47",
    "excelRow": 47,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Importing Electricity High (2040)",
    "isFormula": false
  },
  "vii_a_import_cost_high_2045": {
    "excelCell": "VII.a!N47",
    "excelRow": 47,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Importing Electricity High (2045)",
    "isFormula": false
  },
  "vii_a_import_cost_high_2047": {
    "excelCell": "VII.a!O47",
    "excelRow": 47,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Importing Electricity High (2047)",
    "isFormula": false
  },
  "vii_a_import_cost_high_2050": {
    "excelCell": "VII.a!P47",
    "excelRow": 47,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Importing Electricity High (2050)",
    "isFormula": false
  },
  "vii_a_import_cost_high_2055": {
    "excelCell": "VII.a!Q47",
    "excelRow": 47,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Importing Electricity High (2055)",
    "isFormula": false
  },
  "vii_a_import_cost_high_2060": {
    "excelCell": "VII.a!R47",
    "excelRow": 47,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Importing Electricity High (2060)",
    "isFormula": false
  },
  "vii_a_import_cost_high_2065": {
    "excelCell": "VII.a!S47",
    "excelRow": 47,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Importing Electricity High (2065)",
    "isFormula": false
  },
  "vii_a_import_cost_high_2070": {
    "excelCell": "VII.a!T47",
    "excelRow": 47,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Importing Electricity High (2070)",
    "isFormula": false
  },
  "vii_a_import_cost_point_2021": {
    "excelCell": "VII.a!H48",
    "excelRow": 48,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Importing Electricity Point (2021)",
    "isFormula": false
  },
  "vii_a_import_cost_point_2022": {
    "excelCell": "VII.a!I48",
    "excelRow": 48,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Importing Electricity Point (2022)",
    "isFormula": false
  },
  "vii_a_import_cost_point_2023": {
    "excelCell": "VII.a!J48",
    "excelRow": 48,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Importing Electricity Point (2023)",
    "isFormula": false
  },
  "vii_a_import_cost_point_2030": {
    "excelCell": "VII.a!K48",
    "excelRow": 48,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Importing Electricity Point (2030)",
    "isFormula": false
  },
  "vii_a_import_cost_point_2035": {
    "excelCell": "VII.a!L48",
    "excelRow": 48,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Importing Electricity Point (2035)",
    "isFormula": false
  },
  "vii_a_import_cost_point_2040": {
    "excelCell": "VII.a!M48",
    "excelRow": 48,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Importing Electricity Point (2040)",
    "isFormula": false
  },
  "vii_a_import_cost_point_2045": {
    "excelCell": "VII.a!N48",
    "excelRow": 48,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Importing Electricity Point (2045)",
    "isFormula": false
  },
  "vii_a_import_cost_point_2047": {
    "excelCell": "VII.a!O48",
    "excelRow": 48,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Importing Electricity Point (2047)",
    "isFormula": false
  },
  "vii_a_import_cost_point_2050": {
    "excelCell": "VII.a!P48",
    "excelRow": 48,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Importing Electricity Point (2050)",
    "isFormula": false
  },
  "vii_a_import_cost_point_2055": {
    "excelCell": "VII.a!Q48",
    "excelRow": 48,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Importing Electricity Point (2055)",
    "isFormula": false
  },
  "vii_a_import_cost_point_2060": {
    "excelCell": "VII.a!R48",
    "excelRow": 48,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Importing Electricity Point (2060)",
    "isFormula": false
  },
  "vii_a_import_cost_point_2065": {
    "excelCell": "VII.a!S48",
    "excelRow": 48,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Importing Electricity Point (2065)",
    "isFormula": false
  },
  "vii_a_import_cost_point_2070": {
    "excelCell": "VII.a!T48",
    "excelRow": 48,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Importing Electricity Point (2070)",
    "isFormula": false
  },
  "vii_a_import_cost_low_2021": {
    "excelCell": "VII.a!H49",
    "excelRow": 49,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Importing Electricity Low (2021)",
    "isFormula": false
  },
  "vii_a_import_cost_low_2022": {
    "excelCell": "VII.a!I49",
    "excelRow": 49,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Importing Electricity Low (2022)",
    "isFormula": false
  },
  "vii_a_import_cost_low_2023": {
    "excelCell": "VII.a!J49",
    "excelRow": 49,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Importing Electricity Low (2023)",
    "isFormula": false
  },
  "vii_a_import_cost_low_2030": {
    "excelCell": "VII.a!K49",
    "excelRow": 49,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Importing Electricity Low (2030)",
    "isFormula": false
  },
  "vii_a_import_cost_low_2035": {
    "excelCell": "VII.a!L49",
    "excelRow": 49,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Importing Electricity Low (2035)",
    "isFormula": false
  },
  "vii_a_import_cost_low_2040": {
    "excelCell": "VII.a!M49",
    "excelRow": 49,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Importing Electricity Low (2040)",
    "isFormula": false
  },
  "vii_a_import_cost_low_2045": {
    "excelCell": "VII.a!N49",
    "excelRow": 49,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Importing Electricity Low (2045)",
    "isFormula": false
  },
  "vii_a_import_cost_low_2047": {
    "excelCell": "VII.a!O49",
    "excelRow": 49,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Importing Electricity Low (2047)",
    "isFormula": false
  },
  "vii_a_import_cost_low_2050": {
    "excelCell": "VII.a!P49",
    "excelRow": 49,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Importing Electricity Low (2050)",
    "isFormula": false
  },
  "vii_a_import_cost_low_2055": {
    "excelCell": "VII.a!Q49",
    "excelRow": 49,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Importing Electricity Low (2055)",
    "isFormula": false
  },
  "vii_a_import_cost_low_2060": {
    "excelCell": "VII.a!R49",
    "excelRow": 49,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Importing Electricity Low (2060)",
    "isFormula": false
  },
  "vii_a_import_cost_low_2065": {
    "excelCell": "VII.a!S49",
    "excelRow": 49,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Importing Electricity Low (2065)",
    "isFormula": false
  },
  "vii_a_import_cost_low_2070": {
    "excelCell": "VII.a!T49",
    "excelRow": 49,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Importing Electricity Low (2070)",
    "isFormula": false
  },
  "vii_a_export_cost_high_2021": {
    "excelCell": "VII.a!H53",
    "excelRow": 53,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Exporting Electricity High (2021)",
    "isFormula": false
  },
  "vii_a_export_cost_high_2022": {
    "excelCell": "VII.a!I53",
    "excelRow": 53,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Exporting Electricity High (2022)",
    "isFormula": false
  },
  "vii_a_export_cost_high_2023": {
    "excelCell": "VII.a!J53",
    "excelRow": 53,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Exporting Electricity High (2023)",
    "isFormula": false
  },
  "vii_a_export_cost_high_2030": {
    "excelCell": "VII.a!K53",
    "excelRow": 53,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Exporting Electricity High (2030)",
    "isFormula": false
  },
  "vii_a_export_cost_high_2035": {
    "excelCell": "VII.a!L53",
    "excelRow": 53,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Exporting Electricity High (2035)",
    "isFormula": false
  },
  "vii_a_export_cost_high_2040": {
    "excelCell": "VII.a!M53",
    "excelRow": 53,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Exporting Electricity High (2040)",
    "isFormula": false
  },
  "vii_a_export_cost_high_2045": {
    "excelCell": "VII.a!N53",
    "excelRow": 53,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Exporting Electricity High (2045)",
    "isFormula": false
  },
  "vii_a_export_cost_high_2047": {
    "excelCell": "VII.a!O53",
    "excelRow": 53,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Exporting Electricity High (2047)",
    "isFormula": false
  },
  "vii_a_export_cost_high_2050": {
    "excelCell": "VII.a!P53",
    "excelRow": 53,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Exporting Electricity High (2050)",
    "isFormula": false
  },
  "vii_a_export_cost_high_2055": {
    "excelCell": "VII.a!Q53",
    "excelRow": 53,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Exporting Electricity High (2055)",
    "isFormula": false
  },
  "vii_a_export_cost_high_2060": {
    "excelCell": "VII.a!R53",
    "excelRow": 53,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Exporting Electricity High (2060)",
    "isFormula": false
  },
  "vii_a_export_cost_high_2065": {
    "excelCell": "VII.a!S53",
    "excelRow": 53,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Exporting Electricity High (2065)",
    "isFormula": false
  },
  "vii_a_export_cost_high_2070": {
    "excelCell": "VII.a!T53",
    "excelRow": 53,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Exporting Electricity High (2070)",
    "isFormula": false
  },
  "vii_a_export_cost_point_2021": {
    "excelCell": "VII.a!H54",
    "excelRow": 54,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Exporting Electricity Point (2021)",
    "isFormula": false
  },
  "vii_a_export_cost_point_2022": {
    "excelCell": "VII.a!I54",
    "excelRow": 54,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Exporting Electricity Point (2022)",
    "isFormula": false
  },
  "vii_a_export_cost_point_2023": {
    "excelCell": "VII.a!J54",
    "excelRow": 54,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Exporting Electricity Point (2023)",
    "isFormula": false
  },
  "vii_a_export_cost_point_2030": {
    "excelCell": "VII.a!K54",
    "excelRow": 54,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Exporting Electricity Point (2030)",
    "isFormula": false
  },
  "vii_a_export_cost_point_2035": {
    "excelCell": "VII.a!L54",
    "excelRow": 54,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Exporting Electricity Point (2035)",
    "isFormula": false
  },
  "vii_a_export_cost_point_2040": {
    "excelCell": "VII.a!M54",
    "excelRow": 54,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Exporting Electricity Point (2040)",
    "isFormula": false
  },
  "vii_a_export_cost_point_2045": {
    "excelCell": "VII.a!N54",
    "excelRow": 54,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Exporting Electricity Point (2045)",
    "isFormula": false
  },
  "vii_a_export_cost_point_2047": {
    "excelCell": "VII.a!O54",
    "excelRow": 54,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Exporting Electricity Point (2047)",
    "isFormula": false
  },
  "vii_a_export_cost_point_2050": {
    "excelCell": "VII.a!P54",
    "excelRow": 54,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Exporting Electricity Point (2050)",
    "isFormula": false
  },
  "vii_a_export_cost_point_2055": {
    "excelCell": "VII.a!Q54",
    "excelRow": 54,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Exporting Electricity Point (2055)",
    "isFormula": false
  },
  "vii_a_export_cost_point_2060": {
    "excelCell": "VII.a!R54",
    "excelRow": 54,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Exporting Electricity Point (2060)",
    "isFormula": false
  },
  "vii_a_export_cost_point_2065": {
    "excelCell": "VII.a!S54",
    "excelRow": 54,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Exporting Electricity Point (2065)",
    "isFormula": false
  },
  "vii_a_export_cost_point_2070": {
    "excelCell": "VII.a!T54",
    "excelRow": 54,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Exporting Electricity Point (2070)",
    "isFormula": false
  },
  "vii_a_export_cost_low_2021": {
    "excelCell": "VII.a!H55",
    "excelRow": 55,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Exporting Electricity Low (2021)",
    "isFormula": false
  },
  "vii_a_export_cost_low_2022": {
    "excelCell": "VII.a!I55",
    "excelRow": 55,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Exporting Electricity Low (2022)",
    "isFormula": false
  },
  "vii_a_export_cost_low_2023": {
    "excelCell": "VII.a!J55",
    "excelRow": 55,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Exporting Electricity Low (2023)",
    "isFormula": false
  },
  "vii_a_export_cost_low_2030": {
    "excelCell": "VII.a!K55",
    "excelRow": 55,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Exporting Electricity Low (2030)",
    "isFormula": false
  },
  "vii_a_export_cost_low_2035": {
    "excelCell": "VII.a!L55",
    "excelRow": 55,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Exporting Electricity Low (2035)",
    "isFormula": false
  },
  "vii_a_export_cost_low_2040": {
    "excelCell": "VII.a!M55",
    "excelRow": 55,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Exporting Electricity Low (2040)",
    "isFormula": false
  },
  "vii_a_export_cost_low_2045": {
    "excelCell": "VII.a!N55",
    "excelRow": 55,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Exporting Electricity Low (2045)",
    "isFormula": false
  },
  "vii_a_export_cost_low_2047": {
    "excelCell": "VII.a!O55",
    "excelRow": 55,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Exporting Electricity Low (2047)",
    "isFormula": false
  },
  "vii_a_export_cost_low_2050": {
    "excelCell": "VII.a!P55",
    "excelRow": 55,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Exporting Electricity Low (2050)",
    "isFormula": false
  },
  "vii_a_export_cost_low_2055": {
    "excelCell": "VII.a!Q55",
    "excelRow": 55,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Exporting Electricity Low (2055)",
    "isFormula": false
  },
  "vii_a_export_cost_low_2060": {
    "excelCell": "VII.a!R55",
    "excelRow": 55,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Exporting Electricity Low (2060)",
    "isFormula": false
  },
  "vii_a_export_cost_low_2065": {
    "excelCell": "VII.a!S55",
    "excelRow": 55,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Exporting Electricity Low (2065)",
    "isFormula": false
  },
  "vii_a_export_cost_low_2070": {
    "excelCell": "VII.a!T55",
    "excelRow": 55,
    "sheet": "VII.a",
    "unit": "INR Cr/TWh",
    "description": "VII.a Levelized Cost of Exporting Electricity Low (2070)",
    "isFormula": false
  },
  "vii_b_td_losses_t1_2021": {
    "excelCell": "VII.b!H45",
    "excelRow": 45,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 1 (2021)",
    "isFormula": false
  },
  "vii_b_td_losses_t1_2022": {
    "excelCell": "VII.b!I45",
    "excelRow": 45,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 1 (2022)",
    "isFormula": false
  },
  "vii_b_td_losses_t1_2023": {
    "excelCell": "VII.b!J45",
    "excelRow": 45,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 1 (2023)",
    "isFormula": false
  },
  "vii_b_td_losses_t1_2030": {
    "excelCell": "VII.b!K45",
    "excelRow": 45,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 1 (2030)",
    "isFormula": false
  },
  "vii_b_td_losses_t1_2035": {
    "excelCell": "VII.b!L45",
    "excelRow": 45,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 1 (2035)",
    "isFormula": false
  },
  "vii_b_td_losses_t1_2040": {
    "excelCell": "VII.b!M45",
    "excelRow": 45,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 1 (2040)",
    "isFormula": false
  },
  "vii_b_td_losses_t1_2045": {
    "excelCell": "VII.b!N45",
    "excelRow": 45,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 1 (2045)",
    "isFormula": false
  },
  "vii_b_td_losses_t1_2047": {
    "excelCell": "VII.b!O45",
    "excelRow": 45,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 1 (2047)",
    "isFormula": false
  },
  "vii_b_td_losses_t1_2050": {
    "excelCell": "VII.b!P45",
    "excelRow": 45,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 1 (2050)",
    "isFormula": false
  },
  "vii_b_td_losses_t1_2055": {
    "excelCell": "VII.b!Q45",
    "excelRow": 45,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 1 (2055)",
    "isFormula": false
  },
  "vii_b_td_losses_t1_2060": {
    "excelCell": "VII.b!R45",
    "excelRow": 45,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 1 (2060)",
    "isFormula": false
  },
  "vii_b_td_losses_t1_2065": {
    "excelCell": "VII.b!S45",
    "excelRow": 45,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 1 (2065)",
    "isFormula": false
  },
  "vii_b_td_losses_t1_2070": {
    "excelCell": "VII.b!T45",
    "excelRow": 45,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 1 (2070)",
    "isFormula": false
  },
  "vii_b_td_losses_t2_2021": {
    "excelCell": "VII.b!H46",
    "excelRow": 46,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 2 (2021)",
    "isFormula": false
  },
  "vii_b_td_losses_t2_2022": {
    "excelCell": "VII.b!I46",
    "excelRow": 46,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 2 (2022)",
    "isFormula": false
  },
  "vii_b_td_losses_t2_2023": {
    "excelCell": "VII.b!J46",
    "excelRow": 46,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 2 (2023)",
    "isFormula": false
  },
  "vii_b_td_losses_t2_2030": {
    "excelCell": "VII.b!K46",
    "excelRow": 46,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 2 (2030)",
    "isFormula": false
  },
  "vii_b_td_losses_t2_2035": {
    "excelCell": "VII.b!L46",
    "excelRow": 46,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 2 (2035)",
    "isFormula": false
  },
  "vii_b_td_losses_t2_2040": {
    "excelCell": "VII.b!M46",
    "excelRow": 46,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 2 (2040)",
    "isFormula": false
  },
  "vii_b_td_losses_t2_2045": {
    "excelCell": "VII.b!N46",
    "excelRow": 46,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 2 (2045)",
    "isFormula": false
  },
  "vii_b_td_losses_t2_2047": {
    "excelCell": "VII.b!O46",
    "excelRow": 46,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 2 (2047)",
    "isFormula": false
  },
  "vii_b_td_losses_t2_2050": {
    "excelCell": "VII.b!P46",
    "excelRow": 46,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 2 (2050)",
    "isFormula": false
  },
  "vii_b_td_losses_t2_2055": {
    "excelCell": "VII.b!Q46",
    "excelRow": 46,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 2 (2055)",
    "isFormula": false
  },
  "vii_b_td_losses_t2_2060": {
    "excelCell": "VII.b!R46",
    "excelRow": 46,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 2 (2060)",
    "isFormula": false
  },
  "vii_b_td_losses_t2_2065": {
    "excelCell": "VII.b!S46",
    "excelRow": 46,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 2 (2065)",
    "isFormula": false
  },
  "vii_b_td_losses_t2_2070": {
    "excelCell": "VII.b!T46",
    "excelRow": 46,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 2 (2070)",
    "isFormula": false
  },
  "vii_b_td_losses_t3_2021": {
    "excelCell": "VII.b!H47",
    "excelRow": 47,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 3 (2021)",
    "isFormula": false
  },
  "vii_b_td_losses_t3_2022": {
    "excelCell": "VII.b!I47",
    "excelRow": 47,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 3 (2022)",
    "isFormula": false
  },
  "vii_b_td_losses_t3_2023": {
    "excelCell": "VII.b!J47",
    "excelRow": 47,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 3 (2023)",
    "isFormula": false
  },
  "vii_b_td_losses_t3_2030": {
    "excelCell": "VII.b!K47",
    "excelRow": 47,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 3 (2030)",
    "isFormula": false
  },
  "vii_b_td_losses_t3_2035": {
    "excelCell": "VII.b!L47",
    "excelRow": 47,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 3 (2035)",
    "isFormula": false
  },
  "vii_b_td_losses_t3_2040": {
    "excelCell": "VII.b!M47",
    "excelRow": 47,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 3 (2040)",
    "isFormula": false
  },
  "vii_b_td_losses_t3_2045": {
    "excelCell": "VII.b!N47",
    "excelRow": 47,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 3 (2045)",
    "isFormula": false
  },
  "vii_b_td_losses_t3_2047": {
    "excelCell": "VII.b!O47",
    "excelRow": 47,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 3 (2047)",
    "isFormula": false
  },
  "vii_b_td_losses_t3_2050": {
    "excelCell": "VII.b!P47",
    "excelRow": 47,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 3 (2050)",
    "isFormula": false
  },
  "vii_b_td_losses_t3_2055": {
    "excelCell": "VII.b!Q47",
    "excelRow": 47,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 3 (2055)",
    "isFormula": false
  },
  "vii_b_td_losses_t3_2060": {
    "excelCell": "VII.b!R47",
    "excelRow": 47,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 3 (2060)",
    "isFormula": false
  },
  "vii_b_td_losses_t3_2065": {
    "excelCell": "VII.b!S47",
    "excelRow": 47,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 3 (2065)",
    "isFormula": false
  },
  "vii_b_td_losses_t3_2070": {
    "excelCell": "VII.b!T47",
    "excelRow": 47,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 3 (2070)",
    "isFormula": false
  },
  "vii_b_td_losses_t4_2021": {
    "excelCell": "VII.b!H48",
    "excelRow": 48,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 4 (2021)",
    "isFormula": false
  },
  "vii_b_td_losses_t4_2022": {
    "excelCell": "VII.b!I48",
    "excelRow": 48,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 4 (2022)",
    "isFormula": false
  },
  "vii_b_td_losses_t4_2023": {
    "excelCell": "VII.b!J48",
    "excelRow": 48,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 4 (2023)",
    "isFormula": false
  },
  "vii_b_td_losses_t4_2030": {
    "excelCell": "VII.b!K48",
    "excelRow": 48,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 4 (2030)",
    "isFormula": false
  },
  "vii_b_td_losses_t4_2035": {
    "excelCell": "VII.b!L48",
    "excelRow": 48,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 4 (2035)",
    "isFormula": false
  },
  "vii_b_td_losses_t4_2040": {
    "excelCell": "VII.b!M48",
    "excelRow": 48,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 4 (2040)",
    "isFormula": false
  },
  "vii_b_td_losses_t4_2045": {
    "excelCell": "VII.b!N48",
    "excelRow": 48,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 4 (2045)",
    "isFormula": false
  },
  "vii_b_td_losses_t4_2047": {
    "excelCell": "VII.b!O48",
    "excelRow": 48,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 4 (2047)",
    "isFormula": false
  },
  "vii_b_td_losses_t4_2050": {
    "excelCell": "VII.b!P48",
    "excelRow": 48,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 4 (2050)",
    "isFormula": false
  },
  "vii_b_td_losses_t4_2055": {
    "excelCell": "VII.b!Q48",
    "excelRow": 48,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 4 (2055)",
    "isFormula": false
  },
  "vii_b_td_losses_t4_2060": {
    "excelCell": "VII.b!R48",
    "excelRow": 48,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 4 (2060)",
    "isFormula": false
  },
  "vii_b_td_losses_t4_2065": {
    "excelCell": "VII.b!S48",
    "excelRow": 48,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 4 (2065)",
    "isFormula": false
  },
  "vii_b_td_losses_t4_2070": {
    "excelCell": "VII.b!T48",
    "excelRow": 48,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses Trajectory 4 (2070)",
    "isFormula": false
  },
  "vii_b_td_losses_user_2021": {
    "excelCell": "VII.b!H46",
    "excelRow": 46,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses User Input (2021)",
    "isFormula": false
  },
  "vii_b_td_losses_user_2022": {
    "excelCell": "VII.b!I46",
    "excelRow": 46,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses User Input (2022)",
    "isFormula": false
  },
  "vii_b_td_losses_user_2023": {
    "excelCell": "VII.b!J46",
    "excelRow": 46,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses User Input (2023)",
    "isFormula": false
  },
  "vii_b_td_losses_user_2030": {
    "excelCell": "VII.b!K46",
    "excelRow": 46,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses User Input (2030)",
    "isFormula": false
  },
  "vii_b_td_losses_user_2035": {
    "excelCell": "VII.b!L46",
    "excelRow": 46,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses User Input (2035)",
    "isFormula": false
  },
  "vii_b_td_losses_user_2040": {
    "excelCell": "VII.b!M46",
    "excelRow": 46,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses User Input (2040)",
    "isFormula": false
  },
  "vii_b_td_losses_user_2045": {
    "excelCell": "VII.b!N46",
    "excelRow": 46,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses User Input (2045)",
    "isFormula": false
  },
  "vii_b_td_losses_user_2047": {
    "excelCell": "VII.b!O46",
    "excelRow": 46,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses User Input (2047)",
    "isFormula": false
  },
  "vii_b_td_losses_user_2050": {
    "excelCell": "VII.b!P46",
    "excelRow": 46,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses User Input (2050)",
    "isFormula": false
  },
  "vii_b_td_losses_user_2055": {
    "excelCell": "VII.b!Q46",
    "excelRow": 46,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses User Input (2055)",
    "isFormula": false
  },
  "vii_b_td_losses_user_2060": {
    "excelCell": "VII.b!R46",
    "excelRow": 46,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses User Input (2060)",
    "isFormula": false
  },
  "vii_b_td_losses_user_2065": {
    "excelCell": "VII.b!S46",
    "excelRow": 46,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses User Input (2065)",
    "isFormula": false
  },
  "vii_b_td_losses_user_2070": {
    "excelCell": "VII.b!T46",
    "excelRow": 46,
    "sheet": "VII.b",
    "unit": "%",
    "description": "VII.b T&D Technical Losses User Input (2070)",
    "isFormula": false
  },
  "vii_b_life_trans": {
    "excelCell": "VII.b!D64",
    "excelRow": 64,
    "sheet": "VII.b",
    "unit": "years",
    "description": "VII.b Transmission System Lifespan",
    "isFormula": false
  },
  "vii_b_life_dist": {
    "excelCell": "VII.b!D65",
    "excelRow": 65,
    "sheet": "VII.b",
    "unit": "years",
    "description": "VII.b Distribution System Lifespan",
    "isFormula": false
  },
  "vii_b_capex_trans_high_2021": {
    "excelCell": "VII.b!H72",
    "excelRow": 72,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Transmission Grid High (2021)",
    "isFormula": false
  },
  "vii_b_capex_trans_high_2022": {
    "excelCell": "VII.b!I72",
    "excelRow": 72,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Transmission Grid High (2022)",
    "isFormula": false
  },
  "vii_b_capex_trans_high_2023": {
    "excelCell": "VII.b!J72",
    "excelRow": 72,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Transmission Grid High (2023)",
    "isFormula": false
  },
  "vii_b_capex_trans_high_2030": {
    "excelCell": "VII.b!K72",
    "excelRow": 72,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Transmission Grid High (2030)",
    "isFormula": false
  },
  "vii_b_capex_trans_high_2035": {
    "excelCell": "VII.b!L72",
    "excelRow": 72,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Transmission Grid High (2035)",
    "isFormula": false
  },
  "vii_b_capex_trans_high_2040": {
    "excelCell": "VII.b!M72",
    "excelRow": 72,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Transmission Grid High (2040)",
    "isFormula": false
  },
  "vii_b_capex_trans_high_2045": {
    "excelCell": "VII.b!N72",
    "excelRow": 72,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Transmission Grid High (2045)",
    "isFormula": false
  },
  "vii_b_capex_trans_high_2047": {
    "excelCell": "VII.b!O72",
    "excelRow": 72,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Transmission Grid High (2047)",
    "isFormula": false
  },
  "vii_b_capex_trans_high_2050": {
    "excelCell": "VII.b!P72",
    "excelRow": 72,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Transmission Grid High (2050)",
    "isFormula": false
  },
  "vii_b_capex_trans_high_2055": {
    "excelCell": "VII.b!Q72",
    "excelRow": 72,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Transmission Grid High (2055)",
    "isFormula": false
  },
  "vii_b_capex_trans_high_2060": {
    "excelCell": "VII.b!R72",
    "excelRow": 72,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Transmission Grid High (2060)",
    "isFormula": false
  },
  "vii_b_capex_trans_high_2065": {
    "excelCell": "VII.b!S72",
    "excelRow": 72,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Transmission Grid High (2065)",
    "isFormula": false
  },
  "vii_b_capex_trans_high_2070": {
    "excelCell": "VII.b!T72",
    "excelRow": 72,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Transmission Grid High (2070)",
    "isFormula": false
  },
  "vii_b_capex_trans_point_2021": {
    "excelCell": "VII.b!H73",
    "excelRow": 73,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Transmission Grid Point (2021)",
    "isFormula": false
  },
  "vii_b_capex_trans_point_2022": {
    "excelCell": "VII.b!I73",
    "excelRow": 73,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Transmission Grid Point (2022)",
    "isFormula": false
  },
  "vii_b_capex_trans_point_2023": {
    "excelCell": "VII.b!J73",
    "excelRow": 73,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Transmission Grid Point (2023)",
    "isFormula": false
  },
  "vii_b_capex_trans_point_2030": {
    "excelCell": "VII.b!K73",
    "excelRow": 73,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Transmission Grid Point (2030)",
    "isFormula": false
  },
  "vii_b_capex_trans_point_2035": {
    "excelCell": "VII.b!L73",
    "excelRow": 73,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Transmission Grid Point (2035)",
    "isFormula": false
  },
  "vii_b_capex_trans_point_2040": {
    "excelCell": "VII.b!M73",
    "excelRow": 73,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Transmission Grid Point (2040)",
    "isFormula": false
  },
  "vii_b_capex_trans_point_2045": {
    "excelCell": "VII.b!N73",
    "excelRow": 73,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Transmission Grid Point (2045)",
    "isFormula": false
  },
  "vii_b_capex_trans_point_2047": {
    "excelCell": "VII.b!O73",
    "excelRow": 73,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Transmission Grid Point (2047)",
    "isFormula": false
  },
  "vii_b_capex_trans_point_2050": {
    "excelCell": "VII.b!P73",
    "excelRow": 73,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Transmission Grid Point (2050)",
    "isFormula": false
  },
  "vii_b_capex_trans_point_2055": {
    "excelCell": "VII.b!Q73",
    "excelRow": 73,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Transmission Grid Point (2055)",
    "isFormula": false
  },
  "vii_b_capex_trans_point_2060": {
    "excelCell": "VII.b!R73",
    "excelRow": 73,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Transmission Grid Point (2060)",
    "isFormula": false
  },
  "vii_b_capex_trans_point_2065": {
    "excelCell": "VII.b!S73",
    "excelRow": 73,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Transmission Grid Point (2065)",
    "isFormula": false
  },
  "vii_b_capex_trans_point_2070": {
    "excelCell": "VII.b!T73",
    "excelRow": 73,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Transmission Grid Point (2070)",
    "isFormula": false
  },
  "vii_b_capex_trans_low_2021": {
    "excelCell": "VII.b!H74",
    "excelRow": 74,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Transmission Grid Low (2021)",
    "isFormula": false
  },
  "vii_b_capex_trans_low_2022": {
    "excelCell": "VII.b!I74",
    "excelRow": 74,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Transmission Grid Low (2022)",
    "isFormula": false
  },
  "vii_b_capex_trans_low_2023": {
    "excelCell": "VII.b!J74",
    "excelRow": 74,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Transmission Grid Low (2023)",
    "isFormula": false
  },
  "vii_b_capex_trans_low_2030": {
    "excelCell": "VII.b!K74",
    "excelRow": 74,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Transmission Grid Low (2030)",
    "isFormula": false
  },
  "vii_b_capex_trans_low_2035": {
    "excelCell": "VII.b!L74",
    "excelRow": 74,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Transmission Grid Low (2035)",
    "isFormula": false
  },
  "vii_b_capex_trans_low_2040": {
    "excelCell": "VII.b!M74",
    "excelRow": 74,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Transmission Grid Low (2040)",
    "isFormula": false
  },
  "vii_b_capex_trans_low_2045": {
    "excelCell": "VII.b!N74",
    "excelRow": 74,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Transmission Grid Low (2045)",
    "isFormula": false
  },
  "vii_b_capex_trans_low_2047": {
    "excelCell": "VII.b!O74",
    "excelRow": 74,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Transmission Grid Low (2047)",
    "isFormula": false
  },
  "vii_b_capex_trans_low_2050": {
    "excelCell": "VII.b!P74",
    "excelRow": 74,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Transmission Grid Low (2050)",
    "isFormula": false
  },
  "vii_b_capex_trans_low_2055": {
    "excelCell": "VII.b!Q74",
    "excelRow": 74,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Transmission Grid Low (2055)",
    "isFormula": false
  },
  "vii_b_capex_trans_low_2060": {
    "excelCell": "VII.b!R74",
    "excelRow": 74,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Transmission Grid Low (2060)",
    "isFormula": false
  },
  "vii_b_capex_trans_low_2065": {
    "excelCell": "VII.b!S74",
    "excelRow": 74,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Transmission Grid Low (2065)",
    "isFormula": false
  },
  "vii_b_capex_trans_low_2070": {
    "excelCell": "VII.b!T74",
    "excelRow": 74,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Transmission Grid Low (2070)",
    "isFormula": false
  },
  "vii_b_opex_trans_high_2021": {
    "excelCell": "VII.b!H79",
    "excelRow": 79,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Transmission Grid High (2021)",
    "isFormula": false
  },
  "vii_b_opex_trans_high_2022": {
    "excelCell": "VII.b!I79",
    "excelRow": 79,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Transmission Grid High (2022)",
    "isFormula": false
  },
  "vii_b_opex_trans_high_2023": {
    "excelCell": "VII.b!J79",
    "excelRow": 79,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Transmission Grid High (2023)",
    "isFormula": false
  },
  "vii_b_opex_trans_high_2030": {
    "excelCell": "VII.b!K79",
    "excelRow": 79,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Transmission Grid High (2030)",
    "isFormula": false
  },
  "vii_b_opex_trans_high_2035": {
    "excelCell": "VII.b!L79",
    "excelRow": 79,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Transmission Grid High (2035)",
    "isFormula": false
  },
  "vii_b_opex_trans_high_2040": {
    "excelCell": "VII.b!M79",
    "excelRow": 79,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Transmission Grid High (2040)",
    "isFormula": false
  },
  "vii_b_opex_trans_high_2045": {
    "excelCell": "VII.b!N79",
    "excelRow": 79,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Transmission Grid High (2045)",
    "isFormula": false
  },
  "vii_b_opex_trans_high_2047": {
    "excelCell": "VII.b!O79",
    "excelRow": 79,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Transmission Grid High (2047)",
    "isFormula": false
  },
  "vii_b_opex_trans_high_2050": {
    "excelCell": "VII.b!P79",
    "excelRow": 79,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Transmission Grid High (2050)",
    "isFormula": false
  },
  "vii_b_opex_trans_high_2055": {
    "excelCell": "VII.b!Q79",
    "excelRow": 79,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Transmission Grid High (2055)",
    "isFormula": false
  },
  "vii_b_opex_trans_high_2060": {
    "excelCell": "VII.b!R79",
    "excelRow": 79,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Transmission Grid High (2060)",
    "isFormula": false
  },
  "vii_b_opex_trans_high_2065": {
    "excelCell": "VII.b!S79",
    "excelRow": 79,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Transmission Grid High (2065)",
    "isFormula": false
  },
  "vii_b_opex_trans_high_2070": {
    "excelCell": "VII.b!T79",
    "excelRow": 79,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Transmission Grid High (2070)",
    "isFormula": false
  },
  "vii_b_opex_trans_point_2021": {
    "excelCell": "VII.b!H80",
    "excelRow": 80,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Transmission Grid Point (2021)",
    "isFormula": false
  },
  "vii_b_opex_trans_point_2022": {
    "excelCell": "VII.b!I80",
    "excelRow": 80,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Transmission Grid Point (2022)",
    "isFormula": false
  },
  "vii_b_opex_trans_point_2023": {
    "excelCell": "VII.b!J80",
    "excelRow": 80,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Transmission Grid Point (2023)",
    "isFormula": false
  },
  "vii_b_opex_trans_point_2030": {
    "excelCell": "VII.b!K80",
    "excelRow": 80,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Transmission Grid Point (2030)",
    "isFormula": false
  },
  "vii_b_opex_trans_point_2035": {
    "excelCell": "VII.b!L80",
    "excelRow": 80,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Transmission Grid Point (2035)",
    "isFormula": false
  },
  "vii_b_opex_trans_point_2040": {
    "excelCell": "VII.b!M80",
    "excelRow": 80,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Transmission Grid Point (2040)",
    "isFormula": false
  },
  "vii_b_opex_trans_point_2045": {
    "excelCell": "VII.b!N80",
    "excelRow": 80,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Transmission Grid Point (2045)",
    "isFormula": false
  },
  "vii_b_opex_trans_point_2047": {
    "excelCell": "VII.b!O80",
    "excelRow": 80,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Transmission Grid Point (2047)",
    "isFormula": false
  },
  "vii_b_opex_trans_point_2050": {
    "excelCell": "VII.b!P80",
    "excelRow": 80,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Transmission Grid Point (2050)",
    "isFormula": false
  },
  "vii_b_opex_trans_point_2055": {
    "excelCell": "VII.b!Q80",
    "excelRow": 80,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Transmission Grid Point (2055)",
    "isFormula": false
  },
  "vii_b_opex_trans_point_2060": {
    "excelCell": "VII.b!R80",
    "excelRow": 80,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Transmission Grid Point (2060)",
    "isFormula": false
  },
  "vii_b_opex_trans_point_2065": {
    "excelCell": "VII.b!S80",
    "excelRow": 80,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Transmission Grid Point (2065)",
    "isFormula": false
  },
  "vii_b_opex_trans_point_2070": {
    "excelCell": "VII.b!T80",
    "excelRow": 80,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Transmission Grid Point (2070)",
    "isFormula": false
  },
  "vii_b_opex_trans_low_2021": {
    "excelCell": "VII.b!H81",
    "excelRow": 81,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Transmission Grid Low (2021)",
    "isFormula": false
  },
  "vii_b_opex_trans_low_2022": {
    "excelCell": "VII.b!I81",
    "excelRow": 81,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Transmission Grid Low (2022)",
    "isFormula": false
  },
  "vii_b_opex_trans_low_2023": {
    "excelCell": "VII.b!J81",
    "excelRow": 81,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Transmission Grid Low (2023)",
    "isFormula": false
  },
  "vii_b_opex_trans_low_2030": {
    "excelCell": "VII.b!K81",
    "excelRow": 81,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Transmission Grid Low (2030)",
    "isFormula": false
  },
  "vii_b_opex_trans_low_2035": {
    "excelCell": "VII.b!L81",
    "excelRow": 81,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Transmission Grid Low (2035)",
    "isFormula": false
  },
  "vii_b_opex_trans_low_2040": {
    "excelCell": "VII.b!M81",
    "excelRow": 81,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Transmission Grid Low (2040)",
    "isFormula": false
  },
  "vii_b_opex_trans_low_2045": {
    "excelCell": "VII.b!N81",
    "excelRow": 81,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Transmission Grid Low (2045)",
    "isFormula": false
  },
  "vii_b_opex_trans_low_2047": {
    "excelCell": "VII.b!O81",
    "excelRow": 81,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Transmission Grid Low (2047)",
    "isFormula": false
  },
  "vii_b_opex_trans_low_2050": {
    "excelCell": "VII.b!P81",
    "excelRow": 81,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Transmission Grid Low (2050)",
    "isFormula": false
  },
  "vii_b_opex_trans_low_2055": {
    "excelCell": "VII.b!Q81",
    "excelRow": 81,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Transmission Grid Low (2055)",
    "isFormula": false
  },
  "vii_b_opex_trans_low_2060": {
    "excelCell": "VII.b!R81",
    "excelRow": 81,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Transmission Grid Low (2060)",
    "isFormula": false
  },
  "vii_b_opex_trans_low_2065": {
    "excelCell": "VII.b!S81",
    "excelRow": 81,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Transmission Grid Low (2065)",
    "isFormula": false
  },
  "vii_b_opex_trans_low_2070": {
    "excelCell": "VII.b!T81",
    "excelRow": 81,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Transmission Grid Low (2070)",
    "isFormula": false
  },
  "vii_b_capex_dist_high_2021": {
    "excelCell": "VII.b!H86",
    "excelRow": 86,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Distribution Grid High (2021)",
    "isFormula": false
  },
  "vii_b_capex_dist_high_2022": {
    "excelCell": "VII.b!I86",
    "excelRow": 86,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Distribution Grid High (2022)",
    "isFormula": false
  },
  "vii_b_capex_dist_high_2023": {
    "excelCell": "VII.b!J86",
    "excelRow": 86,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Distribution Grid High (2023)",
    "isFormula": false
  },
  "vii_b_capex_dist_high_2030": {
    "excelCell": "VII.b!K86",
    "excelRow": 86,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Distribution Grid High (2030)",
    "isFormula": false
  },
  "vii_b_capex_dist_high_2035": {
    "excelCell": "VII.b!L86",
    "excelRow": 86,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Distribution Grid High (2035)",
    "isFormula": false
  },
  "vii_b_capex_dist_high_2040": {
    "excelCell": "VII.b!M86",
    "excelRow": 86,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Distribution Grid High (2040)",
    "isFormula": false
  },
  "vii_b_capex_dist_high_2045": {
    "excelCell": "VII.b!N86",
    "excelRow": 86,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Distribution Grid High (2045)",
    "isFormula": false
  },
  "vii_b_capex_dist_high_2047": {
    "excelCell": "VII.b!O86",
    "excelRow": 86,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Distribution Grid High (2047)",
    "isFormula": false
  },
  "vii_b_capex_dist_high_2050": {
    "excelCell": "VII.b!P86",
    "excelRow": 86,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Distribution Grid High (2050)",
    "isFormula": false
  },
  "vii_b_capex_dist_high_2055": {
    "excelCell": "VII.b!Q86",
    "excelRow": 86,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Distribution Grid High (2055)",
    "isFormula": false
  },
  "vii_b_capex_dist_high_2060": {
    "excelCell": "VII.b!R86",
    "excelRow": 86,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Distribution Grid High (2060)",
    "isFormula": false
  },
  "vii_b_capex_dist_high_2065": {
    "excelCell": "VII.b!S86",
    "excelRow": 86,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Distribution Grid High (2065)",
    "isFormula": false
  },
  "vii_b_capex_dist_high_2070": {
    "excelCell": "VII.b!T86",
    "excelRow": 86,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Distribution Grid High (2070)",
    "isFormula": false
  },
  "vii_b_capex_dist_point_2021": {
    "excelCell": "VII.b!H87",
    "excelRow": 87,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Distribution Grid Point (2021)",
    "isFormula": false
  },
  "vii_b_capex_dist_point_2022": {
    "excelCell": "VII.b!I87",
    "excelRow": 87,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Distribution Grid Point (2022)",
    "isFormula": false
  },
  "vii_b_capex_dist_point_2023": {
    "excelCell": "VII.b!J87",
    "excelRow": 87,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Distribution Grid Point (2023)",
    "isFormula": false
  },
  "vii_b_capex_dist_point_2030": {
    "excelCell": "VII.b!K87",
    "excelRow": 87,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Distribution Grid Point (2030)",
    "isFormula": false
  },
  "vii_b_capex_dist_point_2035": {
    "excelCell": "VII.b!L87",
    "excelRow": 87,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Distribution Grid Point (2035)",
    "isFormula": false
  },
  "vii_b_capex_dist_point_2040": {
    "excelCell": "VII.b!M87",
    "excelRow": 87,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Distribution Grid Point (2040)",
    "isFormula": false
  },
  "vii_b_capex_dist_point_2045": {
    "excelCell": "VII.b!N87",
    "excelRow": 87,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Distribution Grid Point (2045)",
    "isFormula": false
  },
  "vii_b_capex_dist_point_2047": {
    "excelCell": "VII.b!O87",
    "excelRow": 87,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Distribution Grid Point (2047)",
    "isFormula": false
  },
  "vii_b_capex_dist_point_2050": {
    "excelCell": "VII.b!P87",
    "excelRow": 87,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Distribution Grid Point (2050)",
    "isFormula": false
  },
  "vii_b_capex_dist_point_2055": {
    "excelCell": "VII.b!Q87",
    "excelRow": 87,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Distribution Grid Point (2055)",
    "isFormula": false
  },
  "vii_b_capex_dist_point_2060": {
    "excelCell": "VII.b!R87",
    "excelRow": 87,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Distribution Grid Point (2060)",
    "isFormula": false
  },
  "vii_b_capex_dist_point_2065": {
    "excelCell": "VII.b!S87",
    "excelRow": 87,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Distribution Grid Point (2065)",
    "isFormula": false
  },
  "vii_b_capex_dist_point_2070": {
    "excelCell": "VII.b!T87",
    "excelRow": 87,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Distribution Grid Point (2070)",
    "isFormula": false
  },
  "vii_b_capex_dist_low_2021": {
    "excelCell": "VII.b!H88",
    "excelRow": 88,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Distribution Grid Low (2021)",
    "isFormula": false
  },
  "vii_b_capex_dist_low_2022": {
    "excelCell": "VII.b!I88",
    "excelRow": 88,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Distribution Grid Low (2022)",
    "isFormula": false
  },
  "vii_b_capex_dist_low_2023": {
    "excelCell": "VII.b!J88",
    "excelRow": 88,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Distribution Grid Low (2023)",
    "isFormula": false
  },
  "vii_b_capex_dist_low_2030": {
    "excelCell": "VII.b!K88",
    "excelRow": 88,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Distribution Grid Low (2030)",
    "isFormula": false
  },
  "vii_b_capex_dist_low_2035": {
    "excelCell": "VII.b!L88",
    "excelRow": 88,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Distribution Grid Low (2035)",
    "isFormula": false
  },
  "vii_b_capex_dist_low_2040": {
    "excelCell": "VII.b!M88",
    "excelRow": 88,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Distribution Grid Low (2040)",
    "isFormula": false
  },
  "vii_b_capex_dist_low_2045": {
    "excelCell": "VII.b!N88",
    "excelRow": 88,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Distribution Grid Low (2045)",
    "isFormula": false
  },
  "vii_b_capex_dist_low_2047": {
    "excelCell": "VII.b!O88",
    "excelRow": 88,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Distribution Grid Low (2047)",
    "isFormula": false
  },
  "vii_b_capex_dist_low_2050": {
    "excelCell": "VII.b!P88",
    "excelRow": 88,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Distribution Grid Low (2050)",
    "isFormula": false
  },
  "vii_b_capex_dist_low_2055": {
    "excelCell": "VII.b!Q88",
    "excelRow": 88,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Distribution Grid Low (2055)",
    "isFormula": false
  },
  "vii_b_capex_dist_low_2060": {
    "excelCell": "VII.b!R88",
    "excelRow": 88,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Distribution Grid Low (2060)",
    "isFormula": false
  },
  "vii_b_capex_dist_low_2065": {
    "excelCell": "VII.b!S88",
    "excelRow": 88,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Distribution Grid Low (2065)",
    "isFormula": false
  },
  "vii_b_capex_dist_low_2070": {
    "excelCell": "VII.b!T88",
    "excelRow": 88,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Capital Cost Distribution Grid Low (2070)",
    "isFormula": false
  },
  "vii_b_opex_dist_high_2021": {
    "excelCell": "VII.b!H93",
    "excelRow": 93,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Distribution Grid High (2021)",
    "isFormula": false
  },
  "vii_b_opex_dist_high_2022": {
    "excelCell": "VII.b!I93",
    "excelRow": 93,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Distribution Grid High (2022)",
    "isFormula": false
  },
  "vii_b_opex_dist_high_2023": {
    "excelCell": "VII.b!J93",
    "excelRow": 93,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Distribution Grid High (2023)",
    "isFormula": false
  },
  "vii_b_opex_dist_high_2030": {
    "excelCell": "VII.b!K93",
    "excelRow": 93,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Distribution Grid High (2030)",
    "isFormula": false
  },
  "vii_b_opex_dist_high_2035": {
    "excelCell": "VII.b!L93",
    "excelRow": 93,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Distribution Grid High (2035)",
    "isFormula": false
  },
  "vii_b_opex_dist_high_2040": {
    "excelCell": "VII.b!M93",
    "excelRow": 93,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Distribution Grid High (2040)",
    "isFormula": false
  },
  "vii_b_opex_dist_high_2045": {
    "excelCell": "VII.b!N93",
    "excelRow": 93,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Distribution Grid High (2045)",
    "isFormula": false
  },
  "vii_b_opex_dist_high_2047": {
    "excelCell": "VII.b!O93",
    "excelRow": 93,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Distribution Grid High (2047)",
    "isFormula": false
  },
  "vii_b_opex_dist_high_2050": {
    "excelCell": "VII.b!P93",
    "excelRow": 93,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Distribution Grid High (2050)",
    "isFormula": false
  },
  "vii_b_opex_dist_high_2055": {
    "excelCell": "VII.b!Q93",
    "excelRow": 93,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Distribution Grid High (2055)",
    "isFormula": false
  },
  "vii_b_opex_dist_high_2060": {
    "excelCell": "VII.b!R93",
    "excelRow": 93,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Distribution Grid High (2060)",
    "isFormula": false
  },
  "vii_b_opex_dist_high_2065": {
    "excelCell": "VII.b!S93",
    "excelRow": 93,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Distribution Grid High (2065)",
    "isFormula": false
  },
  "vii_b_opex_dist_high_2070": {
    "excelCell": "VII.b!T93",
    "excelRow": 93,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Distribution Grid High (2070)",
    "isFormula": false
  },
  "vii_b_opex_dist_point_2021": {
    "excelCell": "VII.b!H94",
    "excelRow": 94,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Distribution Grid Point (2021)",
    "isFormula": false
  },
  "vii_b_opex_dist_point_2022": {
    "excelCell": "VII.b!I94",
    "excelRow": 94,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Distribution Grid Point (2022)",
    "isFormula": false
  },
  "vii_b_opex_dist_point_2023": {
    "excelCell": "VII.b!J94",
    "excelRow": 94,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Distribution Grid Point (2023)",
    "isFormula": false
  },
  "vii_b_opex_dist_point_2030": {
    "excelCell": "VII.b!K94",
    "excelRow": 94,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Distribution Grid Point (2030)",
    "isFormula": false
  },
  "vii_b_opex_dist_point_2035": {
    "excelCell": "VII.b!L94",
    "excelRow": 94,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Distribution Grid Point (2035)",
    "isFormula": false
  },
  "vii_b_opex_dist_point_2040": {
    "excelCell": "VII.b!M94",
    "excelRow": 94,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Distribution Grid Point (2040)",
    "isFormula": false
  },
  "vii_b_opex_dist_point_2045": {
    "excelCell": "VII.b!N94",
    "excelRow": 94,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Distribution Grid Point (2045)",
    "isFormula": false
  },
  "vii_b_opex_dist_point_2047": {
    "excelCell": "VII.b!O94",
    "excelRow": 94,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Distribution Grid Point (2047)",
    "isFormula": false
  },
  "vii_b_opex_dist_point_2050": {
    "excelCell": "VII.b!P94",
    "excelRow": 94,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Distribution Grid Point (2050)",
    "isFormula": false
  },
  "vii_b_opex_dist_point_2055": {
    "excelCell": "VII.b!Q94",
    "excelRow": 94,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Distribution Grid Point (2055)",
    "isFormula": false
  },
  "vii_b_opex_dist_point_2060": {
    "excelCell": "VII.b!R94",
    "excelRow": 94,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Distribution Grid Point (2060)",
    "isFormula": false
  },
  "vii_b_opex_dist_point_2065": {
    "excelCell": "VII.b!S94",
    "excelRow": 94,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Distribution Grid Point (2065)",
    "isFormula": false
  },
  "vii_b_opex_dist_point_2070": {
    "excelCell": "VII.b!T94",
    "excelRow": 94,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Distribution Grid Point (2070)",
    "isFormula": false
  },
  "vii_b_opex_dist_low_2021": {
    "excelCell": "VII.b!H95",
    "excelRow": 95,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Distribution Grid Low (2021)",
    "isFormula": false
  },
  "vii_b_opex_dist_low_2022": {
    "excelCell": "VII.b!I95",
    "excelRow": 95,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Distribution Grid Low (2022)",
    "isFormula": false
  },
  "vii_b_opex_dist_low_2023": {
    "excelCell": "VII.b!J95",
    "excelRow": 95,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Distribution Grid Low (2023)",
    "isFormula": false
  },
  "vii_b_opex_dist_low_2030": {
    "excelCell": "VII.b!K95",
    "excelRow": 95,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Distribution Grid Low (2030)",
    "isFormula": false
  },
  "vii_b_opex_dist_low_2035": {
    "excelCell": "VII.b!L95",
    "excelRow": 95,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Distribution Grid Low (2035)",
    "isFormula": false
  },
  "vii_b_opex_dist_low_2040": {
    "excelCell": "VII.b!M95",
    "excelRow": 95,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Distribution Grid Low (2040)",
    "isFormula": false
  },
  "vii_b_opex_dist_low_2045": {
    "excelCell": "VII.b!N95",
    "excelRow": 95,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Distribution Grid Low (2045)",
    "isFormula": false
  },
  "vii_b_opex_dist_low_2047": {
    "excelCell": "VII.b!O95",
    "excelRow": 95,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Distribution Grid Low (2047)",
    "isFormula": false
  },
  "vii_b_opex_dist_low_2050": {
    "excelCell": "VII.b!P95",
    "excelRow": 95,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Distribution Grid Low (2050)",
    "isFormula": false
  },
  "vii_b_opex_dist_low_2055": {
    "excelCell": "VII.b!Q95",
    "excelRow": 95,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Distribution Grid Low (2055)",
    "isFormula": false
  },
  "vii_b_opex_dist_low_2060": {
    "excelCell": "VII.b!R95",
    "excelRow": 95,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Distribution Grid Low (2060)",
    "isFormula": false
  },
  "vii_b_opex_dist_low_2065": {
    "excelCell": "VII.b!S95",
    "excelRow": 95,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Distribution Grid Low (2065)",
    "isFormula": false
  },
  "vii_b_opex_dist_low_2070": {
    "excelCell": "VII.b!T95",
    "excelRow": 95,
    "sheet": "VII.b",
    "unit": "INR Cr/GW/year",
    "description": "VII.b Operating Cost Distribution Grid Low (2070)",
    "isFormula": false
  },
  "vii_b_smart_grid_cost": {
    "excelCell": "VII.b!E97",
    "excelRow": 97,
    "sheet": "VII.b",
    "unit": "INR Cr",
    "description": "VII.b Smart Grid Mission Cost",
    "isFormula": false
  },
  "vii_b_grid_size_considered": {
    "excelCell": "VII.b!E102",
    "excelRow": 102,
    "sheet": "VII.b",
    "unit": "GW",
    "description": "VII.b Grid Size Considered",
    "isFormula": false
  },
  "vii_b_hist_td_loss_1990": {
    "excelCell": "VII.b!D12",
    "excelRow": 12,
    "sheet": "VII.b",
    "unit": "%",
    "description": "Historic T&D Losses (1990)",
    "isFormula": false
  },
  "vii_b_hist_peak_demand_1990": {
    "excelCell": "VII.b!E12",
    "excelRow": 12,
    "sheet": "VII.b",
    "unit": "MW",
    "description": "Historic Peak Demand (1990)",
    "isFormula": false
  },
  "vii_b_hist_td_loss_1992": {
    "excelCell": "VII.b!D13",
    "excelRow": 13,
    "sheet": "VII.b",
    "unit": "%",
    "description": "Historic T&D Losses (1992)",
    "isFormula": false
  },
  "vii_b_hist_peak_demand_1992": {
    "excelCell": "VII.b!E13",
    "excelRow": 13,
    "sheet": "VII.b",
    "unit": "MW",
    "description": "Historic Peak Demand (1992)",
    "isFormula": false
  },
  "vii_b_hist_td_loss_1997": {
    "excelCell": "VII.b!D14",
    "excelRow": 14,
    "sheet": "VII.b",
    "unit": "%",
    "description": "Historic T&D Losses (1997)",
    "isFormula": false
  },
  "vii_b_hist_peak_demand_1997": {
    "excelCell": "VII.b!E14",
    "excelRow": 14,
    "sheet": "VII.b",
    "unit": "MW",
    "description": "Historic Peak Demand (1997)",
    "isFormula": false
  },
  "vii_b_hist_td_loss_2002": {
    "excelCell": "VII.b!D15",
    "excelRow": 15,
    "sheet": "VII.b",
    "unit": "%",
    "description": "Historic T&D Losses (2002)",
    "isFormula": false
  },
  "vii_b_hist_peak_demand_2002": {
    "excelCell": "VII.b!E15",
    "excelRow": 15,
    "sheet": "VII.b",
    "unit": "MW",
    "description": "Historic Peak Demand (2002)",
    "isFormula": false
  },
  "vii_b_hist_td_loss_2007": {
    "excelCell": "VII.b!D16",
    "excelRow": 16,
    "sheet": "VII.b",
    "unit": "%",
    "description": "Historic T&D Losses (2007)",
    "isFormula": false
  },
  "vii_b_hist_peak_demand_2007": {
    "excelCell": "VII.b!E16",
    "excelRow": 16,
    "sheet": "VII.b",
    "unit": "MW",
    "description": "Historic Peak Demand (2007)",
    "isFormula": false
  },
  "vii_b_hist_td_loss_2010": {
    "excelCell": "VII.b!D17",
    "excelRow": 17,
    "sheet": "VII.b",
    "unit": "%",
    "description": "Historic T&D Losses (2010)",
    "isFormula": false
  },
  "vii_b_hist_peak_demand_2010": {
    "excelCell": "VII.b!E17",
    "excelRow": 17,
    "sheet": "VII.b",
    "unit": "MW",
    "description": "Historic Peak Demand (2010)",
    "isFormula": false
  },
  "vii_b_hist_td_loss_2011": {
    "excelCell": "VII.b!D18",
    "excelRow": 18,
    "sheet": "VII.b",
    "unit": "%",
    "description": "Historic T&D Losses (2011)",
    "isFormula": false
  },
  "vii_b_hist_peak_demand_2011": {
    "excelCell": "VII.b!E18",
    "excelRow": 18,
    "sheet": "VII.b",
    "unit": "MW",
    "description": "Historic Peak Demand (2011)",
    "isFormula": false
  },
  "vii_b_hist_td_loss_2012": {
    "excelCell": "VII.b!D19",
    "excelRow": 19,
    "sheet": "VII.b",
    "unit": "%",
    "description": "Historic T&D Losses (2012)",
    "isFormula": false
  },
  "vii_b_hist_peak_demand_2012": {
    "excelCell": "VII.b!E19",
    "excelRow": 19,
    "sheet": "VII.b",
    "unit": "MW",
    "description": "Historic Peak Demand (2012)",
    "isFormula": false
  },
  "vii_b_hist_td_loss_2013": {
    "excelCell": "VII.b!D20",
    "excelRow": 20,
    "sheet": "VII.b",
    "unit": "%",
    "description": "Historic T&D Losses (2013)",
    "isFormula": false
  },
  "vii_b_hist_peak_demand_2013": {
    "excelCell": "VII.b!E20",
    "excelRow": 20,
    "sheet": "VII.b",
    "unit": "MW",
    "description": "Historic Peak Demand (2013)",
    "isFormula": false
  },
  "vii_b_hist_td_loss_2014": {
    "excelCell": "VII.b!D21",
    "excelRow": 21,
    "sheet": "VII.b",
    "unit": "%",
    "description": "Historic T&D Losses (2014)",
    "isFormula": false
  },
  "vii_b_hist_peak_demand_2014": {
    "excelCell": "VII.b!E21",
    "excelRow": 21,
    "sheet": "VII.b",
    "unit": "MW",
    "description": "Historic Peak Demand (2014)",
    "isFormula": false
  },
  "vii_b_hist_td_loss_2015": {
    "excelCell": "VII.b!D22",
    "excelRow": 22,
    "sheet": "VII.b",
    "unit": "%",
    "description": "Historic T&D Losses (2015)",
    "isFormula": false
  },
  "vii_b_hist_peak_demand_2015": {
    "excelCell": "VII.b!E22",
    "excelRow": 22,
    "sheet": "VII.b",
    "unit": "MW",
    "description": "Historic Peak Demand (2015)",
    "isFormula": false
  },
  "vii_b_hist_td_loss_2016": {
    "excelCell": "VII.b!D23",
    "excelRow": 23,
    "sheet": "VII.b",
    "unit": "%",
    "description": "Historic T&D Losses (2016)",
    "isFormula": false
  },
  "vii_b_hist_peak_demand_2016": {
    "excelCell": "VII.b!E23",
    "excelRow": 23,
    "sheet": "VII.b",
    "unit": "MW",
    "description": "Historic Peak Demand (2016)",
    "isFormula": false
  },
  "vii_b_hist_td_loss_2017": {
    "excelCell": "VII.b!D24",
    "excelRow": 24,
    "sheet": "VII.b",
    "unit": "%",
    "description": "Historic T&D Losses (2017)",
    "isFormula": false
  },
  "vii_b_hist_peak_demand_2017": {
    "excelCell": "VII.b!E24",
    "excelRow": 24,
    "sheet": "VII.b",
    "unit": "MW",
    "description": "Historic Peak Demand (2017)",
    "isFormula": false
  },
  "vii_b_hist_td_loss_2018": {
    "excelCell": "VII.b!D25",
    "excelRow": 25,
    "sheet": "VII.b",
    "unit": "%",
    "description": "Historic T&D Losses (2018)",
    "isFormula": false
  },
  "vii_b_hist_peak_demand_2018": {
    "excelCell": "VII.b!E25",
    "excelRow": 25,
    "sheet": "VII.b",
    "unit": "MW",
    "description": "Historic Peak Demand (2018)",
    "isFormula": false
  },
  "vii_b_hist_td_loss_2019": {
    "excelCell": "VII.b!D26",
    "excelRow": 26,
    "sheet": "VII.b",
    "unit": "%",
    "description": "Historic T&D Losses (2019)",
    "isFormula": false
  },
  "vii_b_hist_peak_demand_2019": {
    "excelCell": "VII.b!E26",
    "excelRow": 26,
    "sheet": "VII.b",
    "unit": "MW",
    "description": "Historic Peak Demand (2019)",
    "isFormula": false
  },
  "vii_b_hist_td_loss_2020": {
    "excelCell": "VII.b!D27",
    "excelRow": 27,
    "sheet": "VII.b",
    "unit": "%",
    "description": "Historic T&D Losses (2020)",
    "isFormula": false
  },
  "vii_b_hist_peak_demand_2020": {
    "excelCell": "VII.b!E27",
    "excelRow": 27,
    "sheet": "VII.b",
    "unit": "MW",
    "description": "Historic Peak Demand (2020)",
    "isFormula": false
  },
  "vii_c_pv_storage_multiplier": {
    "excelCell": "VII.c!D32",
    "excelRow": 32,
    "sheet": "VII.c",
    "unit": "constant",
    "description": "VII.c PV Storage Multiplier",
    "isFormula": false
  },
  "vii_c_pv_storage_offset": {
    "excelCell": "VII.c!D32",
    "excelRow": 32,
    "sheet": "VII.c",
    "unit": "constant",
    "description": "VII.c PV Storage Offset",
    "isFormula": false
  },
  "vii_c_battery_lifetime": {
    "excelCell": "VII.c!D65",
    "excelRow": 65,
    "sheet": "VII.c",
    "unit": "years",
    "description": "VII.c Battery Lifetime",
    "isFormula": false
  },
  "vii_c_batt_cost_high_2021": {
    "excelCell": "VII.c!H71",
    "excelRow": 71,
    "sheet": "VII.c",
    "unit": "Cr INR/MWh",
    "description": "VII.c Battery Capital Cost High (2021)",
    "isFormula": false
  },
  "vii_c_batt_cost_point_2021": {
    "excelCell": "VII.c!H72",
    "excelRow": 72,
    "sheet": "VII.c",
    "unit": "Cr INR/MWh",
    "description": "VII.c Battery Capital Cost Point (2021)",
    "isFormula": false
  },
  "vii_c_batt_cost_low_2021": {
    "excelCell": "VII.c!H73",
    "excelRow": 73,
    "sheet": "VII.c",
    "unit": "Cr INR/MWh",
    "description": "VII.c Battery Capital Cost Low (2021)",
    "isFormula": false
  },
  "vii_c_batt_cost_high_2022": {
    "excelCell": "VII.c!I71",
    "excelRow": 71,
    "sheet": "VII.c",
    "unit": "Cr INR/MWh",
    "description": "VII.c Battery Capital Cost High (2022)",
    "isFormula": false
  },
  "vii_c_batt_cost_point_2022": {
    "excelCell": "VII.c!I72",
    "excelRow": 72,
    "sheet": "VII.c",
    "unit": "Cr INR/MWh",
    "description": "VII.c Battery Capital Cost Point (2022)",
    "isFormula": false
  },
  "vii_c_batt_cost_low_2022": {
    "excelCell": "VII.c!I73",
    "excelRow": 73,
    "sheet": "VII.c",
    "unit": "Cr INR/MWh",
    "description": "VII.c Battery Capital Cost Low (2022)",
    "isFormula": false
  },
  "vii_c_batt_cost_high_2023": {
    "excelCell": "VII.c!J71",
    "excelRow": 71,
    "sheet": "VII.c",
    "unit": "Cr INR/MWh",
    "description": "VII.c Battery Capital Cost High (2023)",
    "isFormula": false
  },
  "vii_c_batt_cost_point_2023": {
    "excelCell": "VII.c!J72",
    "excelRow": 72,
    "sheet": "VII.c",
    "unit": "Cr INR/MWh",
    "description": "VII.c Battery Capital Cost Point (2023)",
    "isFormula": false
  },
  "vii_c_batt_cost_low_2023": {
    "excelCell": "VII.c!J73",
    "excelRow": 73,
    "sheet": "VII.c",
    "unit": "Cr INR/MWh",
    "description": "VII.c Battery Capital Cost Low (2023)",
    "isFormula": false
  },
  "vii_c_batt_cost_high_2030": {
    "excelCell": "VII.c!Q71",
    "excelRow": 71,
    "sheet": "VII.c",
    "unit": "Cr INR/MWh",
    "description": "VII.c Battery Capital Cost High (2030)",
    "isFormula": false
  },
  "vii_c_batt_cost_point_2030": {
    "excelCell": "VII.c!Q72",
    "excelRow": 72,
    "sheet": "VII.c",
    "unit": "Cr INR/MWh",
    "description": "VII.c Battery Capital Cost Point (2030)",
    "isFormula": false
  },
  "vii_c_batt_cost_low_2030": {
    "excelCell": "VII.c!Q73",
    "excelRow": 73,
    "sheet": "VII.c",
    "unit": "Cr INR/MWh",
    "description": "VII.c Battery Capital Cost Low (2030)",
    "isFormula": false
  },
  "vii_c_batt_cost_high_2035": {
    "excelCell": "VII.c!V71",
    "excelRow": 71,
    "sheet": "VII.c",
    "unit": "Cr INR/MWh",
    "description": "VII.c Battery Capital Cost High (2035)",
    "isFormula": false
  },
  "vii_c_batt_cost_point_2035": {
    "excelCell": "VII.c!V72",
    "excelRow": 72,
    "sheet": "VII.c",
    "unit": "Cr INR/MWh",
    "description": "VII.c Battery Capital Cost Point (2035)",
    "isFormula": false
  },
  "vii_c_batt_cost_low_2035": {
    "excelCell": "VII.c!V73",
    "excelRow": 73,
    "sheet": "VII.c",
    "unit": "Cr INR/MWh",
    "description": "VII.c Battery Capital Cost Low (2035)",
    "isFormula": false
  },
  "vii_c_batt_cost_high_2040": {
    "excelCell": "VII.c!AA71",
    "excelRow": 71,
    "sheet": "VII.c",
    "unit": "Cr INR/MWh",
    "description": "VII.c Battery Capital Cost High (2040)",
    "isFormula": false
  },
  "vii_c_batt_cost_point_2040": {
    "excelCell": "VII.c!AA72",
    "excelRow": 72,
    "sheet": "VII.c",
    "unit": "Cr INR/MWh",
    "description": "VII.c Battery Capital Cost Point (2040)",
    "isFormula": false
  },
  "vii_c_batt_cost_low_2040": {
    "excelCell": "VII.c!AA73",
    "excelRow": 73,
    "sheet": "VII.c",
    "unit": "Cr INR/MWh",
    "description": "VII.c Battery Capital Cost Low (2040)",
    "isFormula": false
  },
  "vii_c_batt_cost_high_2045": {
    "excelCell": "VII.c!AF71",
    "excelRow": 71,
    "sheet": "VII.c",
    "unit": "Cr INR/MWh",
    "description": "VII.c Battery Capital Cost High (2045)",
    "isFormula": false
  },
  "vii_c_batt_cost_point_2045": {
    "excelCell": "VII.c!AF72",
    "excelRow": 72,
    "sheet": "VII.c",
    "unit": "Cr INR/MWh",
    "description": "VII.c Battery Capital Cost Point (2045)",
    "isFormula": false
  },
  "vii_c_batt_cost_low_2045": {
    "excelCell": "VII.c!AF73",
    "excelRow": 73,
    "sheet": "VII.c",
    "unit": "Cr INR/MWh",
    "description": "VII.c Battery Capital Cost Low (2045)",
    "isFormula": false
  },
  "vii_c_batt_cost_high_2047": {
    "excelCell": "VII.c!AH71",
    "excelRow": 71,
    "sheet": "VII.c",
    "unit": "Cr INR/MWh",
    "description": "VII.c Battery Capital Cost High (2047)",
    "isFormula": false
  },
  "vii_c_batt_cost_point_2047": {
    "excelCell": "VII.c!AH72",
    "excelRow": 72,
    "sheet": "VII.c",
    "unit": "Cr INR/MWh",
    "description": "VII.c Battery Capital Cost Point (2047)",
    "isFormula": false
  },
  "vii_c_batt_cost_low_2047": {
    "excelCell": "VII.c!AH73",
    "excelRow": 73,
    "sheet": "VII.c",
    "unit": "Cr INR/MWh",
    "description": "VII.c Battery Capital Cost Low (2047)",
    "isFormula": false
  },
  "vii_c_gen_gas_2021": {
    "excelCell": "VII.c!G11",
    "excelRow": 11,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Gas Power Stations (2021)",
    "isFormula": false
  },
  "vii_c_gen_gas_2022": {
    "excelCell": "VII.c!H11",
    "excelRow": 11,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Gas Power Stations (2022)",
    "isFormula": false
  },
  "vii_c_gen_gas_2023": {
    "excelCell": "VII.c!I11",
    "excelRow": 11,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Gas Power Stations (2023)",
    "isFormula": false
  },
  "vii_c_gen_gas_2030": {
    "excelCell": "VII.c!J11",
    "excelRow": 11,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Gas Power Stations (2030)",
    "isFormula": false
  },
  "vii_c_gen_gas_2035": {
    "excelCell": "VII.c!K11",
    "excelRow": 11,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Gas Power Stations (2035)",
    "isFormula": false
  },
  "vii_c_gen_gas_2040": {
    "excelCell": "VII.c!L11",
    "excelRow": 11,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Gas Power Stations (2040)",
    "isFormula": false
  },
  "vii_c_gen_gas_2045": {
    "excelCell": "VII.c!M11",
    "excelRow": 11,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Gas Power Stations (2045)",
    "isFormula": false
  },
  "vii_c_gen_gas_2047": {
    "excelCell": "VII.c!N11",
    "excelRow": 11,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Gas Power Stations (2047)",
    "isFormula": false
  },
  "vii_c_gen_gas_2050": {
    "excelCell": "VII.c!O11",
    "excelRow": 11,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Gas Power Stations (2050)",
    "isFormula": false
  },
  "vii_c_gen_gas_2055": {
    "excelCell": "VII.c!P11",
    "excelRow": 11,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Gas Power Stations (2055)",
    "isFormula": false
  },
  "vii_c_gen_gas_2060": {
    "excelCell": "VII.c!Q11",
    "excelRow": 11,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Gas Power Stations (2060)",
    "isFormula": false
  },
  "vii_c_gen_gas_2065": {
    "excelCell": "VII.c!R11",
    "excelRow": 11,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Gas Power Stations (2065)",
    "isFormula": false
  },
  "vii_c_gen_gas_2070": {
    "excelCell": "VII.c!S11",
    "excelRow": 11,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Gas Power Stations (2070)",
    "isFormula": false
  },
  "vii_c_gen_coal_2021": {
    "excelCell": "VII.c!G12",
    "excelRow": 12,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Coal Power Stations (2021)",
    "isFormula": false
  },
  "vii_c_gen_coal_2022": {
    "excelCell": "VII.c!H12",
    "excelRow": 12,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Coal Power Stations (2022)",
    "isFormula": false
  },
  "vii_c_gen_coal_2023": {
    "excelCell": "VII.c!I12",
    "excelRow": 12,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Coal Power Stations (2023)",
    "isFormula": false
  },
  "vii_c_gen_coal_2030": {
    "excelCell": "VII.c!J12",
    "excelRow": 12,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Coal Power Stations (2030)",
    "isFormula": false
  },
  "vii_c_gen_coal_2035": {
    "excelCell": "VII.c!K12",
    "excelRow": 12,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Coal Power Stations (2035)",
    "isFormula": false
  },
  "vii_c_gen_coal_2040": {
    "excelCell": "VII.c!L12",
    "excelRow": 12,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Coal Power Stations (2040)",
    "isFormula": false
  },
  "vii_c_gen_coal_2045": {
    "excelCell": "VII.c!M12",
    "excelRow": 12,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Coal Power Stations (2045)",
    "isFormula": false
  },
  "vii_c_gen_coal_2047": {
    "excelCell": "VII.c!N12",
    "excelRow": 12,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Coal Power Stations (2047)",
    "isFormula": false
  },
  "vii_c_gen_coal_2050": {
    "excelCell": "VII.c!O12",
    "excelRow": 12,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Coal Power Stations (2050)",
    "isFormula": false
  },
  "vii_c_gen_coal_2055": {
    "excelCell": "VII.c!P12",
    "excelRow": 12,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Coal Power Stations (2055)",
    "isFormula": false
  },
  "vii_c_gen_coal_2060": {
    "excelCell": "VII.c!Q12",
    "excelRow": 12,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Coal Power Stations (2060)",
    "isFormula": false
  },
  "vii_c_gen_coal_2065": {
    "excelCell": "VII.c!R12",
    "excelRow": 12,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Coal Power Stations (2065)",
    "isFormula": false
  },
  "vii_c_gen_coal_2070": {
    "excelCell": "VII.c!S12",
    "excelRow": 12,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Coal Power Stations (2070)",
    "isFormula": false
  },
  "vii_c_gen_ccs_2021": {
    "excelCell": "VII.c!G13",
    "excelRow": 13,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Carbon Capture Storage (CCS) (2021)",
    "isFormula": false
  },
  "vii_c_gen_ccs_2022": {
    "excelCell": "VII.c!H13",
    "excelRow": 13,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Carbon Capture Storage (CCS) (2022)",
    "isFormula": false
  },
  "vii_c_gen_ccs_2023": {
    "excelCell": "VII.c!I13",
    "excelRow": 13,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Carbon Capture Storage (CCS) (2023)",
    "isFormula": false
  },
  "vii_c_gen_ccs_2030": {
    "excelCell": "VII.c!J13",
    "excelRow": 13,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Carbon Capture Storage (CCS) (2030)",
    "isFormula": false
  },
  "vii_c_gen_ccs_2035": {
    "excelCell": "VII.c!K13",
    "excelRow": 13,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Carbon Capture Storage (CCS) (2035)",
    "isFormula": false
  },
  "vii_c_gen_ccs_2040": {
    "excelCell": "VII.c!L13",
    "excelRow": 13,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Carbon Capture Storage (CCS) (2040)",
    "isFormula": false
  },
  "vii_c_gen_ccs_2045": {
    "excelCell": "VII.c!M13",
    "excelRow": 13,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Carbon Capture Storage (CCS) (2045)",
    "isFormula": false
  },
  "vii_c_gen_ccs_2047": {
    "excelCell": "VII.c!N13",
    "excelRow": 13,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Carbon Capture Storage (CCS) (2047)",
    "isFormula": false
  },
  "vii_c_gen_ccs_2050": {
    "excelCell": "VII.c!O13",
    "excelRow": 13,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Carbon Capture Storage (CCS) (2050)",
    "isFormula": false
  },
  "vii_c_gen_ccs_2055": {
    "excelCell": "VII.c!P13",
    "excelRow": 13,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Carbon Capture Storage (CCS) (2055)",
    "isFormula": false
  },
  "vii_c_gen_ccs_2060": {
    "excelCell": "VII.c!Q13",
    "excelRow": 13,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Carbon Capture Storage (CCS) (2060)",
    "isFormula": false
  },
  "vii_c_gen_ccs_2065": {
    "excelCell": "VII.c!R13",
    "excelRow": 13,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Carbon Capture Storage (CCS) (2065)",
    "isFormula": false
  },
  "vii_c_gen_ccs_2070": {
    "excelCell": "VII.c!S13",
    "excelRow": 13,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Carbon Capture Storage (CCS) (2070)",
    "isFormula": false
  },
  "vii_c_gen_nuclear_2021": {
    "excelCell": "VII.c!G14",
    "excelRow": 14,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Nuclear (2021)",
    "isFormula": false
  },
  "vii_c_gen_nuclear_2022": {
    "excelCell": "VII.c!H14",
    "excelRow": 14,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Nuclear (2022)",
    "isFormula": false
  },
  "vii_c_gen_nuclear_2023": {
    "excelCell": "VII.c!I14",
    "excelRow": 14,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Nuclear (2023)",
    "isFormula": false
  },
  "vii_c_gen_nuclear_2030": {
    "excelCell": "VII.c!J14",
    "excelRow": 14,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Nuclear (2030)",
    "isFormula": false
  },
  "vii_c_gen_nuclear_2035": {
    "excelCell": "VII.c!K14",
    "excelRow": 14,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Nuclear (2035)",
    "isFormula": false
  },
  "vii_c_gen_nuclear_2040": {
    "excelCell": "VII.c!L14",
    "excelRow": 14,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Nuclear (2040)",
    "isFormula": false
  },
  "vii_c_gen_nuclear_2045": {
    "excelCell": "VII.c!M14",
    "excelRow": 14,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Nuclear (2045)",
    "isFormula": false
  },
  "vii_c_gen_nuclear_2047": {
    "excelCell": "VII.c!N14",
    "excelRow": 14,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Nuclear (2047)",
    "isFormula": false
  },
  "vii_c_gen_nuclear_2050": {
    "excelCell": "VII.c!O14",
    "excelRow": 14,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Nuclear (2050)",
    "isFormula": false
  },
  "vii_c_gen_nuclear_2055": {
    "excelCell": "VII.c!P14",
    "excelRow": 14,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Nuclear (2055)",
    "isFormula": false
  },
  "vii_c_gen_nuclear_2060": {
    "excelCell": "VII.c!Q14",
    "excelRow": 14,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Nuclear (2060)",
    "isFormula": false
  },
  "vii_c_gen_nuclear_2065": {
    "excelCell": "VII.c!R14",
    "excelRow": 14,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Nuclear (2065)",
    "isFormula": false
  },
  "vii_c_gen_nuclear_2070": {
    "excelCell": "VII.c!S14",
    "excelRow": 14,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Nuclear (2070)",
    "isFormula": false
  },
  "vii_c_gen_hydro_2021": {
    "excelCell": "VII.c!G15",
    "excelRow": 15,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Hydro Power Generation (2021)",
    "isFormula": false
  },
  "vii_c_gen_hydro_2022": {
    "excelCell": "VII.c!H15",
    "excelRow": 15,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Hydro Power Generation (2022)",
    "isFormula": false
  },
  "vii_c_gen_hydro_2023": {
    "excelCell": "VII.c!I15",
    "excelRow": 15,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Hydro Power Generation (2023)",
    "isFormula": false
  },
  "vii_c_gen_hydro_2030": {
    "excelCell": "VII.c!J15",
    "excelRow": 15,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Hydro Power Generation (2030)",
    "isFormula": false
  },
  "vii_c_gen_hydro_2035": {
    "excelCell": "VII.c!K15",
    "excelRow": 15,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Hydro Power Generation (2035)",
    "isFormula": false
  },
  "vii_c_gen_hydro_2040": {
    "excelCell": "VII.c!L15",
    "excelRow": 15,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Hydro Power Generation (2040)",
    "isFormula": false
  },
  "vii_c_gen_hydro_2045": {
    "excelCell": "VII.c!M15",
    "excelRow": 15,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Hydro Power Generation (2045)",
    "isFormula": false
  },
  "vii_c_gen_hydro_2047": {
    "excelCell": "VII.c!N15",
    "excelRow": 15,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Hydro Power Generation (2047)",
    "isFormula": false
  },
  "vii_c_gen_hydro_2050": {
    "excelCell": "VII.c!O15",
    "excelRow": 15,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Hydro Power Generation (2050)",
    "isFormula": false
  },
  "vii_c_gen_hydro_2055": {
    "excelCell": "VII.c!P15",
    "excelRow": 15,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Hydro Power Generation (2055)",
    "isFormula": false
  },
  "vii_c_gen_hydro_2060": {
    "excelCell": "VII.c!Q15",
    "excelRow": 15,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Hydro Power Generation (2060)",
    "isFormula": false
  },
  "vii_c_gen_hydro_2065": {
    "excelCell": "VII.c!R15",
    "excelRow": 15,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Hydro Power Generation (2065)",
    "isFormula": false
  },
  "vii_c_gen_hydro_2070": {
    "excelCell": "VII.c!S15",
    "excelRow": 15,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Hydro Power Generation (2070)",
    "isFormula": false
  },
  "vii_c_gen_solar_pv_2021": {
    "excelCell": "VII.c!G16",
    "excelRow": 16,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Solar PV (2021)",
    "isFormula": false
  },
  "vii_c_gen_solar_pv_2022": {
    "excelCell": "VII.c!H16",
    "excelRow": 16,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Solar PV (2022)",
    "isFormula": false
  },
  "vii_c_gen_solar_pv_2023": {
    "excelCell": "VII.c!I16",
    "excelRow": 16,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Solar PV (2023)",
    "isFormula": false
  },
  "vii_c_gen_solar_pv_2030": {
    "excelCell": "VII.c!J16",
    "excelRow": 16,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Solar PV (2030)",
    "isFormula": false
  },
  "vii_c_gen_solar_pv_2035": {
    "excelCell": "VII.c!K16",
    "excelRow": 16,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Solar PV (2035)",
    "isFormula": false
  },
  "vii_c_gen_solar_pv_2040": {
    "excelCell": "VII.c!L16",
    "excelRow": 16,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Solar PV (2040)",
    "isFormula": false
  },
  "vii_c_gen_solar_pv_2045": {
    "excelCell": "VII.c!M16",
    "excelRow": 16,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Solar PV (2045)",
    "isFormula": false
  },
  "vii_c_gen_solar_pv_2047": {
    "excelCell": "VII.c!N16",
    "excelRow": 16,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Solar PV (2047)",
    "isFormula": false
  },
  "vii_c_gen_solar_pv_2050": {
    "excelCell": "VII.c!O16",
    "excelRow": 16,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Solar PV (2050)",
    "isFormula": false
  },
  "vii_c_gen_solar_pv_2055": {
    "excelCell": "VII.c!P16",
    "excelRow": 16,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Solar PV (2055)",
    "isFormula": false
  },
  "vii_c_gen_solar_pv_2060": {
    "excelCell": "VII.c!Q16",
    "excelRow": 16,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Solar PV (2060)",
    "isFormula": false
  },
  "vii_c_gen_solar_pv_2065": {
    "excelCell": "VII.c!R16",
    "excelRow": 16,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Solar PV (2065)",
    "isFormula": false
  },
  "vii_c_gen_solar_pv_2070": {
    "excelCell": "VII.c!S16",
    "excelRow": 16,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Solar PV (2070)",
    "isFormula": false
  },
  "vii_c_gen_onshore_wind_2021": {
    "excelCell": "VII.c!G18",
    "excelRow": 18,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Onshore Wind (2021)",
    "isFormula": false
  },
  "vii_c_gen_onshore_wind_2022": {
    "excelCell": "VII.c!H18",
    "excelRow": 18,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Onshore Wind (2022)",
    "isFormula": false
  },
  "vii_c_gen_onshore_wind_2023": {
    "excelCell": "VII.c!I18",
    "excelRow": 18,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Onshore Wind (2023)",
    "isFormula": false
  },
  "vii_c_gen_onshore_wind_2030": {
    "excelCell": "VII.c!J18",
    "excelRow": 18,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Onshore Wind (2030)",
    "isFormula": false
  },
  "vii_c_gen_onshore_wind_2035": {
    "excelCell": "VII.c!K18",
    "excelRow": 18,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Onshore Wind (2035)",
    "isFormula": false
  },
  "vii_c_gen_onshore_wind_2040": {
    "excelCell": "VII.c!L18",
    "excelRow": 18,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Onshore Wind (2040)",
    "isFormula": false
  },
  "vii_c_gen_onshore_wind_2045": {
    "excelCell": "VII.c!M18",
    "excelRow": 18,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Onshore Wind (2045)",
    "isFormula": false
  },
  "vii_c_gen_onshore_wind_2047": {
    "excelCell": "VII.c!N18",
    "excelRow": 18,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Onshore Wind (2047)",
    "isFormula": false
  },
  "vii_c_gen_onshore_wind_2050": {
    "excelCell": "VII.c!O18",
    "excelRow": 18,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Onshore Wind (2050)",
    "isFormula": false
  },
  "vii_c_gen_onshore_wind_2055": {
    "excelCell": "VII.c!P18",
    "excelRow": 18,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Onshore Wind (2055)",
    "isFormula": false
  },
  "vii_c_gen_onshore_wind_2060": {
    "excelCell": "VII.c!Q18",
    "excelRow": 18,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Onshore Wind (2060)",
    "isFormula": false
  },
  "vii_c_gen_onshore_wind_2065": {
    "excelCell": "VII.c!R18",
    "excelRow": 18,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Onshore Wind (2065)",
    "isFormula": false
  },
  "vii_c_gen_onshore_wind_2070": {
    "excelCell": "VII.c!S18",
    "excelRow": 18,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Onshore Wind (2070)",
    "isFormula": false
  },
  "vii_c_gen_small_hydro_2021": {
    "excelCell": "VII.c!G20",
    "excelRow": 20,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Small Hydro (2021)",
    "isFormula": false
  },
  "vii_c_gen_small_hydro_2022": {
    "excelCell": "VII.c!H20",
    "excelRow": 20,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Small Hydro (2022)",
    "isFormula": false
  },
  "vii_c_gen_small_hydro_2023": {
    "excelCell": "VII.c!I20",
    "excelRow": 20,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Small Hydro (2023)",
    "isFormula": false
  },
  "vii_c_gen_small_hydro_2030": {
    "excelCell": "VII.c!J20",
    "excelRow": 20,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Small Hydro (2030)",
    "isFormula": false
  },
  "vii_c_gen_small_hydro_2035": {
    "excelCell": "VII.c!K20",
    "excelRow": 20,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Small Hydro (2035)",
    "isFormula": false
  },
  "vii_c_gen_small_hydro_2040": {
    "excelCell": "VII.c!L20",
    "excelRow": 20,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Small Hydro (2040)",
    "isFormula": false
  },
  "vii_c_gen_small_hydro_2045": {
    "excelCell": "VII.c!M20",
    "excelRow": 20,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Small Hydro (2045)",
    "isFormula": false
  },
  "vii_c_gen_small_hydro_2047": {
    "excelCell": "VII.c!N20",
    "excelRow": 20,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Small Hydro (2047)",
    "isFormula": false
  },
  "vii_c_gen_small_hydro_2050": {
    "excelCell": "VII.c!O20",
    "excelRow": 20,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Small Hydro (2050)",
    "isFormula": false
  },
  "vii_c_gen_small_hydro_2055": {
    "excelCell": "VII.c!P20",
    "excelRow": 20,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Small Hydro (2055)",
    "isFormula": false
  },
  "vii_c_gen_small_hydro_2060": {
    "excelCell": "VII.c!Q20",
    "excelRow": 20,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Small Hydro (2060)",
    "isFormula": false
  },
  "vii_c_gen_small_hydro_2065": {
    "excelCell": "VII.c!R20",
    "excelRow": 20,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Small Hydro (2065)",
    "isFormula": false
  },
  "vii_c_gen_small_hydro_2070": {
    "excelCell": "VII.c!S20",
    "excelRow": 20,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Small Hydro (2070)",
    "isFormula": false
  },
  "vii_c_gen_dist_solar_2021": {
    "excelCell": "VII.c!G21",
    "excelRow": 21,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Distributed Solar PV (2021)",
    "isFormula": false
  },
  "vii_c_gen_dist_solar_2022": {
    "excelCell": "VII.c!H21",
    "excelRow": 21,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Distributed Solar PV (2022)",
    "isFormula": false
  },
  "vii_c_gen_dist_solar_2023": {
    "excelCell": "VII.c!I21",
    "excelRow": 21,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Distributed Solar PV (2023)",
    "isFormula": false
  },
  "vii_c_gen_dist_solar_2030": {
    "excelCell": "VII.c!J21",
    "excelRow": 21,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Distributed Solar PV (2030)",
    "isFormula": false
  },
  "vii_c_gen_dist_solar_2035": {
    "excelCell": "VII.c!K21",
    "excelRow": 21,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Distributed Solar PV (2035)",
    "isFormula": false
  },
  "vii_c_gen_dist_solar_2040": {
    "excelCell": "VII.c!L21",
    "excelRow": 21,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Distributed Solar PV (2040)",
    "isFormula": false
  },
  "vii_c_gen_dist_solar_2045": {
    "excelCell": "VII.c!M21",
    "excelRow": 21,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Distributed Solar PV (2045)",
    "isFormula": false
  },
  "vii_c_gen_dist_solar_2047": {
    "excelCell": "VII.c!N21",
    "excelRow": 21,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Distributed Solar PV (2047)",
    "isFormula": false
  },
  "vii_c_gen_dist_solar_2050": {
    "excelCell": "VII.c!O21",
    "excelRow": 21,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Distributed Solar PV (2050)",
    "isFormula": false
  },
  "vii_c_gen_dist_solar_2055": {
    "excelCell": "VII.c!P21",
    "excelRow": 21,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Distributed Solar PV (2055)",
    "isFormula": false
  },
  "vii_c_gen_dist_solar_2060": {
    "excelCell": "VII.c!Q21",
    "excelRow": 21,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Distributed Solar PV (2060)",
    "isFormula": false
  },
  "vii_c_gen_dist_solar_2065": {
    "excelCell": "VII.c!R21",
    "excelRow": 21,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Distributed Solar PV (2065)",
    "isFormula": false
  },
  "vii_c_gen_dist_solar_2070": {
    "excelCell": "VII.c!S21",
    "excelRow": 21,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Distributed Solar PV (2070)",
    "isFormula": false
  },
  "vii_c_gen_biomass_2021": {
    "excelCell": "VII.c!G22",
    "excelRow": 22,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Biomass Based Electricity (2021)",
    "isFormula": false
  },
  "vii_c_gen_biomass_2022": {
    "excelCell": "VII.c!H22",
    "excelRow": 22,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Biomass Based Electricity (2022)",
    "isFormula": false
  },
  "vii_c_gen_biomass_2023": {
    "excelCell": "VII.c!I22",
    "excelRow": 22,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Biomass Based Electricity (2023)",
    "isFormula": false
  },
  "vii_c_gen_biomass_2030": {
    "excelCell": "VII.c!J22",
    "excelRow": 22,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Biomass Based Electricity (2030)",
    "isFormula": false
  },
  "vii_c_gen_biomass_2035": {
    "excelCell": "VII.c!K22",
    "excelRow": 22,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Biomass Based Electricity (2035)",
    "isFormula": false
  },
  "vii_c_gen_biomass_2040": {
    "excelCell": "VII.c!L22",
    "excelRow": 22,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Biomass Based Electricity (2040)",
    "isFormula": false
  },
  "vii_c_gen_biomass_2045": {
    "excelCell": "VII.c!M22",
    "excelRow": 22,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Biomass Based Electricity (2045)",
    "isFormula": false
  },
  "vii_c_gen_biomass_2047": {
    "excelCell": "VII.c!N22",
    "excelRow": 22,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Biomass Based Electricity (2047)",
    "isFormula": false
  },
  "vii_c_gen_biomass_2050": {
    "excelCell": "VII.c!O22",
    "excelRow": 22,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Biomass Based Electricity (2050)",
    "isFormula": false
  },
  "vii_c_gen_biomass_2055": {
    "excelCell": "VII.c!P22",
    "excelRow": 22,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Biomass Based Electricity (2055)",
    "isFormula": false
  },
  "vii_c_gen_biomass_2060": {
    "excelCell": "VII.c!Q22",
    "excelRow": 22,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Biomass Based Electricity (2060)",
    "isFormula": false
  },
  "vii_c_gen_biomass_2065": {
    "excelCell": "VII.c!R22",
    "excelRow": 22,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Biomass Based Electricity (2065)",
    "isFormula": false
  },
  "vii_c_gen_biomass_2070": {
    "excelCell": "VII.c!S22",
    "excelRow": 22,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Biomass Based Electricity (2070)",
    "isFormula": false
  },
  "vii_c_gen_waste_2021": {
    "excelCell": "VII.c!G23",
    "excelRow": 23,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Waste to Electricity (2021)",
    "isFormula": false
  },
  "vii_c_gen_waste_2022": {
    "excelCell": "VII.c!H23",
    "excelRow": 23,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Waste to Electricity (2022)",
    "isFormula": false
  },
  "vii_c_gen_waste_2023": {
    "excelCell": "VII.c!I23",
    "excelRow": 23,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Waste to Electricity (2023)",
    "isFormula": false
  },
  "vii_c_gen_waste_2030": {
    "excelCell": "VII.c!J23",
    "excelRow": 23,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Waste to Electricity (2030)",
    "isFormula": false
  },
  "vii_c_gen_waste_2035": {
    "excelCell": "VII.c!K23",
    "excelRow": 23,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Waste to Electricity (2035)",
    "isFormula": false
  },
  "vii_c_gen_waste_2040": {
    "excelCell": "VII.c!L23",
    "excelRow": 23,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Waste to Electricity (2040)",
    "isFormula": false
  },
  "vii_c_gen_waste_2045": {
    "excelCell": "VII.c!M23",
    "excelRow": 23,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Waste to Electricity (2045)",
    "isFormula": false
  },
  "vii_c_gen_waste_2047": {
    "excelCell": "VII.c!N23",
    "excelRow": 23,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Waste to Electricity (2047)",
    "isFormula": false
  },
  "vii_c_gen_waste_2050": {
    "excelCell": "VII.c!O23",
    "excelRow": 23,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Waste to Electricity (2050)",
    "isFormula": false
  },
  "vii_c_gen_waste_2055": {
    "excelCell": "VII.c!P23",
    "excelRow": 23,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Waste to Electricity (2055)",
    "isFormula": false
  },
  "vii_c_gen_waste_2060": {
    "excelCell": "VII.c!Q23",
    "excelRow": 23,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Waste to Electricity (2060)",
    "isFormula": false
  },
  "vii_c_gen_waste_2065": {
    "excelCell": "VII.c!R23",
    "excelRow": 23,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Waste to Electricity (2065)",
    "isFormula": false
  },
  "vii_c_gen_waste_2070": {
    "excelCell": "VII.c!S23",
    "excelRow": 23,
    "sheet": "VII.c",
    "unit": "TWh",
    "description": "VII.c Generation Mix Waste to Electricity (2070)",
    "isFormula": false
  }
};
