/**
 * Baseline data and configuration for Sheet VIII: Green Hydrogen
 * Extracted directly from MHSEC_copy.xlsx sheet "VIII" (sheet41.xml)
 * All milestone years (2021..2070) supported.
 * Formula-calculated cells strictly removed per user request.
 */

export const HYDROGEN_YEARS = [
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

export const HYDROGEN_TRAJECTORY_YEARS = [
  "2022",
  "2030",
  "2035",
  "2040",
  "2045",
  "2047"
];

export const HYDROGEN_TRAJECTORIES = [
  { id: "level_1", label: "Level 1", name: "Trajectory 1", desc: "Conservative adoption scenario" },
  { id: "level_2", label: "Level 2", name: "Trajectory 2", desc: "Moderate transition scenario" },
  { id: "level_3", label: "Level 3", name: "Trajectory 3", desc: "Ambitious decarbonization scenario" },
  { id: "level_4", label: "Level 4", name: "Trajectory 4", desc: "Aggressive net-zero scenario" },
  { id: "user", label: "User Input", name: "User Input", desc: "Custom user-defined adoption scenario" }
];

export const HYDROGEN_COST_LEVELS = [
  { id: "low", label: "Low estimate" },
  { id: "point", label: "Point estimate" },
  { id: "high", label: "High estimate" }
];

export const INITIAL_HYDROGEN_VALUES = {
  "viii_green_h2_demand_twh_2021": "0.000003",
  "viii_green_h2_demand_twh_2022": "0.000003",
  "viii_green_h2_demand_twh_2023": "0.252045",
  "viii_green_h2_demand_twh_2030": "2.95119",
  "viii_green_h2_demand_twh_2035": "5.258751",
  "viii_green_h2_demand_twh_2040": "7.976692",
  "viii_green_h2_demand_twh_2045": "11.053878",
  "viii_green_h2_demand_twh_2047": "12.422475",
  "viii_green_h2_demand_twh_2050": "17.938033",
  "viii_green_h2_demand_twh_2055": "29.459401",
  "viii_green_h2_demand_twh_2060": "44.627564",
  "viii_green_h2_demand_twh_2065": "64.490821",
  "viii_green_h2_demand_twh_2070": "90.379951",
  "viii_green_h2_demand_mt_2021": "0",
  "viii_green_h2_demand_mt_2022": "0",
  "viii_green_h2_demand_mt_2023": "0.007555",
  "viii_green_h2_demand_mt_2030": "0.088462",
  "viii_green_h2_demand_mt_2035": "0.157631",
  "viii_green_h2_demand_mt_2040": "0.239101",
  "viii_green_h2_demand_mt_2045": "0.33134",
  "viii_green_h2_demand_mt_2047": "0.372364",
  "viii_green_h2_demand_mt_2050": "0.537693",
  "viii_green_h2_demand_mt_2055": "0.883046",
  "viii_green_h2_demand_mt_2060": "1.337712",
  "viii_green_h2_demand_mt_2065": "1.933114",
  "viii_green_h2_demand_mt_2070": "2.709141",
  "viii_green_h2_export_mt_2021": "0",
  "viii_green_h2_export_mt_2022": "0",
  "viii_green_h2_export_mt_2023": "0",
  "viii_green_h2_export_mt_2030": "0",
  "viii_green_h2_export_mt_2035": "0",
  "viii_green_h2_export_mt_2040": "0",
  "viii_green_h2_export_mt_2045": "0",
  "viii_green_h2_export_mt_2047": "0",
  "viii_green_h2_export_mt_2050": "0",
  "viii_green_h2_export_mt_2055": "0",
  "viii_green_h2_export_mt_2060": "0",
  "viii_green_h2_export_mt_2065": "0",
  "viii_green_h2_export_mt_2070": "0",
  "viii_grey_h2_demand_twh_2021": "59.696677",
  "viii_grey_h2_demand_twh_2022": "58.354157",
  "viii_grey_h2_demand_twh_2023": "60.622484",
  "viii_grey_h2_demand_twh_2030": "65.140204",
  "viii_grey_h2_demand_twh_2035": "64.234984",
  "viii_grey_h2_demand_twh_2040": "58.588726",
  "viii_grey_h2_demand_twh_2045": "52.660966",
  "viii_grey_h2_demand_twh_2047": "50.282041",
  "viii_grey_h2_demand_twh_2050": "46.887892",
  "viii_grey_h2_demand_twh_2055": "41.700294",
  "viii_grey_h2_demand_twh_2060": "36.431675",
  "viii_grey_h2_demand_twh_2065": "31.049381",
  "viii_grey_h2_demand_twh_2070": "25.483149",
  "viii_grey_h2_demand_mt_2021": "1.789409",
  "viii_grey_h2_demand_mt_2022": "1.749167",
  "viii_grey_h2_demand_mt_2023": "1.81716",
  "viii_grey_h2_demand_mt_2030": "1.952579",
  "viii_grey_h2_demand_mt_2035": "1.925445",
  "viii_grey_h2_demand_mt_2040": "1.756198",
  "viii_grey_h2_demand_mt_2045": "1.578514",
  "viii_grey_h2_demand_mt_2047": "1.507205",
  "viii_grey_h2_demand_mt_2050": "1.405466",
  "viii_grey_h2_demand_mt_2055": "1.249967",
  "viii_grey_h2_demand_mt_2060": "1.09204",
  "viii_grey_h2_demand_mt_2065": "0.930706",
  "viii_grey_h2_demand_mt_2070": "0.763858",
  "viii_smr_efficiency_2021": "0.710005",
  "viii_smr_efficiency_2022": "0.710005",
  "viii_smr_efficiency_2023": "0.710005",
  "viii_smr_efficiency_2030": "0.710005",
  "viii_smr_efficiency_2035": "0.710005",
  "viii_smr_efficiency_2040": "0.710005",
  "viii_smr_efficiency_2045": "0.710005",
  "viii_smr_efficiency_2047": "0.710005",
  "viii_smr_efficiency_2050": "0.710005",
  "viii_smr_efficiency_2055": "0.710005",
  "viii_smr_efficiency_2060": "0.710005",
  "viii_smr_efficiency_2065": "0.710005",
  "viii_smr_efficiency_2070": "0.710005",
  "viii_smr_share_elec_2021": "0.024",
  "viii_smr_share_elec_2022": "0.024",
  "viii_smr_share_elec_2023": "0.024",
  "viii_smr_share_elec_2030": "0.024",
  "viii_smr_share_elec_2035": "0.024",
  "viii_smr_share_elec_2040": "0.024",
  "viii_smr_share_elec_2045": "0.024",
  "viii_smr_share_elec_2047": "0.024",
  "viii_smr_share_elec_2050": "0.024",
  "viii_smr_share_elec_2055": "0.024",
  "viii_smr_share_elec_2060": "0.024",
  "viii_smr_share_elec_2065": "0.024",
  "viii_smr_share_elec_2070": "0.024",
  "viii_smr_share_gas_2021": "0.976",
  "viii_smr_share_gas_2022": "0.976",
  "viii_smr_share_gas_2023": "0.976",
  "viii_smr_share_gas_2030": "0.976",
  "viii_smr_share_gas_2035": "0.976",
  "viii_smr_share_gas_2040": "0.976",
  "viii_smr_share_gas_2045": "0.976",
  "viii_smr_share_gas_2047": "0.976",
  "viii_smr_share_gas_2050": "0.976",
  "viii_smr_share_gas_2055": "0.976",
  "viii_smr_share_gas_2060": "0.976",
  "viii_smr_share_gas_2065": "0.976",
  "viii_smr_share_gas_2070": "0.976",
  "viii_smr_land_req_2021": "0",
  "viii_smr_land_req_2022": "45",
  "viii_smr_land_req_2023": "45",
  "viii_smr_land_req_2030": "45",
  "viii_smr_land_req_2035": "45",
  "viii_smr_land_req_2040": "45",
  "viii_smr_land_req_2045": "45",
  "viii_smr_land_req_2047": "45",
  "viii_smr_land_req_2050": "45",
  "viii_smr_land_req_2055": "45",
  "viii_smr_land_req_2060": "45",
  "viii_smr_land_req_2065": "45",
  "viii_smr_land_req_2070": "45",
  "viii_smr_water_req_2021": "0",
  "viii_smr_water_req_2022": "25",
  "viii_smr_water_req_2023": "25",
  "viii_smr_water_req_2030": "25",
  "viii_smr_water_req_2035": "25",
  "viii_smr_water_req_2040": "25",
  "viii_smr_water_req_2045": "25",
  "viii_smr_water_req_2047": "25",
  "viii_smr_water_req_2050": "25",
  "viii_smr_water_req_2055": "25",
  "viii_smr_water_req_2060": "25",
  "viii_smr_water_req_2065": "25",
  "viii_smr_water_req_2070": "25",
  "viii_electrolyzer_util_2021": "0.55",
  "viii_electrolyzer_util_2022": "0.55",
  "viii_electrolyzer_util_2023": "0.55",
  "viii_electrolyzer_util_2030": "0.55",
  "viii_electrolyzer_util_2035": "0.55",
  "viii_electrolyzer_util_2040": "0.55",
  "viii_electrolyzer_util_2045": "0.55",
  "viii_electrolyzer_util_2047": "0.55",
  "viii_electrolyzer_util_2050": "0.55",
  "viii_electrolyzer_util_2055": "0.55",
  "viii_electrolyzer_util_2060": "0.55",
  "viii_electrolyzer_util_2065": "0.55",
  "viii_electrolyzer_util_2070": "0.55",
  "viii_electrolyzer_eff_2021": "0.6",
  "viii_electrolyzer_eff_2022": "0.6",
  "viii_electrolyzer_eff_2023": "0.6",
  "viii_electrolyzer_eff_2030": "0.6",
  "viii_electrolyzer_eff_2035": "0.6",
  "viii_electrolyzer_eff_2040": "0.6",
  "viii_electrolyzer_eff_2045": "0.6",
  "viii_electrolyzer_eff_2047": "0.6",
  "viii_electrolyzer_eff_2050": "0.6",
  "viii_electrolyzer_eff_2055": "0.6",
  "viii_electrolyzer_eff_2060": "0.6",
  "viii_electrolyzer_eff_2065": "0.6",
  "viii_electrolyzer_eff_2070": "0.6",
  "viii_compressor_energy_2021": "1",
  "viii_compressor_energy_2022": "1",
  "viii_compressor_energy_2023": "1",
  "viii_compressor_energy_2030": "1",
  "viii_compressor_energy_2035": "1",
  "viii_compressor_energy_2040": "1",
  "viii_compressor_energy_2045": "1",
  "viii_compressor_energy_2047": "1",
  "viii_compressor_energy_2050": "1",
  "viii_compressor_energy_2055": "1",
  "viii_compressor_energy_2060": "1",
  "viii_compressor_energy_2065": "1",
  "viii_compressor_energy_2070": "1",
  "viii_share_pv_2021": "0.5",
  "viii_share_pv_2022": "0.5",
  "viii_share_pv_2023": "0.5",
  "viii_share_pv_2030": "0.5",
  "viii_share_pv_2035": "0.5",
  "viii_share_pv_2040": "0.5",
  "viii_share_pv_2045": "0.5",
  "viii_share_pv_2047": "0.5",
  "viii_share_pv_2050": "0.5",
  "viii_share_pv_2055": "0.5",
  "viii_share_pv_2060": "0.5",
  "viii_share_pv_2065": "0.5",
  "viii_share_pv_2070": "0.5",
  "viii_share_wind_2021": "0.25",
  "viii_share_wind_2022": "0.25",
  "viii_share_wind_2023": "0.25",
  "viii_share_wind_2030": "0.25",
  "viii_share_wind_2035": "0.25",
  "viii_share_wind_2040": "0.25",
  "viii_share_wind_2045": "0.25",
  "viii_share_wind_2047": "0.25",
  "viii_share_wind_2050": "0.25",
  "viii_share_wind_2055": "0.25",
  "viii_share_wind_2060": "0.25",
  "viii_share_wind_2065": "0.25",
  "viii_share_wind_2070": "0.25",
  "viii_share_hybrid_2021": "0.25",
  "viii_share_hybrid_2022": "0.25",
  "viii_share_hybrid_2023": "0.25",
  "viii_share_hybrid_2030": "0.25",
  "viii_share_hybrid_2035": "0.25",
  "viii_share_hybrid_2040": "0.25",
  "viii_share_hybrid_2045": "0.25",
  "viii_share_hybrid_2047": "0.25",
  "viii_share_hybrid_2050": "0.25",
  "viii_share_hybrid_2055": "0.25",
  "viii_share_hybrid_2060": "0.25",
  "viii_share_hybrid_2065": "0.25",
  "viii_share_hybrid_2070": "0.25",
  "viii_cf_pv_2021": "0.23",
  "viii_cf_pv_2022": "0.23",
  "viii_cf_pv_2023": "0.23",
  "viii_cf_pv_2030": "0.232979",
  "viii_cf_pv_2035": "0.235106",
  "viii_cf_pv_2040": "0.237234",
  "viii_cf_pv_2045": "0.239362",
  "viii_cf_pv_2047": "0.240213",
  "viii_cf_pv_2050": "0.241489",
  "viii_cf_pv_2055": "0.243617",
  "viii_cf_pv_2060": "0.245745",
  "viii_cf_pv_2065": "0.247872",
  "viii_cf_pv_2070": "0.25",
  "viii_cf_wind_2021": "0.3",
  "viii_cf_wind_2022": "0.3",
  "viii_cf_wind_2023": "0.3",
  "viii_cf_wind_2030": "0.314894",
  "viii_cf_wind_2035": "0.325532",
  "viii_cf_wind_2040": "0.33617",
  "viii_cf_wind_2045": "0.346809",
  "viii_cf_wind_2047": "0.351064",
  "viii_cf_wind_2050": "0.357447",
  "viii_cf_wind_2055": "0.368085",
  "viii_cf_wind_2060": "0.378723",
  "viii_cf_wind_2065": "0.389362",
  "viii_cf_wind_2070": "0.4",
  "viii_cf_hybrid_2021": "0.25665",
  "viii_cf_hybrid_2022": "0.25665",
  "viii_cf_hybrid_2023": "0.25665",
  "viii_cf_hybrid_2030": "0.264165",
  "viii_cf_hybrid_2035": "0.269532",
  "viii_cf_hybrid_2040": "0.2749",
  "viii_cf_hybrid_2045": "0.280268",
  "viii_cf_hybrid_2047": "0.282415",
  "viii_cf_hybrid_2050": "0.285636",
  "viii_cf_hybrid_2055": "0.291003",
  "viii_cf_hybrid_2060": "0.296371",
  "viii_cf_hybrid_2065": "0.301739",
  "viii_cf_hybrid_2070": "0.307107",
  "viii_hybrid_solar_share_2021": "0.61",
  "viii_hybrid_solar_share_2022": "0.61",
  "viii_hybrid_solar_share_2023": "0.61",
  "viii_hybrid_solar_share_2030": "0.61",
  "viii_hybrid_solar_share_2035": "0.61",
  "viii_hybrid_solar_share_2040": "0.61",
  "viii_hybrid_solar_share_2045": "0.61",
  "viii_hybrid_solar_share_2047": "0.61",
  "viii_hybrid_solar_share_2050": "0.61",
  "viii_hybrid_solar_share_2055": "0.61",
  "viii_hybrid_solar_share_2060": "0.61",
  "viii_hybrid_solar_share_2065": "0.61",
  "viii_hybrid_solar_share_2070": "0.61",
  "viii_hybrid_wind_share_2021": "0.375",
  "viii_hybrid_wind_share_2022": "0.375",
  "viii_hybrid_wind_share_2023": "0.375",
  "viii_hybrid_wind_share_2030": "0.375",
  "viii_hybrid_wind_share_2035": "0.375",
  "viii_hybrid_wind_share_2040": "0.375",
  "viii_hybrid_wind_share_2045": "0.375",
  "viii_hybrid_wind_share_2047": "0.375",
  "viii_hybrid_wind_share_2050": "0.375",
  "viii_hybrid_wind_share_2055": "0.375",
  "viii_hybrid_wind_share_2060": "0.375",
  "viii_hybrid_wind_share_2065": "0.375",
  "viii_hybrid_wind_share_2070": "0.375",
  "viii_hybrid_storage_share_2021": "0.015",
  "viii_hybrid_storage_share_2022": "0.015",
  "viii_hybrid_storage_share_2023": "0.015",
  "viii_hybrid_storage_share_2030": "0.015",
  "viii_hybrid_storage_share_2035": "0.015",
  "viii_hybrid_storage_share_2040": "0.015",
  "viii_hybrid_storage_share_2045": "0.015",
  "viii_hybrid_storage_share_2047": "0.015",
  "viii_hybrid_storage_share_2050": "0.015",
  "viii_hybrid_storage_share_2055": "0.015",
  "viii_hybrid_storage_share_2060": "0.015",
  "viii_hybrid_storage_share_2065": "0.015",
  "viii_hybrid_storage_share_2070": "0.015",
  "viii_prod_cost_low_rtc_2021": "1142.048293",
  "viii_prod_cost_low_rtc_2022": "1109.450458",
  "viii_prod_cost_low_rtc_2023": "1076.852623",
  "viii_prod_cost_low_rtc_2030": "848.667777",
  "viii_prod_cost_low_rtc_2035": "740.757702",
  "viii_prod_cost_low_rtc_2040": "665.445462",
  "viii_prod_cost_low_rtc_2045": "590.133222",
  "viii_prod_cost_low_rtc_2047": "560.008326",
  "viii_prod_cost_low_rtc_2050": "514.820983",
  "viii_prod_cost_low_rtc_2055": "439.508743",
  "viii_prod_cost_low_rtc_2060": "364.196503",
  "viii_prod_cost_low_rtc_2065": "288.884263",
  "viii_prod_cost_low_rtc_2070": "213.572023",
  "viii_prod_cost_low_pv_2021": "1034.138218",
  "viii_prod_cost_low_pv_2022": "966.694421",
  "viii_prod_cost_low_pv_2023": "899.250624",
  "viii_prod_cost_low_pv_2030": "427.144047",
  "viii_prod_cost_low_pv_2035": "327.102415",
  "viii_prod_cost_low_pv_2040": "294.50458",
  "viii_prod_cost_low_pv_2045": "261.906744",
  "viii_prod_cost_low_pv_2047": "248.86761",
  "viii_prod_cost_low_pv_2050": "229.308909",
  "viii_prod_cost_low_pv_2055": "196.711074",
  "viii_prod_cost_low_pv_2060": "164.113239",
  "viii_prod_cost_low_pv_2065": "131.515404",
  "viii_prod_cost_low_pv_2070": "98.917569",
  "viii_prod_cost_low_wind_2021": "1146.544546",
  "viii_prod_cost_low_wind_2022": "1083.597002",
  "viii_prod_cost_low_wind_2023": "1020.649459",
  "viii_prod_cost_low_wind_2030": "580.016653",
  "viii_prod_cost_low_wind_2035": "484.471274",
  "viii_prod_cost_low_wind_2040": "451.873439",
  "viii_prod_cost_low_wind_2045": "419.275604",
  "viii_prod_cost_low_wind_2047": "406.23647",
  "viii_prod_cost_low_wind_2050": "386.677769",
  "viii_prod_cost_low_wind_2055": "354.079933",
  "viii_prod_cost_low_wind_2060": "321.482098",
  "viii_prod_cost_low_wind_2065": "288.884263",
  "viii_prod_cost_low_wind_2070": "256.286428",
  "viii_prod_cost_point_rtc_2021": "1142.048293",
  "viii_prod_cost_point_rtc_2022": "1109.450458",
  "viii_prod_cost_point_rtc_2023": "1076.852623",
  "viii_prod_cost_point_rtc_2030": "848.667777",
  "viii_prod_cost_point_rtc_2035": "757.618651",
  "viii_prod_cost_point_rtc_2040": "699.167361",
  "viii_prod_cost_point_rtc_2045": "640.71607",
  "viii_prod_cost_point_rtc_2047": "617.335554",
  "viii_prod_cost_point_rtc_2050": "582.264779",
  "viii_prod_cost_point_rtc_2055": "523.813489",
  "viii_prod_cost_point_rtc_2060": "465.362198",
  "viii_prod_cost_point_rtc_2065": "406.910908",
  "viii_prod_cost_point_rtc_2070": "348.459617",
  "viii_prod_cost_point_pv_2021": "1034.138218",
  "viii_prod_cost_point_pv_2022": "971.190674",
  "viii_prod_cost_point_pv_2023": "908.243131",
  "viii_prod_cost_point_pv_2030": "467.610325",
  "viii_prod_cost_point_pv_2035": "368.692756",
  "viii_prod_cost_point_pv_2040": "332.722731",
  "viii_prod_cost_point_pv_2045": "296.752706",
  "viii_prod_cost_point_pv_2047": "282.364696",
  "viii_prod_cost_point_pv_2050": "260.782681",
  "viii_prod_cost_point_pv_2055": "224.812656",
  "viii_prod_cost_point_pv_2060": "188.842631",
  "viii_prod_cost_point_pv_2065": "152.872606",
  "viii_prod_cost_point_pv_2070": "116.902581",
  "viii_prod_cost_point_wind_2021": "1146.544546",
  "viii_prod_cost_point_wind_2022": "1088.093256",
  "viii_prod_cost_point_wind_2023": "1029.641965",
  "viii_prod_cost_point_wind_2030": "620.482931",
  "viii_prod_cost_point_wind_2035": "526.061615",
  "viii_prod_cost_point_wind_2040": "490.09159",
  "viii_prod_cost_point_wind_2045": "454.121565",
  "viii_prod_cost_point_wind_2047": "439.733555",
  "viii_prod_cost_point_wind_2050": "418.15154",
  "viii_prod_cost_point_wind_2055": "382.181515",
  "viii_prod_cost_point_wind_2060": "346.21149",
  "viii_prod_cost_point_wind_2065": "310.241465",
  "viii_prod_cost_point_wind_2070": "274.27144",
  "viii_prod_cost_high_rtc_2021": "1142.048293",
  "viii_prod_cost_high_rtc_2022": "1109.450458",
  "viii_prod_cost_high_rtc_2023": "1076.852623",
  "viii_prod_cost_high_rtc_2030": "848.667777",
  "viii_prod_cost_high_rtc_2035": "774.4796",
  "viii_prod_cost_high_rtc_2040": "732.889259",
  "viii_prod_cost_high_rtc_2045": "691.298918",
  "viii_prod_cost_high_rtc_2047": "674.662781",
  "viii_prod_cost_high_rtc_2050": "649.708576",
  "viii_prod_cost_high_rtc_2055": "608.118235",
  "viii_prod_cost_high_rtc_2060": "566.527893",
  "viii_prod_cost_high_rtc_2065": "524.937552",
  "viii_prod_cost_high_rtc_2070": "483.347211",
  "viii_prod_cost_high_pv_2021": "1034.138218",
  "viii_prod_cost_high_pv_2022": "975.686928",
  "viii_prod_cost_high_pv_2023": "917.235637",
  "viii_prod_cost_high_pv_2030": "508.076603",
  "viii_prod_cost_high_pv_2035": "410.283097",
  "viii_prod_cost_high_pv_2040": "370.940883",
  "viii_prod_cost_high_pv_2045": "331.598668",
  "viii_prod_cost_high_pv_2047": "315.861782",
  "viii_prod_cost_high_pv_2050": "292.256453",
  "viii_prod_cost_high_pv_2055": "252.914238",
  "viii_prod_cost_high_pv_2060": "213.572023",
  "viii_prod_cost_high_pv_2065": "174.229808",
  "viii_prod_cost_high_pv_2070": "134.887594",
  "viii_prod_cost_high_wind_2021": "1146.544546",
  "viii_prod_cost_high_wind_2022": "1092.589509",
  "viii_prod_cost_high_wind_2023": "1038.634471",
  "viii_prod_cost_high_wind_2030": "660.949209",
  "viii_prod_cost_high_wind_2035": "567.651957",
  "viii_prod_cost_high_wind_2040": "528.309742",
  "viii_prod_cost_high_wind_2045": "488.967527",
  "viii_prod_cost_high_wind_2047": "473.230641",
  "viii_prod_cost_high_wind_2050": "449.625312",
  "viii_prod_cost_high_wind_2055": "410.283097",
  "viii_prod_cost_high_wind_2060": "370.940883",
  "viii_prod_cost_high_wind_2065": "331.598668",
  "viii_prod_cost_high_wind_2070": "292.256453",
  "viii_capex_pv_low_2021": "4100",
  "viii_capex_pv_low_2022": "3420",
  "viii_capex_pv_low_2023": "3150",
  "viii_capex_pv_low_2030": "2880",
  "viii_capex_pv_low_2035": "2610",
  "viii_capex_pv_low_2040": "2205",
  "viii_capex_pv_low_2045": "1800",
  "viii_capex_pv_low_2047": "1665",
  "viii_capex_pv_low_2050": "1530",
  "viii_capex_pv_low_2055": "1530",
  "viii_capex_pv_low_2060": "1530",
  "viii_capex_pv_low_2065": "1530",
  "viii_capex_pv_low_2070": "1530",
  "viii_capex_pv_point_2021": "4100",
  "viii_capex_pv_point_2022": "3800",
  "viii_capex_pv_point_2023": "3500",
  "viii_capex_pv_point_2030": "3200",
  "viii_capex_pv_point_2035": "2900",
  "viii_capex_pv_point_2040": "2450",
  "viii_capex_pv_point_2045": "2000",
  "viii_capex_pv_point_2047": "1850",
  "viii_capex_pv_point_2050": "1700",
  "viii_capex_pv_point_2055": "1700",
  "viii_capex_pv_point_2060": "1700",
  "viii_capex_pv_point_2065": "1700",
  "viii_capex_pv_point_2070": "1700",
  "viii_capex_pv_high_2021": "4100",
  "viii_capex_pv_high_2022": "4180",
  "viii_capex_pv_high_2023": "3850",
  "viii_capex_pv_high_2030": "3520",
  "viii_capex_pv_high_2035": "3190",
  "viii_capex_pv_high_2040": "2695",
  "viii_capex_pv_high_2045": "2200",
  "viii_capex_pv_high_2047": "2035",
  "viii_capex_pv_high_2050": "1870",
  "viii_capex_pv_high_2055": "1870",
  "viii_capex_pv_high_2060": "1870",
  "viii_capex_pv_high_2065": "1870",
  "viii_capex_pv_high_2070": "1870",
  "viii_opex_pv_low_2021": "35",
  "viii_opex_pv_low_2022": "29.25",
  "viii_opex_pv_low_2023": "27",
  "viii_opex_pv_low_2030": "24.75",
  "viii_opex_pv_low_2035": "22.5",
  "viii_opex_pv_low_2040": "18.9",
  "viii_opex_pv_low_2045": "15.3",
  "viii_opex_pv_low_2047": "14.4",
  "viii_opex_pv_low_2050": "13.5",
  "viii_opex_pv_low_2055": "13.5",
  "viii_opex_pv_low_2060": "13.5",
  "viii_opex_pv_low_2065": "13.5",
  "viii_opex_pv_low_2070": "13.5",
  "viii_opex_pv_point_2021": "35",
  "viii_opex_pv_point_2022": "32.5",
  "viii_opex_pv_point_2023": "30",
  "viii_opex_pv_point_2030": "27.5",
  "viii_opex_pv_point_2035": "25",
  "viii_opex_pv_point_2040": "21",
  "viii_opex_pv_point_2045": "17",
  "viii_opex_pv_point_2047": "16",
  "viii_opex_pv_point_2050": "15",
  "viii_opex_pv_point_2055": "15",
  "viii_opex_pv_point_2060": "15",
  "viii_opex_pv_point_2065": "15",
  "viii_opex_pv_point_2070": "15",
  "viii_opex_pv_high_2021": "35",
  "viii_opex_pv_high_2022": "35.75",
  "viii_opex_pv_high_2023": "33",
  "viii_opex_pv_high_2030": "30.25",
  "viii_opex_pv_high_2035": "27.5",
  "viii_opex_pv_high_2040": "23.1",
  "viii_opex_pv_high_2045": "18.7",
  "viii_opex_pv_high_2047": "17.6",
  "viii_opex_pv_high_2050": "16.5",
  "viii_opex_pv_high_2055": "16.5",
  "viii_opex_pv_high_2060": "16.5",
  "viii_opex_pv_high_2065": "16.5",
  "viii_opex_pv_high_2070": "16.5",
  "viii_capex_wind_low_2021": "6660",
  "viii_capex_wind_low_2022": "6600",
  "viii_capex_wind_low_2023": "6500",
  "viii_capex_wind_low_2030": "6200",
  "viii_capex_wind_low_2035": "6150",
  "viii_capex_wind_low_2040": "5900",
  "viii_capex_wind_low_2045": "5800",
  "viii_capex_wind_low_2047": "5750",
  "viii_capex_wind_low_2050": "6121.428571",
  "viii_capex_wind_low_2055": "6121.428571",
  "viii_capex_wind_low_2060": "6121.428571",
  "viii_capex_wind_low_2065": "6121.428571",
  "viii_capex_wind_low_2070": "6121.428571",
  "viii_capex_wind_point_2021": "6660",
  "viii_capex_wind_point_2022": "6600",
  "viii_capex_wind_point_2023": "6500",
  "viii_capex_wind_point_2030": "6200",
  "viii_capex_wind_point_2035": "6175",
  "viii_capex_wind_point_2040": "6050",
  "viii_capex_wind_point_2045": "6000",
  "viii_capex_wind_point_2047": "5975",
  "viii_capex_wind_point_2050": "6254.591837",
  "viii_capex_wind_point_2055": "6254.591837",
  "viii_capex_wind_point_2060": "6254.591837",
  "viii_capex_wind_point_2065": "6254.591837",
  "viii_capex_wind_point_2070": "6254.591837",
  "viii_capex_wind_high_2021": "6660",
  "viii_capex_wind_high_2022": "6600",
  "viii_capex_wind_high_2023": "6500",
  "viii_capex_wind_high_2030": "6200",
  "viii_capex_wind_high_2035": "6200",
  "viii_capex_wind_high_2040": "6200",
  "viii_capex_wind_high_2045": "6200",
  "viii_capex_wind_high_2047": "6200",
  "viii_capex_wind_high_2050": "6387.755102",
  "viii_capex_wind_high_2055": "6387.755102",
  "viii_capex_wind_high_2060": "6387.755102",
  "viii_capex_wind_high_2065": "6387.755102",
  "viii_capex_wind_high_2070": "6387.755102",
  "viii_opex_wind_low_2021": "68",
  "viii_opex_wind_low_2022": "67.496154",
  "viii_opex_wind_low_2023": "67.465306",
  "viii_opex_wind_low_2030": "65.593878",
  "viii_opex_wind_low_2035": "64.257143",
  "viii_opex_wind_low_2040": "62.920408",
  "viii_opex_wind_low_2045": "61.583673",
  "viii_opex_wind_low_2047": "54.9",
  "viii_opex_wind_low_2050": "53.388462",
  "viii_opex_wind_low_2055": "53.388462",
  "viii_opex_wind_low_2060": "53.388462",
  "viii_opex_wind_low_2065": "53.388462",
  "viii_opex_wind_low_2070": "53.388462",
  "viii_opex_wind_point_2021": "68",
  "viii_opex_wind_point_2022": "67.730769",
  "viii_opex_wind_point_2023": "67.714286",
  "viii_opex_wind_point_2030": "66.714286",
  "viii_opex_wind_point_2035": "66",
  "viii_opex_wind_point_2040": "65.285714",
  "viii_opex_wind_point_2045": "64.571429",
  "viii_opex_wind_point_2047": "61",
  "viii_opex_wind_point_2050": "60.192308",
  "viii_opex_wind_point_2055": "60.192308",
  "viii_opex_wind_point_2060": "60.192308",
  "viii_opex_wind_point_2065": "60.192308",
  "viii_opex_wind_point_2070": "60.192308",
  "viii_opex_wind_high_2021": "68",
  "viii_opex_wind_high_2022": "67.965385",
  "viii_opex_wind_high_2023": "67.963265",
  "viii_opex_wind_high_2030": "67.834694",
  "viii_opex_wind_high_2035": "67.742857",
  "viii_opex_wind_high_2040": "67.65102",
  "viii_opex_wind_high_2045": "67.559184",
  "viii_opex_wind_high_2047": "67.1",
  "viii_opex_wind_high_2050": "66.996154",
  "viii_opex_wind_high_2055": "66.996154",
  "viii_opex_wind_high_2060": "66.996154",
  "viii_opex_wind_high_2065": "66.996154",
  "viii_opex_wind_high_2070": "66.996154",
  "viii_traj_level_1_2022": "0",
  "viii_traj_level_1_2030": "3.856729",
  "viii_traj_level_1_2035": "8.482502",
  "viii_traj_level_1_2040": "13.97092",
  "viii_traj_level_1_2045": "20.424788",
  "viii_traj_level_1_2047": "27.956924",
  "viii_traj_level_2_2022": "0",
  "viii_traj_level_2_2030": "16.216473",
  "viii_traj_level_2_2035": "44.38813",
  "viii_traj_level_2_2040": "85.115293",
  "viii_traj_level_2_2045": "158.36051",
  "viii_traj_level_2_2047": "252.351461",
  "viii_traj_level_3_2022": "0",
  "viii_traj_level_3_2030": "29.315323",
  "viii_traj_level_3_2035": "87.060856",
  "viii_traj_level_3_2040": "163.065195",
  "viii_traj_level_3_2045": "250.303403",
  "viii_traj_level_3_2047": "349.030813",
  "viii_traj_level_4_2022": "0",
  "viii_traj_level_4_2030": "39.013496",
  "viii_traj_level_4_2035": "128.732544",
  "viii_traj_level_4_2040": "243.916157",
  "viii_traj_level_4_2045": "371.595005",
  "viii_traj_level_4_2047": "508.283921"
};

export const HYDROGEN_CELL_METADATA = {
  "viii_green_h2_demand_twh_2021": {
    "excelCell": "VIII!H10",
    "excelRow": 10,
    "sheet": "VIII",
    "unit": "TWh",
    "description": "Requirement of Green Hydrogen (2021)",
    "isFormula": false
  },
  "viii_green_h2_demand_twh_2022": {
    "excelCell": "VIII!I10",
    "excelRow": 10,
    "sheet": "VIII",
    "unit": "TWh",
    "description": "Requirement of Green Hydrogen (2022)",
    "isFormula": false
  },
  "viii_green_h2_demand_twh_2023": {
    "excelCell": "VIII!J10",
    "excelRow": 10,
    "sheet": "VIII",
    "unit": "TWh",
    "description": "Requirement of Green Hydrogen (2023)",
    "isFormula": false
  },
  "viii_green_h2_demand_twh_2030": {
    "excelCell": "VIII!K10",
    "excelRow": 10,
    "sheet": "VIII",
    "unit": "TWh",
    "description": "Requirement of Green Hydrogen (2030)",
    "isFormula": false
  },
  "viii_green_h2_demand_twh_2035": {
    "excelCell": "VIII!L10",
    "excelRow": 10,
    "sheet": "VIII",
    "unit": "TWh",
    "description": "Requirement of Green Hydrogen (2035)",
    "isFormula": false
  },
  "viii_green_h2_demand_twh_2040": {
    "excelCell": "VIII!M10",
    "excelRow": 10,
    "sheet": "VIII",
    "unit": "TWh",
    "description": "Requirement of Green Hydrogen (2040)",
    "isFormula": false
  },
  "viii_green_h2_demand_twh_2045": {
    "excelCell": "VIII!N10",
    "excelRow": 10,
    "sheet": "VIII",
    "unit": "TWh",
    "description": "Requirement of Green Hydrogen (2045)",
    "isFormula": false
  },
  "viii_green_h2_demand_twh_2047": {
    "excelCell": "VIII!O10",
    "excelRow": 10,
    "sheet": "VIII",
    "unit": "TWh",
    "description": "Requirement of Green Hydrogen (2047)",
    "isFormula": false
  },
  "viii_green_h2_demand_twh_2050": {
    "excelCell": "VIII!P10",
    "excelRow": 10,
    "sheet": "VIII",
    "unit": "TWh",
    "description": "Requirement of Green Hydrogen (2050)",
    "isFormula": false
  },
  "viii_green_h2_demand_twh_2055": {
    "excelCell": "VIII!Q10",
    "excelRow": 10,
    "sheet": "VIII",
    "unit": "TWh",
    "description": "Requirement of Green Hydrogen (2055)",
    "isFormula": false
  },
  "viii_green_h2_demand_twh_2060": {
    "excelCell": "VIII!R10",
    "excelRow": 10,
    "sheet": "VIII",
    "unit": "TWh",
    "description": "Requirement of Green Hydrogen (2060)",
    "isFormula": false
  },
  "viii_green_h2_demand_twh_2065": {
    "excelCell": "VIII!S10",
    "excelRow": 10,
    "sheet": "VIII",
    "unit": "TWh",
    "description": "Requirement of Green Hydrogen (2065)",
    "isFormula": false
  },
  "viii_green_h2_demand_twh_2070": {
    "excelCell": "VIII!T10",
    "excelRow": 10,
    "sheet": "VIII",
    "unit": "TWh",
    "description": "Requirement of Green Hydrogen (2070)",
    "isFormula": false
  },
  "viii_green_h2_demand_mt_2021": {
    "excelCell": "VIII!H11",
    "excelRow": 11,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Requirement of Green Hydrogen (2021)",
    "isFormula": false
  },
  "viii_green_h2_demand_mt_2022": {
    "excelCell": "VIII!I11",
    "excelRow": 11,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Requirement of Green Hydrogen (2022)",
    "isFormula": false
  },
  "viii_green_h2_demand_mt_2023": {
    "excelCell": "VIII!J11",
    "excelRow": 11,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Requirement of Green Hydrogen (2023)",
    "isFormula": false
  },
  "viii_green_h2_demand_mt_2030": {
    "excelCell": "VIII!K11",
    "excelRow": 11,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Requirement of Green Hydrogen (2030)",
    "isFormula": false
  },
  "viii_green_h2_demand_mt_2035": {
    "excelCell": "VIII!L11",
    "excelRow": 11,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Requirement of Green Hydrogen (2035)",
    "isFormula": false
  },
  "viii_green_h2_demand_mt_2040": {
    "excelCell": "VIII!M11",
    "excelRow": 11,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Requirement of Green Hydrogen (2040)",
    "isFormula": false
  },
  "viii_green_h2_demand_mt_2045": {
    "excelCell": "VIII!N11",
    "excelRow": 11,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Requirement of Green Hydrogen (2045)",
    "isFormula": false
  },
  "viii_green_h2_demand_mt_2047": {
    "excelCell": "VIII!O11",
    "excelRow": 11,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Requirement of Green Hydrogen (2047)",
    "isFormula": false
  },
  "viii_green_h2_demand_mt_2050": {
    "excelCell": "VIII!P11",
    "excelRow": 11,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Requirement of Green Hydrogen (2050)",
    "isFormula": false
  },
  "viii_green_h2_demand_mt_2055": {
    "excelCell": "VIII!Q11",
    "excelRow": 11,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Requirement of Green Hydrogen (2055)",
    "isFormula": false
  },
  "viii_green_h2_demand_mt_2060": {
    "excelCell": "VIII!R11",
    "excelRow": 11,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Requirement of Green Hydrogen (2060)",
    "isFormula": false
  },
  "viii_green_h2_demand_mt_2065": {
    "excelCell": "VIII!S11",
    "excelRow": 11,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Requirement of Green Hydrogen (2065)",
    "isFormula": false
  },
  "viii_green_h2_demand_mt_2070": {
    "excelCell": "VIII!T11",
    "excelRow": 11,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Requirement of Green Hydrogen (2070)",
    "isFormula": false
  },
  "viii_green_h2_export_mt_2021": {
    "excelCell": "VIII!H13",
    "excelRow": 13,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Green Hydrogen Export Demand (2021)",
    "isFormula": false
  },
  "viii_green_h2_export_mt_2022": {
    "excelCell": "VIII!I13",
    "excelRow": 13,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Green Hydrogen Export Demand (2022)",
    "isFormula": false
  },
  "viii_green_h2_export_mt_2023": {
    "excelCell": "VIII!J13",
    "excelRow": 13,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Green Hydrogen Export Demand (2023)",
    "isFormula": false
  },
  "viii_green_h2_export_mt_2030": {
    "excelCell": "VIII!K13",
    "excelRow": 13,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Green Hydrogen Export Demand (2030)",
    "isFormula": false
  },
  "viii_green_h2_export_mt_2035": {
    "excelCell": "VIII!L13",
    "excelRow": 13,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Green Hydrogen Export Demand (2035)",
    "isFormula": false
  },
  "viii_green_h2_export_mt_2040": {
    "excelCell": "VIII!M13",
    "excelRow": 13,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Green Hydrogen Export Demand (2040)",
    "isFormula": false
  },
  "viii_green_h2_export_mt_2045": {
    "excelCell": "VIII!N13",
    "excelRow": 13,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Green Hydrogen Export Demand (2045)",
    "isFormula": false
  },
  "viii_green_h2_export_mt_2047": {
    "excelCell": "VIII!O13",
    "excelRow": 13,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Green Hydrogen Export Demand (2047)",
    "isFormula": false
  },
  "viii_green_h2_export_mt_2050": {
    "excelCell": "VIII!P13",
    "excelRow": 13,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Green Hydrogen Export Demand (2050)",
    "isFormula": false
  },
  "viii_green_h2_export_mt_2055": {
    "excelCell": "VIII!Q13",
    "excelRow": 13,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Green Hydrogen Export Demand (2055)",
    "isFormula": false
  },
  "viii_green_h2_export_mt_2060": {
    "excelCell": "VIII!R13",
    "excelRow": 13,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Green Hydrogen Export Demand (2060)",
    "isFormula": false
  },
  "viii_green_h2_export_mt_2065": {
    "excelCell": "VIII!S13",
    "excelRow": 13,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Green Hydrogen Export Demand (2065)",
    "isFormula": false
  },
  "viii_green_h2_export_mt_2070": {
    "excelCell": "VIII!T13",
    "excelRow": 13,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Green Hydrogen Export Demand (2070)",
    "isFormula": false
  },
  "viii_grey_h2_demand_twh_2021": {
    "excelCell": "VIII!H20",
    "excelRow": 20,
    "sheet": "VIII",
    "unit": "TWh",
    "description": "Requirement of Grey Hydrogen (2021)",
    "isFormula": false
  },
  "viii_grey_h2_demand_twh_2022": {
    "excelCell": "VIII!I20",
    "excelRow": 20,
    "sheet": "VIII",
    "unit": "TWh",
    "description": "Requirement of Grey Hydrogen (2022)",
    "isFormula": false
  },
  "viii_grey_h2_demand_twh_2023": {
    "excelCell": "VIII!J20",
    "excelRow": 20,
    "sheet": "VIII",
    "unit": "TWh",
    "description": "Requirement of Grey Hydrogen (2023)",
    "isFormula": false
  },
  "viii_grey_h2_demand_twh_2030": {
    "excelCell": "VIII!K20",
    "excelRow": 20,
    "sheet": "VIII",
    "unit": "TWh",
    "description": "Requirement of Grey Hydrogen (2030)",
    "isFormula": false
  },
  "viii_grey_h2_demand_twh_2035": {
    "excelCell": "VIII!L20",
    "excelRow": 20,
    "sheet": "VIII",
    "unit": "TWh",
    "description": "Requirement of Grey Hydrogen (2035)",
    "isFormula": false
  },
  "viii_grey_h2_demand_twh_2040": {
    "excelCell": "VIII!M20",
    "excelRow": 20,
    "sheet": "VIII",
    "unit": "TWh",
    "description": "Requirement of Grey Hydrogen (2040)",
    "isFormula": false
  },
  "viii_grey_h2_demand_twh_2045": {
    "excelCell": "VIII!N20",
    "excelRow": 20,
    "sheet": "VIII",
    "unit": "TWh",
    "description": "Requirement of Grey Hydrogen (2045)",
    "isFormula": false
  },
  "viii_grey_h2_demand_twh_2047": {
    "excelCell": "VIII!O20",
    "excelRow": 20,
    "sheet": "VIII",
    "unit": "TWh",
    "description": "Requirement of Grey Hydrogen (2047)",
    "isFormula": false
  },
  "viii_grey_h2_demand_twh_2050": {
    "excelCell": "VIII!P20",
    "excelRow": 20,
    "sheet": "VIII",
    "unit": "TWh",
    "description": "Requirement of Grey Hydrogen (2050)",
    "isFormula": false
  },
  "viii_grey_h2_demand_twh_2055": {
    "excelCell": "VIII!Q20",
    "excelRow": 20,
    "sheet": "VIII",
    "unit": "TWh",
    "description": "Requirement of Grey Hydrogen (2055)",
    "isFormula": false
  },
  "viii_grey_h2_demand_twh_2060": {
    "excelCell": "VIII!R20",
    "excelRow": 20,
    "sheet": "VIII",
    "unit": "TWh",
    "description": "Requirement of Grey Hydrogen (2060)",
    "isFormula": false
  },
  "viii_grey_h2_demand_twh_2065": {
    "excelCell": "VIII!S20",
    "excelRow": 20,
    "sheet": "VIII",
    "unit": "TWh",
    "description": "Requirement of Grey Hydrogen (2065)",
    "isFormula": false
  },
  "viii_grey_h2_demand_twh_2070": {
    "excelCell": "VIII!T20",
    "excelRow": 20,
    "sheet": "VIII",
    "unit": "TWh",
    "description": "Requirement of Grey Hydrogen (2070)",
    "isFormula": false
  },
  "viii_grey_h2_demand_mt_2021": {
    "excelCell": "VIII!H21",
    "excelRow": 21,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Requirement of Grey Hydrogen (2021)",
    "isFormula": false
  },
  "viii_grey_h2_demand_mt_2022": {
    "excelCell": "VIII!I21",
    "excelRow": 21,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Requirement of Grey Hydrogen (2022)",
    "isFormula": false
  },
  "viii_grey_h2_demand_mt_2023": {
    "excelCell": "VIII!J21",
    "excelRow": 21,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Requirement of Grey Hydrogen (2023)",
    "isFormula": false
  },
  "viii_grey_h2_demand_mt_2030": {
    "excelCell": "VIII!K21",
    "excelRow": 21,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Requirement of Grey Hydrogen (2030)",
    "isFormula": false
  },
  "viii_grey_h2_demand_mt_2035": {
    "excelCell": "VIII!L21",
    "excelRow": 21,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Requirement of Grey Hydrogen (2035)",
    "isFormula": false
  },
  "viii_grey_h2_demand_mt_2040": {
    "excelCell": "VIII!M21",
    "excelRow": 21,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Requirement of Grey Hydrogen (2040)",
    "isFormula": false
  },
  "viii_grey_h2_demand_mt_2045": {
    "excelCell": "VIII!N21",
    "excelRow": 21,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Requirement of Grey Hydrogen (2045)",
    "isFormula": false
  },
  "viii_grey_h2_demand_mt_2047": {
    "excelCell": "VIII!O21",
    "excelRow": 21,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Requirement of Grey Hydrogen (2047)",
    "isFormula": false
  },
  "viii_grey_h2_demand_mt_2050": {
    "excelCell": "VIII!P21",
    "excelRow": 21,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Requirement of Grey Hydrogen (2050)",
    "isFormula": false
  },
  "viii_grey_h2_demand_mt_2055": {
    "excelCell": "VIII!Q21",
    "excelRow": 21,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Requirement of Grey Hydrogen (2055)",
    "isFormula": false
  },
  "viii_grey_h2_demand_mt_2060": {
    "excelCell": "VIII!R21",
    "excelRow": 21,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Requirement of Grey Hydrogen (2060)",
    "isFormula": false
  },
  "viii_grey_h2_demand_mt_2065": {
    "excelCell": "VIII!S21",
    "excelRow": 21,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Requirement of Grey Hydrogen (2065)",
    "isFormula": false
  },
  "viii_grey_h2_demand_mt_2070": {
    "excelCell": "VIII!T21",
    "excelRow": 21,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Requirement of Grey Hydrogen (2070)",
    "isFormula": false
  },
  "viii_smr_efficiency_2021": {
    "excelCell": "VIII!H36",
    "excelRow": 36,
    "sheet": "VIII",
    "unit": "%",
    "description": "SMR Efficiency (2021)",
    "isFormula": false
  },
  "viii_smr_efficiency_2022": {
    "excelCell": "VIII!I36",
    "excelRow": 36,
    "sheet": "VIII",
    "unit": "%",
    "description": "SMR Efficiency (2022)",
    "isFormula": false
  },
  "viii_smr_efficiency_2023": {
    "excelCell": "VIII!J36",
    "excelRow": 36,
    "sheet": "VIII",
    "unit": "%",
    "description": "SMR Efficiency (2023)",
    "isFormula": false
  },
  "viii_smr_efficiency_2030": {
    "excelCell": "VIII!K36",
    "excelRow": 36,
    "sheet": "VIII",
    "unit": "%",
    "description": "SMR Efficiency (2030)",
    "isFormula": false
  },
  "viii_smr_efficiency_2035": {
    "excelCell": "VIII!L36",
    "excelRow": 36,
    "sheet": "VIII",
    "unit": "%",
    "description": "SMR Efficiency (2035)",
    "isFormula": false
  },
  "viii_smr_efficiency_2040": {
    "excelCell": "VIII!M36",
    "excelRow": 36,
    "sheet": "VIII",
    "unit": "%",
    "description": "SMR Efficiency (2040)",
    "isFormula": false
  },
  "viii_smr_efficiency_2045": {
    "excelCell": "VIII!N36",
    "excelRow": 36,
    "sheet": "VIII",
    "unit": "%",
    "description": "SMR Efficiency (2045)",
    "isFormula": false
  },
  "viii_smr_efficiency_2047": {
    "excelCell": "VIII!O36",
    "excelRow": 36,
    "sheet": "VIII",
    "unit": "%",
    "description": "SMR Efficiency (2047)",
    "isFormula": false
  },
  "viii_smr_efficiency_2050": {
    "excelCell": "VIII!P36",
    "excelRow": 36,
    "sheet": "VIII",
    "unit": "%",
    "description": "SMR Efficiency (2050)",
    "isFormula": false
  },
  "viii_smr_efficiency_2055": {
    "excelCell": "VIII!Q36",
    "excelRow": 36,
    "sheet": "VIII",
    "unit": "%",
    "description": "SMR Efficiency (2055)",
    "isFormula": false
  },
  "viii_smr_efficiency_2060": {
    "excelCell": "VIII!R36",
    "excelRow": 36,
    "sheet": "VIII",
    "unit": "%",
    "description": "SMR Efficiency (2060)",
    "isFormula": false
  },
  "viii_smr_efficiency_2065": {
    "excelCell": "VIII!S36",
    "excelRow": 36,
    "sheet": "VIII",
    "unit": "%",
    "description": "SMR Efficiency (2065)",
    "isFormula": false
  },
  "viii_smr_efficiency_2070": {
    "excelCell": "VIII!T36",
    "excelRow": 36,
    "sheet": "VIII",
    "unit": "%",
    "description": "SMR Efficiency (2070)",
    "isFormula": false
  },
  "viii_smr_share_elec_2021": {
    "excelCell": "VIII!H37",
    "excelRow": 37,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Input Electricity in SMR (2021)",
    "isFormula": false
  },
  "viii_smr_share_elec_2022": {
    "excelCell": "VIII!I37",
    "excelRow": 37,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Input Electricity in SMR (2022)",
    "isFormula": false
  },
  "viii_smr_share_elec_2023": {
    "excelCell": "VIII!J37",
    "excelRow": 37,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Input Electricity in SMR (2023)",
    "isFormula": false
  },
  "viii_smr_share_elec_2030": {
    "excelCell": "VIII!K37",
    "excelRow": 37,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Input Electricity in SMR (2030)",
    "isFormula": false
  },
  "viii_smr_share_elec_2035": {
    "excelCell": "VIII!L37",
    "excelRow": 37,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Input Electricity in SMR (2035)",
    "isFormula": false
  },
  "viii_smr_share_elec_2040": {
    "excelCell": "VIII!M37",
    "excelRow": 37,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Input Electricity in SMR (2040)",
    "isFormula": false
  },
  "viii_smr_share_elec_2045": {
    "excelCell": "VIII!N37",
    "excelRow": 37,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Input Electricity in SMR (2045)",
    "isFormula": false
  },
  "viii_smr_share_elec_2047": {
    "excelCell": "VIII!O37",
    "excelRow": 37,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Input Electricity in SMR (2047)",
    "isFormula": false
  },
  "viii_smr_share_elec_2050": {
    "excelCell": "VIII!P37",
    "excelRow": 37,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Input Electricity in SMR (2050)",
    "isFormula": false
  },
  "viii_smr_share_elec_2055": {
    "excelCell": "VIII!Q37",
    "excelRow": 37,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Input Electricity in SMR (2055)",
    "isFormula": false
  },
  "viii_smr_share_elec_2060": {
    "excelCell": "VIII!R37",
    "excelRow": 37,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Input Electricity in SMR (2060)",
    "isFormula": false
  },
  "viii_smr_share_elec_2065": {
    "excelCell": "VIII!S37",
    "excelRow": 37,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Input Electricity in SMR (2065)",
    "isFormula": false
  },
  "viii_smr_share_elec_2070": {
    "excelCell": "VIII!T37",
    "excelRow": 37,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Input Electricity in SMR (2070)",
    "isFormula": false
  },
  "viii_smr_share_gas_2021": {
    "excelCell": "VIII!H38",
    "excelRow": 38,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Input Natural Gas in SMR (2021)",
    "isFormula": false
  },
  "viii_smr_share_gas_2022": {
    "excelCell": "VIII!I38",
    "excelRow": 38,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Input Natural Gas in SMR (2022)",
    "isFormula": false
  },
  "viii_smr_share_gas_2023": {
    "excelCell": "VIII!J38",
    "excelRow": 38,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Input Natural Gas in SMR (2023)",
    "isFormula": false
  },
  "viii_smr_share_gas_2030": {
    "excelCell": "VIII!K38",
    "excelRow": 38,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Input Natural Gas in SMR (2030)",
    "isFormula": false
  },
  "viii_smr_share_gas_2035": {
    "excelCell": "VIII!L38",
    "excelRow": 38,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Input Natural Gas in SMR (2035)",
    "isFormula": false
  },
  "viii_smr_share_gas_2040": {
    "excelCell": "VIII!M38",
    "excelRow": 38,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Input Natural Gas in SMR (2040)",
    "isFormula": false
  },
  "viii_smr_share_gas_2045": {
    "excelCell": "VIII!N38",
    "excelRow": 38,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Input Natural Gas in SMR (2045)",
    "isFormula": false
  },
  "viii_smr_share_gas_2047": {
    "excelCell": "VIII!O38",
    "excelRow": 38,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Input Natural Gas in SMR (2047)",
    "isFormula": false
  },
  "viii_smr_share_gas_2050": {
    "excelCell": "VIII!P38",
    "excelRow": 38,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Input Natural Gas in SMR (2050)",
    "isFormula": false
  },
  "viii_smr_share_gas_2055": {
    "excelCell": "VIII!Q38",
    "excelRow": 38,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Input Natural Gas in SMR (2055)",
    "isFormula": false
  },
  "viii_smr_share_gas_2060": {
    "excelCell": "VIII!R38",
    "excelRow": 38,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Input Natural Gas in SMR (2060)",
    "isFormula": false
  },
  "viii_smr_share_gas_2065": {
    "excelCell": "VIII!S38",
    "excelRow": 38,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Input Natural Gas in SMR (2065)",
    "isFormula": false
  },
  "viii_smr_share_gas_2070": {
    "excelCell": "VIII!T38",
    "excelRow": 38,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Input Natural Gas in SMR (2070)",
    "isFormula": false
  },
  "viii_smr_land_req_2021": {
    "excelCell": "VIII!H222",
    "excelRow": 222,
    "sheet": "VIII",
    "unit": "sq.m/MW",
    "description": "Land requirement for SMR (2021)",
    "isFormula": false
  },
  "viii_smr_land_req_2022": {
    "excelCell": "VIII!I222",
    "excelRow": 222,
    "sheet": "VIII",
    "unit": "sq.m/MW",
    "description": "Land requirement for SMR (2022)",
    "isFormula": false
  },
  "viii_smr_land_req_2023": {
    "excelCell": "VIII!J222",
    "excelRow": 222,
    "sheet": "VIII",
    "unit": "sq.m/MW",
    "description": "Land requirement for SMR (2023)",
    "isFormula": false
  },
  "viii_smr_land_req_2030": {
    "excelCell": "VIII!K222",
    "excelRow": 222,
    "sheet": "VIII",
    "unit": "sq.m/MW",
    "description": "Land requirement for SMR (2030)",
    "isFormula": false
  },
  "viii_smr_land_req_2035": {
    "excelCell": "VIII!L222",
    "excelRow": 222,
    "sheet": "VIII",
    "unit": "sq.m/MW",
    "description": "Land requirement for SMR (2035)",
    "isFormula": false
  },
  "viii_smr_land_req_2040": {
    "excelCell": "VIII!M222",
    "excelRow": 222,
    "sheet": "VIII",
    "unit": "sq.m/MW",
    "description": "Land requirement for SMR (2040)",
    "isFormula": false
  },
  "viii_smr_land_req_2045": {
    "excelCell": "VIII!N222",
    "excelRow": 222,
    "sheet": "VIII",
    "unit": "sq.m/MW",
    "description": "Land requirement for SMR (2045)",
    "isFormula": false
  },
  "viii_smr_land_req_2047": {
    "excelCell": "VIII!O222",
    "excelRow": 222,
    "sheet": "VIII",
    "unit": "sq.m/MW",
    "description": "Land requirement for SMR (2047)",
    "isFormula": false
  },
  "viii_smr_land_req_2050": {
    "excelCell": "VIII!P222",
    "excelRow": 222,
    "sheet": "VIII",
    "unit": "sq.m/MW",
    "description": "Land requirement for SMR (2050)",
    "isFormula": false
  },
  "viii_smr_land_req_2055": {
    "excelCell": "VIII!Q222",
    "excelRow": 222,
    "sheet": "VIII",
    "unit": "sq.m/MW",
    "description": "Land requirement for SMR (2055)",
    "isFormula": false
  },
  "viii_smr_land_req_2060": {
    "excelCell": "VIII!R222",
    "excelRow": 222,
    "sheet": "VIII",
    "unit": "sq.m/MW",
    "description": "Land requirement for SMR (2060)",
    "isFormula": false
  },
  "viii_smr_land_req_2065": {
    "excelCell": "VIII!S222",
    "excelRow": 222,
    "sheet": "VIII",
    "unit": "sq.m/MW",
    "description": "Land requirement for SMR (2065)",
    "isFormula": false
  },
  "viii_smr_land_req_2070": {
    "excelCell": "VIII!T222",
    "excelRow": 222,
    "sheet": "VIII",
    "unit": "sq.m/MW",
    "description": "Land requirement for SMR (2070)",
    "isFormula": false
  },
  "viii_smr_water_req_2021": {
    "excelCell": "VIII!H223",
    "excelRow": 223,
    "sheet": "VIII",
    "unit": "litres/kg H2",
    "description": "Water requirement for SMR (2021)",
    "isFormula": false
  },
  "viii_smr_water_req_2022": {
    "excelCell": "VIII!I223",
    "excelRow": 223,
    "sheet": "VIII",
    "unit": "litres/kg H2",
    "description": "Water requirement for SMR (2022)",
    "isFormula": false
  },
  "viii_smr_water_req_2023": {
    "excelCell": "VIII!J223",
    "excelRow": 223,
    "sheet": "VIII",
    "unit": "litres/kg H2",
    "description": "Water requirement for SMR (2023)",
    "isFormula": false
  },
  "viii_smr_water_req_2030": {
    "excelCell": "VIII!K223",
    "excelRow": 223,
    "sheet": "VIII",
    "unit": "litres/kg H2",
    "description": "Water requirement for SMR (2030)",
    "isFormula": false
  },
  "viii_smr_water_req_2035": {
    "excelCell": "VIII!L223",
    "excelRow": 223,
    "sheet": "VIII",
    "unit": "litres/kg H2",
    "description": "Water requirement for SMR (2035)",
    "isFormula": false
  },
  "viii_smr_water_req_2040": {
    "excelCell": "VIII!M223",
    "excelRow": 223,
    "sheet": "VIII",
    "unit": "litres/kg H2",
    "description": "Water requirement for SMR (2040)",
    "isFormula": false
  },
  "viii_smr_water_req_2045": {
    "excelCell": "VIII!N223",
    "excelRow": 223,
    "sheet": "VIII",
    "unit": "litres/kg H2",
    "description": "Water requirement for SMR (2045)",
    "isFormula": false
  },
  "viii_smr_water_req_2047": {
    "excelCell": "VIII!O223",
    "excelRow": 223,
    "sheet": "VIII",
    "unit": "litres/kg H2",
    "description": "Water requirement for SMR (2047)",
    "isFormula": false
  },
  "viii_smr_water_req_2050": {
    "excelCell": "VIII!P223",
    "excelRow": 223,
    "sheet": "VIII",
    "unit": "litres/kg H2",
    "description": "Water requirement for SMR (2050)",
    "isFormula": false
  },
  "viii_smr_water_req_2055": {
    "excelCell": "VIII!Q223",
    "excelRow": 223,
    "sheet": "VIII",
    "unit": "litres/kg H2",
    "description": "Water requirement for SMR (2055)",
    "isFormula": false
  },
  "viii_smr_water_req_2060": {
    "excelCell": "VIII!R223",
    "excelRow": 223,
    "sheet": "VIII",
    "unit": "litres/kg H2",
    "description": "Water requirement for SMR (2060)",
    "isFormula": false
  },
  "viii_smr_water_req_2065": {
    "excelCell": "VIII!S223",
    "excelRow": 223,
    "sheet": "VIII",
    "unit": "litres/kg H2",
    "description": "Water requirement for SMR (2065)",
    "isFormula": false
  },
  "viii_smr_water_req_2070": {
    "excelCell": "VIII!T223",
    "excelRow": 223,
    "sheet": "VIII",
    "unit": "litres/kg H2",
    "description": "Water requirement for SMR (2070)",
    "isFormula": false
  },
  "viii_electrolyzer_util_2021": {
    "excelCell": "VIII!H58",
    "excelRow": 58,
    "sheet": "VIII",
    "unit": "%",
    "description": "Electrolyzer Utilization Factor (2021)",
    "isFormula": false
  },
  "viii_electrolyzer_util_2022": {
    "excelCell": "VIII!I58",
    "excelRow": 58,
    "sheet": "VIII",
    "unit": "%",
    "description": "Electrolyzer Utilization Factor (2022)",
    "isFormula": false
  },
  "viii_electrolyzer_util_2023": {
    "excelCell": "VIII!J58",
    "excelRow": 58,
    "sheet": "VIII",
    "unit": "%",
    "description": "Electrolyzer Utilization Factor (2023)",
    "isFormula": false
  },
  "viii_electrolyzer_util_2030": {
    "excelCell": "VIII!K58",
    "excelRow": 58,
    "sheet": "VIII",
    "unit": "%",
    "description": "Electrolyzer Utilization Factor (2030)",
    "isFormula": false
  },
  "viii_electrolyzer_util_2035": {
    "excelCell": "VIII!L58",
    "excelRow": 58,
    "sheet": "VIII",
    "unit": "%",
    "description": "Electrolyzer Utilization Factor (2035)",
    "isFormula": false
  },
  "viii_electrolyzer_util_2040": {
    "excelCell": "VIII!M58",
    "excelRow": 58,
    "sheet": "VIII",
    "unit": "%",
    "description": "Electrolyzer Utilization Factor (2040)",
    "isFormula": false
  },
  "viii_electrolyzer_util_2045": {
    "excelCell": "VIII!N58",
    "excelRow": 58,
    "sheet": "VIII",
    "unit": "%",
    "description": "Electrolyzer Utilization Factor (2045)",
    "isFormula": false
  },
  "viii_electrolyzer_util_2047": {
    "excelCell": "VIII!O58",
    "excelRow": 58,
    "sheet": "VIII",
    "unit": "%",
    "description": "Electrolyzer Utilization Factor (2047)",
    "isFormula": false
  },
  "viii_electrolyzer_util_2050": {
    "excelCell": "VIII!P58",
    "excelRow": 58,
    "sheet": "VIII",
    "unit": "%",
    "description": "Electrolyzer Utilization Factor (2050)",
    "isFormula": false
  },
  "viii_electrolyzer_util_2055": {
    "excelCell": "VIII!Q58",
    "excelRow": 58,
    "sheet": "VIII",
    "unit": "%",
    "description": "Electrolyzer Utilization Factor (2055)",
    "isFormula": false
  },
  "viii_electrolyzer_util_2060": {
    "excelCell": "VIII!R58",
    "excelRow": 58,
    "sheet": "VIII",
    "unit": "%",
    "description": "Electrolyzer Utilization Factor (2060)",
    "isFormula": false
  },
  "viii_electrolyzer_util_2065": {
    "excelCell": "VIII!S58",
    "excelRow": 58,
    "sheet": "VIII",
    "unit": "%",
    "description": "Electrolyzer Utilization Factor (2065)",
    "isFormula": false
  },
  "viii_electrolyzer_util_2070": {
    "excelCell": "VIII!T58",
    "excelRow": 58,
    "sheet": "VIII",
    "unit": "%",
    "description": "Electrolyzer Utilization Factor (2070)",
    "isFormula": false
  },
  "viii_electrolyzer_eff_2021": {
    "excelCell": "VIII!H59",
    "excelRow": 59,
    "sheet": "VIII",
    "unit": "%",
    "description": "Electrolyzer Efficiency (2021)",
    "isFormula": false
  },
  "viii_electrolyzer_eff_2022": {
    "excelCell": "VIII!I59",
    "excelRow": 59,
    "sheet": "VIII",
    "unit": "%",
    "description": "Electrolyzer Efficiency (2022)",
    "isFormula": false
  },
  "viii_electrolyzer_eff_2023": {
    "excelCell": "VIII!J59",
    "excelRow": 59,
    "sheet": "VIII",
    "unit": "%",
    "description": "Electrolyzer Efficiency (2023)",
    "isFormula": false
  },
  "viii_electrolyzer_eff_2030": {
    "excelCell": "VIII!K59",
    "excelRow": 59,
    "sheet": "VIII",
    "unit": "%",
    "description": "Electrolyzer Efficiency (2030)",
    "isFormula": false
  },
  "viii_electrolyzer_eff_2035": {
    "excelCell": "VIII!L59",
    "excelRow": 59,
    "sheet": "VIII",
    "unit": "%",
    "description": "Electrolyzer Efficiency (2035)",
    "isFormula": false
  },
  "viii_electrolyzer_eff_2040": {
    "excelCell": "VIII!M59",
    "excelRow": 59,
    "sheet": "VIII",
    "unit": "%",
    "description": "Electrolyzer Efficiency (2040)",
    "isFormula": false
  },
  "viii_electrolyzer_eff_2045": {
    "excelCell": "VIII!N59",
    "excelRow": 59,
    "sheet": "VIII",
    "unit": "%",
    "description": "Electrolyzer Efficiency (2045)",
    "isFormula": false
  },
  "viii_electrolyzer_eff_2047": {
    "excelCell": "VIII!O59",
    "excelRow": 59,
    "sheet": "VIII",
    "unit": "%",
    "description": "Electrolyzer Efficiency (2047)",
    "isFormula": false
  },
  "viii_electrolyzer_eff_2050": {
    "excelCell": "VIII!P59",
    "excelRow": 59,
    "sheet": "VIII",
    "unit": "%",
    "description": "Electrolyzer Efficiency (2050)",
    "isFormula": false
  },
  "viii_electrolyzer_eff_2055": {
    "excelCell": "VIII!Q59",
    "excelRow": 59,
    "sheet": "VIII",
    "unit": "%",
    "description": "Electrolyzer Efficiency (2055)",
    "isFormula": false
  },
  "viii_electrolyzer_eff_2060": {
    "excelCell": "VIII!R59",
    "excelRow": 59,
    "sheet": "VIII",
    "unit": "%",
    "description": "Electrolyzer Efficiency (2060)",
    "isFormula": false
  },
  "viii_electrolyzer_eff_2065": {
    "excelCell": "VIII!S59",
    "excelRow": 59,
    "sheet": "VIII",
    "unit": "%",
    "description": "Electrolyzer Efficiency (2065)",
    "isFormula": false
  },
  "viii_electrolyzer_eff_2070": {
    "excelCell": "VIII!T59",
    "excelRow": 59,
    "sheet": "VIII",
    "unit": "%",
    "description": "Electrolyzer Efficiency (2070)",
    "isFormula": false
  },
  "viii_compressor_energy_2021": {
    "excelCell": "VIII!H60",
    "excelRow": 60,
    "sheet": "VIII",
    "unit": "kWh/kg H2",
    "description": "Input Energy for Compressor (2021)",
    "isFormula": false
  },
  "viii_compressor_energy_2022": {
    "excelCell": "VIII!I60",
    "excelRow": 60,
    "sheet": "VIII",
    "unit": "kWh/kg H2",
    "description": "Input Energy for Compressor (2022)",
    "isFormula": false
  },
  "viii_compressor_energy_2023": {
    "excelCell": "VIII!J60",
    "excelRow": 60,
    "sheet": "VIII",
    "unit": "kWh/kg H2",
    "description": "Input Energy for Compressor (2023)",
    "isFormula": false
  },
  "viii_compressor_energy_2030": {
    "excelCell": "VIII!K60",
    "excelRow": 60,
    "sheet": "VIII",
    "unit": "kWh/kg H2",
    "description": "Input Energy for Compressor (2030)",
    "isFormula": false
  },
  "viii_compressor_energy_2035": {
    "excelCell": "VIII!L60",
    "excelRow": 60,
    "sheet": "VIII",
    "unit": "kWh/kg H2",
    "description": "Input Energy for Compressor (2035)",
    "isFormula": false
  },
  "viii_compressor_energy_2040": {
    "excelCell": "VIII!M60",
    "excelRow": 60,
    "sheet": "VIII",
    "unit": "kWh/kg H2",
    "description": "Input Energy for Compressor (2040)",
    "isFormula": false
  },
  "viii_compressor_energy_2045": {
    "excelCell": "VIII!N60",
    "excelRow": 60,
    "sheet": "VIII",
    "unit": "kWh/kg H2",
    "description": "Input Energy for Compressor (2045)",
    "isFormula": false
  },
  "viii_compressor_energy_2047": {
    "excelCell": "VIII!O60",
    "excelRow": 60,
    "sheet": "VIII",
    "unit": "kWh/kg H2",
    "description": "Input Energy for Compressor (2047)",
    "isFormula": false
  },
  "viii_compressor_energy_2050": {
    "excelCell": "VIII!P60",
    "excelRow": 60,
    "sheet": "VIII",
    "unit": "kWh/kg H2",
    "description": "Input Energy for Compressor (2050)",
    "isFormula": false
  },
  "viii_compressor_energy_2055": {
    "excelCell": "VIII!Q60",
    "excelRow": 60,
    "sheet": "VIII",
    "unit": "kWh/kg H2",
    "description": "Input Energy for Compressor (2055)",
    "isFormula": false
  },
  "viii_compressor_energy_2060": {
    "excelCell": "VIII!R60",
    "excelRow": 60,
    "sheet": "VIII",
    "unit": "kWh/kg H2",
    "description": "Input Energy for Compressor (2060)",
    "isFormula": false
  },
  "viii_compressor_energy_2065": {
    "excelCell": "VIII!S60",
    "excelRow": 60,
    "sheet": "VIII",
    "unit": "kWh/kg H2",
    "description": "Input Energy for Compressor (2065)",
    "isFormula": false
  },
  "viii_compressor_energy_2070": {
    "excelCell": "VIII!T60",
    "excelRow": 60,
    "sheet": "VIII",
    "unit": "kWh/kg H2",
    "description": "Input Energy for Compressor (2070)",
    "isFormula": false
  },
  "viii_share_pv_2021": {
    "excelCell": "VIII!H75",
    "excelRow": 75,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Standalone PV (2021)",
    "isFormula": false
  },
  "viii_share_pv_2022": {
    "excelCell": "VIII!I75",
    "excelRow": 75,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Standalone PV (2022)",
    "isFormula": false
  },
  "viii_share_pv_2023": {
    "excelCell": "VIII!J75",
    "excelRow": 75,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Standalone PV (2023)",
    "isFormula": false
  },
  "viii_share_pv_2030": {
    "excelCell": "VIII!K75",
    "excelRow": 75,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Standalone PV (2030)",
    "isFormula": false
  },
  "viii_share_pv_2035": {
    "excelCell": "VIII!L75",
    "excelRow": 75,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Standalone PV (2035)",
    "isFormula": false
  },
  "viii_share_pv_2040": {
    "excelCell": "VIII!M75",
    "excelRow": 75,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Standalone PV (2040)",
    "isFormula": false
  },
  "viii_share_pv_2045": {
    "excelCell": "VIII!N75",
    "excelRow": 75,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Standalone PV (2045)",
    "isFormula": false
  },
  "viii_share_pv_2047": {
    "excelCell": "VIII!O75",
    "excelRow": 75,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Standalone PV (2047)",
    "isFormula": false
  },
  "viii_share_pv_2050": {
    "excelCell": "VIII!P75",
    "excelRow": 75,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Standalone PV (2050)",
    "isFormula": false
  },
  "viii_share_pv_2055": {
    "excelCell": "VIII!Q75",
    "excelRow": 75,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Standalone PV (2055)",
    "isFormula": false
  },
  "viii_share_pv_2060": {
    "excelCell": "VIII!R75",
    "excelRow": 75,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Standalone PV (2060)",
    "isFormula": false
  },
  "viii_share_pv_2065": {
    "excelCell": "VIII!S75",
    "excelRow": 75,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Standalone PV (2065)",
    "isFormula": false
  },
  "viii_share_pv_2070": {
    "excelCell": "VIII!T75",
    "excelRow": 75,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Standalone PV (2070)",
    "isFormula": false
  },
  "viii_share_wind_2021": {
    "excelCell": "VIII!H76",
    "excelRow": 76,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Standalone Wind (2021)",
    "isFormula": false
  },
  "viii_share_wind_2022": {
    "excelCell": "VIII!I76",
    "excelRow": 76,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Standalone Wind (2022)",
    "isFormula": false
  },
  "viii_share_wind_2023": {
    "excelCell": "VIII!J76",
    "excelRow": 76,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Standalone Wind (2023)",
    "isFormula": false
  },
  "viii_share_wind_2030": {
    "excelCell": "VIII!K76",
    "excelRow": 76,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Standalone Wind (2030)",
    "isFormula": false
  },
  "viii_share_wind_2035": {
    "excelCell": "VIII!L76",
    "excelRow": 76,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Standalone Wind (2035)",
    "isFormula": false
  },
  "viii_share_wind_2040": {
    "excelCell": "VIII!M76",
    "excelRow": 76,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Standalone Wind (2040)",
    "isFormula": false
  },
  "viii_share_wind_2045": {
    "excelCell": "VIII!N76",
    "excelRow": 76,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Standalone Wind (2045)",
    "isFormula": false
  },
  "viii_share_wind_2047": {
    "excelCell": "VIII!O76",
    "excelRow": 76,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Standalone Wind (2047)",
    "isFormula": false
  },
  "viii_share_wind_2050": {
    "excelCell": "VIII!P76",
    "excelRow": 76,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Standalone Wind (2050)",
    "isFormula": false
  },
  "viii_share_wind_2055": {
    "excelCell": "VIII!Q76",
    "excelRow": 76,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Standalone Wind (2055)",
    "isFormula": false
  },
  "viii_share_wind_2060": {
    "excelCell": "VIII!R76",
    "excelRow": 76,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Standalone Wind (2060)",
    "isFormula": false
  },
  "viii_share_wind_2065": {
    "excelCell": "VIII!S76",
    "excelRow": 76,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Standalone Wind (2065)",
    "isFormula": false
  },
  "viii_share_wind_2070": {
    "excelCell": "VIII!T76",
    "excelRow": 76,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Standalone Wind (2070)",
    "isFormula": false
  },
  "viii_share_hybrid_2021": {
    "excelCell": "VIII!H77",
    "excelRow": 77,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Hybrid Solar-Wind (2021)",
    "isFormula": false
  },
  "viii_share_hybrid_2022": {
    "excelCell": "VIII!I77",
    "excelRow": 77,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Hybrid Solar-Wind (2022)",
    "isFormula": false
  },
  "viii_share_hybrid_2023": {
    "excelCell": "VIII!J77",
    "excelRow": 77,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Hybrid Solar-Wind (2023)",
    "isFormula": false
  },
  "viii_share_hybrid_2030": {
    "excelCell": "VIII!K77",
    "excelRow": 77,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Hybrid Solar-Wind (2030)",
    "isFormula": false
  },
  "viii_share_hybrid_2035": {
    "excelCell": "VIII!L77",
    "excelRow": 77,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Hybrid Solar-Wind (2035)",
    "isFormula": false
  },
  "viii_share_hybrid_2040": {
    "excelCell": "VIII!M77",
    "excelRow": 77,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Hybrid Solar-Wind (2040)",
    "isFormula": false
  },
  "viii_share_hybrid_2045": {
    "excelCell": "VIII!N77",
    "excelRow": 77,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Hybrid Solar-Wind (2045)",
    "isFormula": false
  },
  "viii_share_hybrid_2047": {
    "excelCell": "VIII!O77",
    "excelRow": 77,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Hybrid Solar-Wind (2047)",
    "isFormula": false
  },
  "viii_share_hybrid_2050": {
    "excelCell": "VIII!P77",
    "excelRow": 77,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Hybrid Solar-Wind (2050)",
    "isFormula": false
  },
  "viii_share_hybrid_2055": {
    "excelCell": "VIII!Q77",
    "excelRow": 77,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Hybrid Solar-Wind (2055)",
    "isFormula": false
  },
  "viii_share_hybrid_2060": {
    "excelCell": "VIII!R77",
    "excelRow": 77,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Hybrid Solar-Wind (2060)",
    "isFormula": false
  },
  "viii_share_hybrid_2065": {
    "excelCell": "VIII!S77",
    "excelRow": 77,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Hybrid Solar-Wind (2065)",
    "isFormula": false
  },
  "viii_share_hybrid_2070": {
    "excelCell": "VIII!T77",
    "excelRow": 77,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Hybrid Solar-Wind (2070)",
    "isFormula": false
  },
  "viii_cf_pv_2021": {
    "excelCell": "VIII!H86",
    "excelRow": 86,
    "sheet": "VIII",
    "unit": "%",
    "description": "Capacity Factor of Solar PV (2021)",
    "isFormula": false
  },
  "viii_cf_pv_2022": {
    "excelCell": "VIII!I86",
    "excelRow": 86,
    "sheet": "VIII",
    "unit": "%",
    "description": "Capacity Factor of Solar PV (2022)",
    "isFormula": false
  },
  "viii_cf_pv_2023": {
    "excelCell": "VIII!J86",
    "excelRow": 86,
    "sheet": "VIII",
    "unit": "%",
    "description": "Capacity Factor of Solar PV (2023)",
    "isFormula": false
  },
  "viii_cf_pv_2030": {
    "excelCell": "VIII!K86",
    "excelRow": 86,
    "sheet": "VIII",
    "unit": "%",
    "description": "Capacity Factor of Solar PV (2030)",
    "isFormula": false
  },
  "viii_cf_pv_2035": {
    "excelCell": "VIII!L86",
    "excelRow": 86,
    "sheet": "VIII",
    "unit": "%",
    "description": "Capacity Factor of Solar PV (2035)",
    "isFormula": false
  },
  "viii_cf_pv_2040": {
    "excelCell": "VIII!M86",
    "excelRow": 86,
    "sheet": "VIII",
    "unit": "%",
    "description": "Capacity Factor of Solar PV (2040)",
    "isFormula": false
  },
  "viii_cf_pv_2045": {
    "excelCell": "VIII!N86",
    "excelRow": 86,
    "sheet": "VIII",
    "unit": "%",
    "description": "Capacity Factor of Solar PV (2045)",
    "isFormula": false
  },
  "viii_cf_pv_2047": {
    "excelCell": "VIII!O86",
    "excelRow": 86,
    "sheet": "VIII",
    "unit": "%",
    "description": "Capacity Factor of Solar PV (2047)",
    "isFormula": false
  },
  "viii_cf_pv_2050": {
    "excelCell": "VIII!P86",
    "excelRow": 86,
    "sheet": "VIII",
    "unit": "%",
    "description": "Capacity Factor of Solar PV (2050)",
    "isFormula": false
  },
  "viii_cf_pv_2055": {
    "excelCell": "VIII!Q86",
    "excelRow": 86,
    "sheet": "VIII",
    "unit": "%",
    "description": "Capacity Factor of Solar PV (2055)",
    "isFormula": false
  },
  "viii_cf_pv_2060": {
    "excelCell": "VIII!R86",
    "excelRow": 86,
    "sheet": "VIII",
    "unit": "%",
    "description": "Capacity Factor of Solar PV (2060)",
    "isFormula": false
  },
  "viii_cf_pv_2065": {
    "excelCell": "VIII!S86",
    "excelRow": 86,
    "sheet": "VIII",
    "unit": "%",
    "description": "Capacity Factor of Solar PV (2065)",
    "isFormula": false
  },
  "viii_cf_pv_2070": {
    "excelCell": "VIII!T86",
    "excelRow": 86,
    "sheet": "VIII",
    "unit": "%",
    "description": "Capacity Factor of Solar PV (2070)",
    "isFormula": false
  },
  "viii_cf_wind_2021": {
    "excelCell": "VIII!H89",
    "excelRow": 89,
    "sheet": "VIII",
    "unit": "%",
    "description": "Capacity Factor of Standalone Wind (2021)",
    "isFormula": false
  },
  "viii_cf_wind_2022": {
    "excelCell": "VIII!I89",
    "excelRow": 89,
    "sheet": "VIII",
    "unit": "%",
    "description": "Capacity Factor of Standalone Wind (2022)",
    "isFormula": false
  },
  "viii_cf_wind_2023": {
    "excelCell": "VIII!J89",
    "excelRow": 89,
    "sheet": "VIII",
    "unit": "%",
    "description": "Capacity Factor of Standalone Wind (2023)",
    "isFormula": false
  },
  "viii_cf_wind_2030": {
    "excelCell": "VIII!K89",
    "excelRow": 89,
    "sheet": "VIII",
    "unit": "%",
    "description": "Capacity Factor of Standalone Wind (2030)",
    "isFormula": false
  },
  "viii_cf_wind_2035": {
    "excelCell": "VIII!L89",
    "excelRow": 89,
    "sheet": "VIII",
    "unit": "%",
    "description": "Capacity Factor of Standalone Wind (2035)",
    "isFormula": false
  },
  "viii_cf_wind_2040": {
    "excelCell": "VIII!M89",
    "excelRow": 89,
    "sheet": "VIII",
    "unit": "%",
    "description": "Capacity Factor of Standalone Wind (2040)",
    "isFormula": false
  },
  "viii_cf_wind_2045": {
    "excelCell": "VIII!N89",
    "excelRow": 89,
    "sheet": "VIII",
    "unit": "%",
    "description": "Capacity Factor of Standalone Wind (2045)",
    "isFormula": false
  },
  "viii_cf_wind_2047": {
    "excelCell": "VIII!O89",
    "excelRow": 89,
    "sheet": "VIII",
    "unit": "%",
    "description": "Capacity Factor of Standalone Wind (2047)",
    "isFormula": false
  },
  "viii_cf_wind_2050": {
    "excelCell": "VIII!P89",
    "excelRow": 89,
    "sheet": "VIII",
    "unit": "%",
    "description": "Capacity Factor of Standalone Wind (2050)",
    "isFormula": false
  },
  "viii_cf_wind_2055": {
    "excelCell": "VIII!Q89",
    "excelRow": 89,
    "sheet": "VIII",
    "unit": "%",
    "description": "Capacity Factor of Standalone Wind (2055)",
    "isFormula": false
  },
  "viii_cf_wind_2060": {
    "excelCell": "VIII!R89",
    "excelRow": 89,
    "sheet": "VIII",
    "unit": "%",
    "description": "Capacity Factor of Standalone Wind (2060)",
    "isFormula": false
  },
  "viii_cf_wind_2065": {
    "excelCell": "VIII!S89",
    "excelRow": 89,
    "sheet": "VIII",
    "unit": "%",
    "description": "Capacity Factor of Standalone Wind (2065)",
    "isFormula": false
  },
  "viii_cf_wind_2070": {
    "excelCell": "VIII!T89",
    "excelRow": 89,
    "sheet": "VIII",
    "unit": "%",
    "description": "Capacity Factor of Standalone Wind (2070)",
    "isFormula": false
  },
  "viii_cf_hybrid_2021": {
    "excelCell": "VIII!H92",
    "excelRow": 92,
    "sheet": "VIII",
    "unit": "%",
    "description": "Capacity Factor of Hybrid Solar-Wind (2021)",
    "isFormula": false
  },
  "viii_cf_hybrid_2022": {
    "excelCell": "VIII!I92",
    "excelRow": 92,
    "sheet": "VIII",
    "unit": "%",
    "description": "Capacity Factor of Hybrid Solar-Wind (2022)",
    "isFormula": false
  },
  "viii_cf_hybrid_2023": {
    "excelCell": "VIII!J92",
    "excelRow": 92,
    "sheet": "VIII",
    "unit": "%",
    "description": "Capacity Factor of Hybrid Solar-Wind (2023)",
    "isFormula": false
  },
  "viii_cf_hybrid_2030": {
    "excelCell": "VIII!K92",
    "excelRow": 92,
    "sheet": "VIII",
    "unit": "%",
    "description": "Capacity Factor of Hybrid Solar-Wind (2030)",
    "isFormula": false
  },
  "viii_cf_hybrid_2035": {
    "excelCell": "VIII!L92",
    "excelRow": 92,
    "sheet": "VIII",
    "unit": "%",
    "description": "Capacity Factor of Hybrid Solar-Wind (2035)",
    "isFormula": false
  },
  "viii_cf_hybrid_2040": {
    "excelCell": "VIII!M92",
    "excelRow": 92,
    "sheet": "VIII",
    "unit": "%",
    "description": "Capacity Factor of Hybrid Solar-Wind (2040)",
    "isFormula": false
  },
  "viii_cf_hybrid_2045": {
    "excelCell": "VIII!N92",
    "excelRow": 92,
    "sheet": "VIII",
    "unit": "%",
    "description": "Capacity Factor of Hybrid Solar-Wind (2045)",
    "isFormula": false
  },
  "viii_cf_hybrid_2047": {
    "excelCell": "VIII!O92",
    "excelRow": 92,
    "sheet": "VIII",
    "unit": "%",
    "description": "Capacity Factor of Hybrid Solar-Wind (2047)",
    "isFormula": false
  },
  "viii_cf_hybrid_2050": {
    "excelCell": "VIII!P92",
    "excelRow": 92,
    "sheet": "VIII",
    "unit": "%",
    "description": "Capacity Factor of Hybrid Solar-Wind (2050)",
    "isFormula": false
  },
  "viii_cf_hybrid_2055": {
    "excelCell": "VIII!Q92",
    "excelRow": 92,
    "sheet": "VIII",
    "unit": "%",
    "description": "Capacity Factor of Hybrid Solar-Wind (2055)",
    "isFormula": false
  },
  "viii_cf_hybrid_2060": {
    "excelCell": "VIII!R92",
    "excelRow": 92,
    "sheet": "VIII",
    "unit": "%",
    "description": "Capacity Factor of Hybrid Solar-Wind (2060)",
    "isFormula": false
  },
  "viii_cf_hybrid_2065": {
    "excelCell": "VIII!S92",
    "excelRow": 92,
    "sheet": "VIII",
    "unit": "%",
    "description": "Capacity Factor of Hybrid Solar-Wind (2065)",
    "isFormula": false
  },
  "viii_cf_hybrid_2070": {
    "excelCell": "VIII!T92",
    "excelRow": 92,
    "sheet": "VIII",
    "unit": "%",
    "description": "Capacity Factor of Hybrid Solar-Wind (2070)",
    "isFormula": false
  },
  "viii_hybrid_solar_share_2021": {
    "excelCell": "VIII!H94",
    "excelRow": 94,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Solar in Hybrid (2021)",
    "isFormula": false
  },
  "viii_hybrid_solar_share_2022": {
    "excelCell": "VIII!I94",
    "excelRow": 94,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Solar in Hybrid (2022)",
    "isFormula": false
  },
  "viii_hybrid_solar_share_2023": {
    "excelCell": "VIII!J94",
    "excelRow": 94,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Solar in Hybrid (2023)",
    "isFormula": false
  },
  "viii_hybrid_solar_share_2030": {
    "excelCell": "VIII!K94",
    "excelRow": 94,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Solar in Hybrid (2030)",
    "isFormula": false
  },
  "viii_hybrid_solar_share_2035": {
    "excelCell": "VIII!L94",
    "excelRow": 94,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Solar in Hybrid (2035)",
    "isFormula": false
  },
  "viii_hybrid_solar_share_2040": {
    "excelCell": "VIII!M94",
    "excelRow": 94,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Solar in Hybrid (2040)",
    "isFormula": false
  },
  "viii_hybrid_solar_share_2045": {
    "excelCell": "VIII!N94",
    "excelRow": 94,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Solar in Hybrid (2045)",
    "isFormula": false
  },
  "viii_hybrid_solar_share_2047": {
    "excelCell": "VIII!O94",
    "excelRow": 94,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Solar in Hybrid (2047)",
    "isFormula": false
  },
  "viii_hybrid_solar_share_2050": {
    "excelCell": "VIII!P94",
    "excelRow": 94,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Solar in Hybrid (2050)",
    "isFormula": false
  },
  "viii_hybrid_solar_share_2055": {
    "excelCell": "VIII!Q94",
    "excelRow": 94,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Solar in Hybrid (2055)",
    "isFormula": false
  },
  "viii_hybrid_solar_share_2060": {
    "excelCell": "VIII!R94",
    "excelRow": 94,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Solar in Hybrid (2060)",
    "isFormula": false
  },
  "viii_hybrid_solar_share_2065": {
    "excelCell": "VIII!S94",
    "excelRow": 94,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Solar in Hybrid (2065)",
    "isFormula": false
  },
  "viii_hybrid_solar_share_2070": {
    "excelCell": "VIII!T94",
    "excelRow": 94,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Solar in Hybrid (2070)",
    "isFormula": false
  },
  "viii_hybrid_wind_share_2021": {
    "excelCell": "VIII!H95",
    "excelRow": 95,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Wind in Hybrid (2021)",
    "isFormula": false
  },
  "viii_hybrid_wind_share_2022": {
    "excelCell": "VIII!I95",
    "excelRow": 95,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Wind in Hybrid (2022)",
    "isFormula": false
  },
  "viii_hybrid_wind_share_2023": {
    "excelCell": "VIII!J95",
    "excelRow": 95,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Wind in Hybrid (2023)",
    "isFormula": false
  },
  "viii_hybrid_wind_share_2030": {
    "excelCell": "VIII!K95",
    "excelRow": 95,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Wind in Hybrid (2030)",
    "isFormula": false
  },
  "viii_hybrid_wind_share_2035": {
    "excelCell": "VIII!L95",
    "excelRow": 95,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Wind in Hybrid (2035)",
    "isFormula": false
  },
  "viii_hybrid_wind_share_2040": {
    "excelCell": "VIII!M95",
    "excelRow": 95,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Wind in Hybrid (2040)",
    "isFormula": false
  },
  "viii_hybrid_wind_share_2045": {
    "excelCell": "VIII!N95",
    "excelRow": 95,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Wind in Hybrid (2045)",
    "isFormula": false
  },
  "viii_hybrid_wind_share_2047": {
    "excelCell": "VIII!O95",
    "excelRow": 95,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Wind in Hybrid (2047)",
    "isFormula": false
  },
  "viii_hybrid_wind_share_2050": {
    "excelCell": "VIII!P95",
    "excelRow": 95,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Wind in Hybrid (2050)",
    "isFormula": false
  },
  "viii_hybrid_wind_share_2055": {
    "excelCell": "VIII!Q95",
    "excelRow": 95,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Wind in Hybrid (2055)",
    "isFormula": false
  },
  "viii_hybrid_wind_share_2060": {
    "excelCell": "VIII!R95",
    "excelRow": 95,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Wind in Hybrid (2060)",
    "isFormula": false
  },
  "viii_hybrid_wind_share_2065": {
    "excelCell": "VIII!S95",
    "excelRow": 95,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Wind in Hybrid (2065)",
    "isFormula": false
  },
  "viii_hybrid_wind_share_2070": {
    "excelCell": "VIII!T95",
    "excelRow": 95,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Wind in Hybrid (2070)",
    "isFormula": false
  },
  "viii_hybrid_storage_share_2021": {
    "excelCell": "VIII!H96",
    "excelRow": 96,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Storage Capacity in Hybrid (2021)",
    "isFormula": false
  },
  "viii_hybrid_storage_share_2022": {
    "excelCell": "VIII!I96",
    "excelRow": 96,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Storage Capacity in Hybrid (2022)",
    "isFormula": false
  },
  "viii_hybrid_storage_share_2023": {
    "excelCell": "VIII!J96",
    "excelRow": 96,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Storage Capacity in Hybrid (2023)",
    "isFormula": false
  },
  "viii_hybrid_storage_share_2030": {
    "excelCell": "VIII!K96",
    "excelRow": 96,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Storage Capacity in Hybrid (2030)",
    "isFormula": false
  },
  "viii_hybrid_storage_share_2035": {
    "excelCell": "VIII!L96",
    "excelRow": 96,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Storage Capacity in Hybrid (2035)",
    "isFormula": false
  },
  "viii_hybrid_storage_share_2040": {
    "excelCell": "VIII!M96",
    "excelRow": 96,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Storage Capacity in Hybrid (2040)",
    "isFormula": false
  },
  "viii_hybrid_storage_share_2045": {
    "excelCell": "VIII!N96",
    "excelRow": 96,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Storage Capacity in Hybrid (2045)",
    "isFormula": false
  },
  "viii_hybrid_storage_share_2047": {
    "excelCell": "VIII!O96",
    "excelRow": 96,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Storage Capacity in Hybrid (2047)",
    "isFormula": false
  },
  "viii_hybrid_storage_share_2050": {
    "excelCell": "VIII!P96",
    "excelRow": 96,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Storage Capacity in Hybrid (2050)",
    "isFormula": false
  },
  "viii_hybrid_storage_share_2055": {
    "excelCell": "VIII!Q96",
    "excelRow": 96,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Storage Capacity in Hybrid (2055)",
    "isFormula": false
  },
  "viii_hybrid_storage_share_2060": {
    "excelCell": "VIII!R96",
    "excelRow": 96,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Storage Capacity in Hybrid (2060)",
    "isFormula": false
  },
  "viii_hybrid_storage_share_2065": {
    "excelCell": "VIII!S96",
    "excelRow": 96,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Storage Capacity in Hybrid (2065)",
    "isFormula": false
  },
  "viii_hybrid_storage_share_2070": {
    "excelCell": "VIII!T96",
    "excelRow": 96,
    "sheet": "VIII",
    "unit": "%",
    "description": "Share of Storage Capacity in Hybrid (2070)",
    "isFormula": false
  },
  "viii_prod_cost_low_rtc_2021": {
    "excelCell": "VIII!H143",
    "excelRow": 143,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Low (RTC) (2021)",
    "isFormula": false
  },
  "viii_prod_cost_low_rtc_2022": {
    "excelCell": "VIII!I143",
    "excelRow": 143,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Low (RTC) (2022)",
    "isFormula": false
  },
  "viii_prod_cost_low_rtc_2023": {
    "excelCell": "VIII!J143",
    "excelRow": 143,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Low (RTC) (2023)",
    "isFormula": false
  },
  "viii_prod_cost_low_rtc_2030": {
    "excelCell": "VIII!K143",
    "excelRow": 143,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Low (RTC) (2030)",
    "isFormula": false
  },
  "viii_prod_cost_low_rtc_2035": {
    "excelCell": "VIII!L143",
    "excelRow": 143,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Low (RTC) (2035)",
    "isFormula": false
  },
  "viii_prod_cost_low_rtc_2040": {
    "excelCell": "VIII!M143",
    "excelRow": 143,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Low (RTC) (2040)",
    "isFormula": false
  },
  "viii_prod_cost_low_rtc_2045": {
    "excelCell": "VIII!N143",
    "excelRow": 143,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Low (RTC) (2045)",
    "isFormula": false
  },
  "viii_prod_cost_low_rtc_2047": {
    "excelCell": "VIII!O143",
    "excelRow": 143,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Low (RTC) (2047)",
    "isFormula": false
  },
  "viii_prod_cost_low_rtc_2050": {
    "excelCell": "VIII!P143",
    "excelRow": 143,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Low (RTC) (2050)",
    "isFormula": false
  },
  "viii_prod_cost_low_rtc_2055": {
    "excelCell": "VIII!Q143",
    "excelRow": 143,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Low (RTC) (2055)",
    "isFormula": false
  },
  "viii_prod_cost_low_rtc_2060": {
    "excelCell": "VIII!R143",
    "excelRow": 143,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Low (RTC) (2060)",
    "isFormula": false
  },
  "viii_prod_cost_low_rtc_2065": {
    "excelCell": "VIII!S143",
    "excelRow": 143,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Low (RTC) (2065)",
    "isFormula": false
  },
  "viii_prod_cost_low_rtc_2070": {
    "excelCell": "VIII!T143",
    "excelRow": 143,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Low (RTC) (2070)",
    "isFormula": false
  },
  "viii_prod_cost_low_pv_2021": {
    "excelCell": "VIII!H144",
    "excelRow": 144,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Low (Standalone PV) (2021)",
    "isFormula": false
  },
  "viii_prod_cost_low_pv_2022": {
    "excelCell": "VIII!I144",
    "excelRow": 144,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Low (Standalone PV) (2022)",
    "isFormula": false
  },
  "viii_prod_cost_low_pv_2023": {
    "excelCell": "VIII!J144",
    "excelRow": 144,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Low (Standalone PV) (2023)",
    "isFormula": false
  },
  "viii_prod_cost_low_pv_2030": {
    "excelCell": "VIII!K144",
    "excelRow": 144,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Low (Standalone PV) (2030)",
    "isFormula": false
  },
  "viii_prod_cost_low_pv_2035": {
    "excelCell": "VIII!L144",
    "excelRow": 144,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Low (Standalone PV) (2035)",
    "isFormula": false
  },
  "viii_prod_cost_low_pv_2040": {
    "excelCell": "VIII!M144",
    "excelRow": 144,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Low (Standalone PV) (2040)",
    "isFormula": false
  },
  "viii_prod_cost_low_pv_2045": {
    "excelCell": "VIII!N144",
    "excelRow": 144,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Low (Standalone PV) (2045)",
    "isFormula": false
  },
  "viii_prod_cost_low_pv_2047": {
    "excelCell": "VIII!O144",
    "excelRow": 144,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Low (Standalone PV) (2047)",
    "isFormula": false
  },
  "viii_prod_cost_low_pv_2050": {
    "excelCell": "VIII!P144",
    "excelRow": 144,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Low (Standalone PV) (2050)",
    "isFormula": false
  },
  "viii_prod_cost_low_pv_2055": {
    "excelCell": "VIII!Q144",
    "excelRow": 144,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Low (Standalone PV) (2055)",
    "isFormula": false
  },
  "viii_prod_cost_low_pv_2060": {
    "excelCell": "VIII!R144",
    "excelRow": 144,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Low (Standalone PV) (2060)",
    "isFormula": false
  },
  "viii_prod_cost_low_pv_2065": {
    "excelCell": "VIII!S144",
    "excelRow": 144,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Low (Standalone PV) (2065)",
    "isFormula": false
  },
  "viii_prod_cost_low_pv_2070": {
    "excelCell": "VIII!T144",
    "excelRow": 144,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Low (Standalone PV) (2070)",
    "isFormula": false
  },
  "viii_prod_cost_low_wind_2021": {
    "excelCell": "VIII!H145",
    "excelRow": 145,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Low (Standalone Wind) (2021)",
    "isFormula": false
  },
  "viii_prod_cost_low_wind_2022": {
    "excelCell": "VIII!I145",
    "excelRow": 145,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Low (Standalone Wind) (2022)",
    "isFormula": false
  },
  "viii_prod_cost_low_wind_2023": {
    "excelCell": "VIII!J145",
    "excelRow": 145,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Low (Standalone Wind) (2023)",
    "isFormula": false
  },
  "viii_prod_cost_low_wind_2030": {
    "excelCell": "VIII!K145",
    "excelRow": 145,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Low (Standalone Wind) (2030)",
    "isFormula": false
  },
  "viii_prod_cost_low_wind_2035": {
    "excelCell": "VIII!L145",
    "excelRow": 145,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Low (Standalone Wind) (2035)",
    "isFormula": false
  },
  "viii_prod_cost_low_wind_2040": {
    "excelCell": "VIII!M145",
    "excelRow": 145,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Low (Standalone Wind) (2040)",
    "isFormula": false
  },
  "viii_prod_cost_low_wind_2045": {
    "excelCell": "VIII!N145",
    "excelRow": 145,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Low (Standalone Wind) (2045)",
    "isFormula": false
  },
  "viii_prod_cost_low_wind_2047": {
    "excelCell": "VIII!O145",
    "excelRow": 145,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Low (Standalone Wind) (2047)",
    "isFormula": false
  },
  "viii_prod_cost_low_wind_2050": {
    "excelCell": "VIII!P145",
    "excelRow": 145,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Low (Standalone Wind) (2050)",
    "isFormula": false
  },
  "viii_prod_cost_low_wind_2055": {
    "excelCell": "VIII!Q145",
    "excelRow": 145,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Low (Standalone Wind) (2055)",
    "isFormula": false
  },
  "viii_prod_cost_low_wind_2060": {
    "excelCell": "VIII!R145",
    "excelRow": 145,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Low (Standalone Wind) (2060)",
    "isFormula": false
  },
  "viii_prod_cost_low_wind_2065": {
    "excelCell": "VIII!S145",
    "excelRow": 145,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Low (Standalone Wind) (2065)",
    "isFormula": false
  },
  "viii_prod_cost_low_wind_2070": {
    "excelCell": "VIII!T145",
    "excelRow": 145,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Low (Standalone Wind) (2070)",
    "isFormula": false
  },
  "viii_prod_cost_point_rtc_2021": {
    "excelCell": "VIII!H148",
    "excelRow": 148,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Point (RTC) (2021)",
    "isFormula": false
  },
  "viii_prod_cost_point_rtc_2022": {
    "excelCell": "VIII!I148",
    "excelRow": 148,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Point (RTC) (2022)",
    "isFormula": false
  },
  "viii_prod_cost_point_rtc_2023": {
    "excelCell": "VIII!J148",
    "excelRow": 148,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Point (RTC) (2023)",
    "isFormula": false
  },
  "viii_prod_cost_point_rtc_2030": {
    "excelCell": "VIII!K148",
    "excelRow": 148,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Point (RTC) (2030)",
    "isFormula": false
  },
  "viii_prod_cost_point_rtc_2035": {
    "excelCell": "VIII!L148",
    "excelRow": 148,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Point (RTC) (2035)",
    "isFormula": false
  },
  "viii_prod_cost_point_rtc_2040": {
    "excelCell": "VIII!M148",
    "excelRow": 148,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Point (RTC) (2040)",
    "isFormula": false
  },
  "viii_prod_cost_point_rtc_2045": {
    "excelCell": "VIII!N148",
    "excelRow": 148,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Point (RTC) (2045)",
    "isFormula": false
  },
  "viii_prod_cost_point_rtc_2047": {
    "excelCell": "VIII!O148",
    "excelRow": 148,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Point (RTC) (2047)",
    "isFormula": false
  },
  "viii_prod_cost_point_rtc_2050": {
    "excelCell": "VIII!P148",
    "excelRow": 148,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Point (RTC) (2050)",
    "isFormula": false
  },
  "viii_prod_cost_point_rtc_2055": {
    "excelCell": "VIII!Q148",
    "excelRow": 148,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Point (RTC) (2055)",
    "isFormula": false
  },
  "viii_prod_cost_point_rtc_2060": {
    "excelCell": "VIII!R148",
    "excelRow": 148,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Point (RTC) (2060)",
    "isFormula": false
  },
  "viii_prod_cost_point_rtc_2065": {
    "excelCell": "VIII!S148",
    "excelRow": 148,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Point (RTC) (2065)",
    "isFormula": false
  },
  "viii_prod_cost_point_rtc_2070": {
    "excelCell": "VIII!T148",
    "excelRow": 148,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Point (RTC) (2070)",
    "isFormula": false
  },
  "viii_prod_cost_point_pv_2021": {
    "excelCell": "VIII!H149",
    "excelRow": 149,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Point (Standalone PV) (2021)",
    "isFormula": false
  },
  "viii_prod_cost_point_pv_2022": {
    "excelCell": "VIII!I149",
    "excelRow": 149,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Point (Standalone PV) (2022)",
    "isFormula": false
  },
  "viii_prod_cost_point_pv_2023": {
    "excelCell": "VIII!J149",
    "excelRow": 149,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Point (Standalone PV) (2023)",
    "isFormula": false
  },
  "viii_prod_cost_point_pv_2030": {
    "excelCell": "VIII!K149",
    "excelRow": 149,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Point (Standalone PV) (2030)",
    "isFormula": false
  },
  "viii_prod_cost_point_pv_2035": {
    "excelCell": "VIII!L149",
    "excelRow": 149,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Point (Standalone PV) (2035)",
    "isFormula": false
  },
  "viii_prod_cost_point_pv_2040": {
    "excelCell": "VIII!M149",
    "excelRow": 149,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Point (Standalone PV) (2040)",
    "isFormula": false
  },
  "viii_prod_cost_point_pv_2045": {
    "excelCell": "VIII!N149",
    "excelRow": 149,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Point (Standalone PV) (2045)",
    "isFormula": false
  },
  "viii_prod_cost_point_pv_2047": {
    "excelCell": "VIII!O149",
    "excelRow": 149,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Point (Standalone PV) (2047)",
    "isFormula": false
  },
  "viii_prod_cost_point_pv_2050": {
    "excelCell": "VIII!P149",
    "excelRow": 149,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Point (Standalone PV) (2050)",
    "isFormula": false
  },
  "viii_prod_cost_point_pv_2055": {
    "excelCell": "VIII!Q149",
    "excelRow": 149,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Point (Standalone PV) (2055)",
    "isFormula": false
  },
  "viii_prod_cost_point_pv_2060": {
    "excelCell": "VIII!R149",
    "excelRow": 149,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Point (Standalone PV) (2060)",
    "isFormula": false
  },
  "viii_prod_cost_point_pv_2065": {
    "excelCell": "VIII!S149",
    "excelRow": 149,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Point (Standalone PV) (2065)",
    "isFormula": false
  },
  "viii_prod_cost_point_pv_2070": {
    "excelCell": "VIII!T149",
    "excelRow": 149,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Point (Standalone PV) (2070)",
    "isFormula": false
  },
  "viii_prod_cost_point_wind_2021": {
    "excelCell": "VIII!H150",
    "excelRow": 150,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Point (Standalone Wind) (2021)",
    "isFormula": false
  },
  "viii_prod_cost_point_wind_2022": {
    "excelCell": "VIII!I150",
    "excelRow": 150,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Point (Standalone Wind) (2022)",
    "isFormula": false
  },
  "viii_prod_cost_point_wind_2023": {
    "excelCell": "VIII!J150",
    "excelRow": 150,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Point (Standalone Wind) (2023)",
    "isFormula": false
  },
  "viii_prod_cost_point_wind_2030": {
    "excelCell": "VIII!K150",
    "excelRow": 150,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Point (Standalone Wind) (2030)",
    "isFormula": false
  },
  "viii_prod_cost_point_wind_2035": {
    "excelCell": "VIII!L150",
    "excelRow": 150,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Point (Standalone Wind) (2035)",
    "isFormula": false
  },
  "viii_prod_cost_point_wind_2040": {
    "excelCell": "VIII!M150",
    "excelRow": 150,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Point (Standalone Wind) (2040)",
    "isFormula": false
  },
  "viii_prod_cost_point_wind_2045": {
    "excelCell": "VIII!N150",
    "excelRow": 150,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Point (Standalone Wind) (2045)",
    "isFormula": false
  },
  "viii_prod_cost_point_wind_2047": {
    "excelCell": "VIII!O150",
    "excelRow": 150,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Point (Standalone Wind) (2047)",
    "isFormula": false
  },
  "viii_prod_cost_point_wind_2050": {
    "excelCell": "VIII!P150",
    "excelRow": 150,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Point (Standalone Wind) (2050)",
    "isFormula": false
  },
  "viii_prod_cost_point_wind_2055": {
    "excelCell": "VIII!Q150",
    "excelRow": 150,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Point (Standalone Wind) (2055)",
    "isFormula": false
  },
  "viii_prod_cost_point_wind_2060": {
    "excelCell": "VIII!R150",
    "excelRow": 150,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Point (Standalone Wind) (2060)",
    "isFormula": false
  },
  "viii_prod_cost_point_wind_2065": {
    "excelCell": "VIII!S150",
    "excelRow": 150,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Point (Standalone Wind) (2065)",
    "isFormula": false
  },
  "viii_prod_cost_point_wind_2070": {
    "excelCell": "VIII!T150",
    "excelRow": 150,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost Point (Standalone Wind) (2070)",
    "isFormula": false
  },
  "viii_prod_cost_high_rtc_2021": {
    "excelCell": "VIII!H153",
    "excelRow": 153,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost High (RTC) (2021)",
    "isFormula": false
  },
  "viii_prod_cost_high_rtc_2022": {
    "excelCell": "VIII!I153",
    "excelRow": 153,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost High (RTC) (2022)",
    "isFormula": false
  },
  "viii_prod_cost_high_rtc_2023": {
    "excelCell": "VIII!J153",
    "excelRow": 153,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost High (RTC) (2023)",
    "isFormula": false
  },
  "viii_prod_cost_high_rtc_2030": {
    "excelCell": "VIII!K153",
    "excelRow": 153,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost High (RTC) (2030)",
    "isFormula": false
  },
  "viii_prod_cost_high_rtc_2035": {
    "excelCell": "VIII!L153",
    "excelRow": 153,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost High (RTC) (2035)",
    "isFormula": false
  },
  "viii_prod_cost_high_rtc_2040": {
    "excelCell": "VIII!M153",
    "excelRow": 153,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost High (RTC) (2040)",
    "isFormula": false
  },
  "viii_prod_cost_high_rtc_2045": {
    "excelCell": "VIII!N153",
    "excelRow": 153,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost High (RTC) (2045)",
    "isFormula": false
  },
  "viii_prod_cost_high_rtc_2047": {
    "excelCell": "VIII!O153",
    "excelRow": 153,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost High (RTC) (2047)",
    "isFormula": false
  },
  "viii_prod_cost_high_rtc_2050": {
    "excelCell": "VIII!P153",
    "excelRow": 153,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost High (RTC) (2050)",
    "isFormula": false
  },
  "viii_prod_cost_high_rtc_2055": {
    "excelCell": "VIII!Q153",
    "excelRow": 153,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost High (RTC) (2055)",
    "isFormula": false
  },
  "viii_prod_cost_high_rtc_2060": {
    "excelCell": "VIII!R153",
    "excelRow": 153,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost High (RTC) (2060)",
    "isFormula": false
  },
  "viii_prod_cost_high_rtc_2065": {
    "excelCell": "VIII!S153",
    "excelRow": 153,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost High (RTC) (2065)",
    "isFormula": false
  },
  "viii_prod_cost_high_rtc_2070": {
    "excelCell": "VIII!T153",
    "excelRow": 153,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost High (RTC) (2070)",
    "isFormula": false
  },
  "viii_prod_cost_high_pv_2021": {
    "excelCell": "VIII!H154",
    "excelRow": 154,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost High (Standalone PV) (2021)",
    "isFormula": false
  },
  "viii_prod_cost_high_pv_2022": {
    "excelCell": "VIII!I154",
    "excelRow": 154,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost High (Standalone PV) (2022)",
    "isFormula": false
  },
  "viii_prod_cost_high_pv_2023": {
    "excelCell": "VIII!J154",
    "excelRow": 154,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost High (Standalone PV) (2023)",
    "isFormula": false
  },
  "viii_prod_cost_high_pv_2030": {
    "excelCell": "VIII!K154",
    "excelRow": 154,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost High (Standalone PV) (2030)",
    "isFormula": false
  },
  "viii_prod_cost_high_pv_2035": {
    "excelCell": "VIII!L154",
    "excelRow": 154,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost High (Standalone PV) (2035)",
    "isFormula": false
  },
  "viii_prod_cost_high_pv_2040": {
    "excelCell": "VIII!M154",
    "excelRow": 154,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost High (Standalone PV) (2040)",
    "isFormula": false
  },
  "viii_prod_cost_high_pv_2045": {
    "excelCell": "VIII!N154",
    "excelRow": 154,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost High (Standalone PV) (2045)",
    "isFormula": false
  },
  "viii_prod_cost_high_pv_2047": {
    "excelCell": "VIII!O154",
    "excelRow": 154,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost High (Standalone PV) (2047)",
    "isFormula": false
  },
  "viii_prod_cost_high_pv_2050": {
    "excelCell": "VIII!P154",
    "excelRow": 154,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost High (Standalone PV) (2050)",
    "isFormula": false
  },
  "viii_prod_cost_high_pv_2055": {
    "excelCell": "VIII!Q154",
    "excelRow": 154,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost High (Standalone PV) (2055)",
    "isFormula": false
  },
  "viii_prod_cost_high_pv_2060": {
    "excelCell": "VIII!R154",
    "excelRow": 154,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost High (Standalone PV) (2060)",
    "isFormula": false
  },
  "viii_prod_cost_high_pv_2065": {
    "excelCell": "VIII!S154",
    "excelRow": 154,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost High (Standalone PV) (2065)",
    "isFormula": false
  },
  "viii_prod_cost_high_pv_2070": {
    "excelCell": "VIII!T154",
    "excelRow": 154,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost High (Standalone PV) (2070)",
    "isFormula": false
  },
  "viii_prod_cost_high_wind_2021": {
    "excelCell": "VIII!H155",
    "excelRow": 155,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost High (Standalone Wind) (2021)",
    "isFormula": false
  },
  "viii_prod_cost_high_wind_2022": {
    "excelCell": "VIII!I155",
    "excelRow": 155,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost High (Standalone Wind) (2022)",
    "isFormula": false
  },
  "viii_prod_cost_high_wind_2023": {
    "excelCell": "VIII!J155",
    "excelRow": 155,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost High (Standalone Wind) (2023)",
    "isFormula": false
  },
  "viii_prod_cost_high_wind_2030": {
    "excelCell": "VIII!K155",
    "excelRow": 155,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost High (Standalone Wind) (2030)",
    "isFormula": false
  },
  "viii_prod_cost_high_wind_2035": {
    "excelCell": "VIII!L155",
    "excelRow": 155,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost High (Standalone Wind) (2035)",
    "isFormula": false
  },
  "viii_prod_cost_high_wind_2040": {
    "excelCell": "VIII!M155",
    "excelRow": 155,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost High (Standalone Wind) (2040)",
    "isFormula": false
  },
  "viii_prod_cost_high_wind_2045": {
    "excelCell": "VIII!N155",
    "excelRow": 155,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost High (Standalone Wind) (2045)",
    "isFormula": false
  },
  "viii_prod_cost_high_wind_2047": {
    "excelCell": "VIII!O155",
    "excelRow": 155,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost High (Standalone Wind) (2047)",
    "isFormula": false
  },
  "viii_prod_cost_high_wind_2050": {
    "excelCell": "VIII!P155",
    "excelRow": 155,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost High (Standalone Wind) (2050)",
    "isFormula": false
  },
  "viii_prod_cost_high_wind_2055": {
    "excelCell": "VIII!Q155",
    "excelRow": 155,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost High (Standalone Wind) (2055)",
    "isFormula": false
  },
  "viii_prod_cost_high_wind_2060": {
    "excelCell": "VIII!R155",
    "excelRow": 155,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost High (Standalone Wind) (2060)",
    "isFormula": false
  },
  "viii_prod_cost_high_wind_2065": {
    "excelCell": "VIII!S155",
    "excelRow": 155,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost High (Standalone Wind) (2065)",
    "isFormula": false
  },
  "viii_prod_cost_high_wind_2070": {
    "excelCell": "VIII!T155",
    "excelRow": 155,
    "sheet": "VIII",
    "unit": "INR Cr/TWh",
    "description": "Green H2 Production Cost High (Standalone Wind) (2070)",
    "isFormula": false
  },
  "viii_capex_pv_low_2021": {
    "excelCell": "VIII!H122",
    "excelRow": 122,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone PV Low (2021)",
    "isFormula": false
  },
  "viii_capex_pv_low_2022": {
    "excelCell": "VIII!I122",
    "excelRow": 122,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone PV Low (2022)",
    "isFormula": false
  },
  "viii_capex_pv_low_2023": {
    "excelCell": "VIII!J122",
    "excelRow": 122,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone PV Low (2023)",
    "isFormula": false
  },
  "viii_capex_pv_low_2030": {
    "excelCell": "VIII!K122",
    "excelRow": 122,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone PV Low (2030)",
    "isFormula": false
  },
  "viii_capex_pv_low_2035": {
    "excelCell": "VIII!L122",
    "excelRow": 122,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone PV Low (2035)",
    "isFormula": false
  },
  "viii_capex_pv_low_2040": {
    "excelCell": "VIII!M122",
    "excelRow": 122,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone PV Low (2040)",
    "isFormula": false
  },
  "viii_capex_pv_low_2045": {
    "excelCell": "VIII!N122",
    "excelRow": 122,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone PV Low (2045)",
    "isFormula": false
  },
  "viii_capex_pv_low_2047": {
    "excelCell": "VIII!O122",
    "excelRow": 122,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone PV Low (2047)",
    "isFormula": false
  },
  "viii_capex_pv_low_2050": {
    "excelCell": "VIII!P122",
    "excelRow": 122,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone PV Low (2050)",
    "isFormula": false
  },
  "viii_capex_pv_low_2055": {
    "excelCell": "VIII!Q122",
    "excelRow": 122,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone PV Low (2055)",
    "isFormula": false
  },
  "viii_capex_pv_low_2060": {
    "excelCell": "VIII!R122",
    "excelRow": 122,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone PV Low (2060)",
    "isFormula": false
  },
  "viii_capex_pv_low_2065": {
    "excelCell": "VIII!S122",
    "excelRow": 122,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone PV Low (2065)",
    "isFormula": false
  },
  "viii_capex_pv_low_2070": {
    "excelCell": "VIII!T122",
    "excelRow": 122,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone PV Low (2070)",
    "isFormula": false
  },
  "viii_capex_pv_point_2021": {
    "excelCell": "VIII!H123",
    "excelRow": 123,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone PV Point (2021)",
    "isFormula": false
  },
  "viii_capex_pv_point_2022": {
    "excelCell": "VIII!I123",
    "excelRow": 123,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone PV Point (2022)",
    "isFormula": false
  },
  "viii_capex_pv_point_2023": {
    "excelCell": "VIII!J123",
    "excelRow": 123,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone PV Point (2023)",
    "isFormula": false
  },
  "viii_capex_pv_point_2030": {
    "excelCell": "VIII!K123",
    "excelRow": 123,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone PV Point (2030)",
    "isFormula": false
  },
  "viii_capex_pv_point_2035": {
    "excelCell": "VIII!L123",
    "excelRow": 123,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone PV Point (2035)",
    "isFormula": false
  },
  "viii_capex_pv_point_2040": {
    "excelCell": "VIII!M123",
    "excelRow": 123,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone PV Point (2040)",
    "isFormula": false
  },
  "viii_capex_pv_point_2045": {
    "excelCell": "VIII!N123",
    "excelRow": 123,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone PV Point (2045)",
    "isFormula": false
  },
  "viii_capex_pv_point_2047": {
    "excelCell": "VIII!O123",
    "excelRow": 123,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone PV Point (2047)",
    "isFormula": false
  },
  "viii_capex_pv_point_2050": {
    "excelCell": "VIII!P123",
    "excelRow": 123,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone PV Point (2050)",
    "isFormula": false
  },
  "viii_capex_pv_point_2055": {
    "excelCell": "VIII!Q123",
    "excelRow": 123,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone PV Point (2055)",
    "isFormula": false
  },
  "viii_capex_pv_point_2060": {
    "excelCell": "VIII!R123",
    "excelRow": 123,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone PV Point (2060)",
    "isFormula": false
  },
  "viii_capex_pv_point_2065": {
    "excelCell": "VIII!S123",
    "excelRow": 123,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone PV Point (2065)",
    "isFormula": false
  },
  "viii_capex_pv_point_2070": {
    "excelCell": "VIII!T123",
    "excelRow": 123,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone PV Point (2070)",
    "isFormula": false
  },
  "viii_capex_pv_high_2021": {
    "excelCell": "VIII!H124",
    "excelRow": 124,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone PV High (2021)",
    "isFormula": false
  },
  "viii_capex_pv_high_2022": {
    "excelCell": "VIII!I124",
    "excelRow": 124,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone PV High (2022)",
    "isFormula": false
  },
  "viii_capex_pv_high_2023": {
    "excelCell": "VIII!J124",
    "excelRow": 124,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone PV High (2023)",
    "isFormula": false
  },
  "viii_capex_pv_high_2030": {
    "excelCell": "VIII!K124",
    "excelRow": 124,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone PV High (2030)",
    "isFormula": false
  },
  "viii_capex_pv_high_2035": {
    "excelCell": "VIII!L124",
    "excelRow": 124,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone PV High (2035)",
    "isFormula": false
  },
  "viii_capex_pv_high_2040": {
    "excelCell": "VIII!M124",
    "excelRow": 124,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone PV High (2040)",
    "isFormula": false
  },
  "viii_capex_pv_high_2045": {
    "excelCell": "VIII!N124",
    "excelRow": 124,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone PV High (2045)",
    "isFormula": false
  },
  "viii_capex_pv_high_2047": {
    "excelCell": "VIII!O124",
    "excelRow": 124,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone PV High (2047)",
    "isFormula": false
  },
  "viii_capex_pv_high_2050": {
    "excelCell": "VIII!P124",
    "excelRow": 124,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone PV High (2050)",
    "isFormula": false
  },
  "viii_capex_pv_high_2055": {
    "excelCell": "VIII!Q124",
    "excelRow": 124,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone PV High (2055)",
    "isFormula": false
  },
  "viii_capex_pv_high_2060": {
    "excelCell": "VIII!R124",
    "excelRow": 124,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone PV High (2060)",
    "isFormula": false
  },
  "viii_capex_pv_high_2065": {
    "excelCell": "VIII!S124",
    "excelRow": 124,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone PV High (2065)",
    "isFormula": false
  },
  "viii_capex_pv_high_2070": {
    "excelCell": "VIII!T124",
    "excelRow": 124,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone PV High (2070)",
    "isFormula": false
  },
  "viii_opex_pv_low_2021": {
    "excelCell": "VIII!H127",
    "excelRow": 127,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone PV Low (2021)",
    "isFormula": false
  },
  "viii_opex_pv_low_2022": {
    "excelCell": "VIII!I127",
    "excelRow": 127,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone PV Low (2022)",
    "isFormula": false
  },
  "viii_opex_pv_low_2023": {
    "excelCell": "VIII!J127",
    "excelRow": 127,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone PV Low (2023)",
    "isFormula": false
  },
  "viii_opex_pv_low_2030": {
    "excelCell": "VIII!K127",
    "excelRow": 127,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone PV Low (2030)",
    "isFormula": false
  },
  "viii_opex_pv_low_2035": {
    "excelCell": "VIII!L127",
    "excelRow": 127,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone PV Low (2035)",
    "isFormula": false
  },
  "viii_opex_pv_low_2040": {
    "excelCell": "VIII!M127",
    "excelRow": 127,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone PV Low (2040)",
    "isFormula": false
  },
  "viii_opex_pv_low_2045": {
    "excelCell": "VIII!N127",
    "excelRow": 127,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone PV Low (2045)",
    "isFormula": false
  },
  "viii_opex_pv_low_2047": {
    "excelCell": "VIII!O127",
    "excelRow": 127,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone PV Low (2047)",
    "isFormula": false
  },
  "viii_opex_pv_low_2050": {
    "excelCell": "VIII!P127",
    "excelRow": 127,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone PV Low (2050)",
    "isFormula": false
  },
  "viii_opex_pv_low_2055": {
    "excelCell": "VIII!Q127",
    "excelRow": 127,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone PV Low (2055)",
    "isFormula": false
  },
  "viii_opex_pv_low_2060": {
    "excelCell": "VIII!R127",
    "excelRow": 127,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone PV Low (2060)",
    "isFormula": false
  },
  "viii_opex_pv_low_2065": {
    "excelCell": "VIII!S127",
    "excelRow": 127,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone PV Low (2065)",
    "isFormula": false
  },
  "viii_opex_pv_low_2070": {
    "excelCell": "VIII!T127",
    "excelRow": 127,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone PV Low (2070)",
    "isFormula": false
  },
  "viii_opex_pv_point_2021": {
    "excelCell": "VIII!H128",
    "excelRow": 128,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone PV Point (2021)",
    "isFormula": false
  },
  "viii_opex_pv_point_2022": {
    "excelCell": "VIII!I128",
    "excelRow": 128,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone PV Point (2022)",
    "isFormula": false
  },
  "viii_opex_pv_point_2023": {
    "excelCell": "VIII!J128",
    "excelRow": 128,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone PV Point (2023)",
    "isFormula": false
  },
  "viii_opex_pv_point_2030": {
    "excelCell": "VIII!K128",
    "excelRow": 128,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone PV Point (2030)",
    "isFormula": false
  },
  "viii_opex_pv_point_2035": {
    "excelCell": "VIII!L128",
    "excelRow": 128,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone PV Point (2035)",
    "isFormula": false
  },
  "viii_opex_pv_point_2040": {
    "excelCell": "VIII!M128",
    "excelRow": 128,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone PV Point (2040)",
    "isFormula": false
  },
  "viii_opex_pv_point_2045": {
    "excelCell": "VIII!N128",
    "excelRow": 128,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone PV Point (2045)",
    "isFormula": false
  },
  "viii_opex_pv_point_2047": {
    "excelCell": "VIII!O128",
    "excelRow": 128,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone PV Point (2047)",
    "isFormula": false
  },
  "viii_opex_pv_point_2050": {
    "excelCell": "VIII!P128",
    "excelRow": 128,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone PV Point (2050)",
    "isFormula": false
  },
  "viii_opex_pv_point_2055": {
    "excelCell": "VIII!Q128",
    "excelRow": 128,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone PV Point (2055)",
    "isFormula": false
  },
  "viii_opex_pv_point_2060": {
    "excelCell": "VIII!R128",
    "excelRow": 128,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone PV Point (2060)",
    "isFormula": false
  },
  "viii_opex_pv_point_2065": {
    "excelCell": "VIII!S128",
    "excelRow": 128,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone PV Point (2065)",
    "isFormula": false
  },
  "viii_opex_pv_point_2070": {
    "excelCell": "VIII!T128",
    "excelRow": 128,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone PV Point (2070)",
    "isFormula": false
  },
  "viii_opex_pv_high_2021": {
    "excelCell": "VIII!H129",
    "excelRow": 129,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone PV High (2021)",
    "isFormula": false
  },
  "viii_opex_pv_high_2022": {
    "excelCell": "VIII!I129",
    "excelRow": 129,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone PV High (2022)",
    "isFormula": false
  },
  "viii_opex_pv_high_2023": {
    "excelCell": "VIII!J129",
    "excelRow": 129,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone PV High (2023)",
    "isFormula": false
  },
  "viii_opex_pv_high_2030": {
    "excelCell": "VIII!K129",
    "excelRow": 129,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone PV High (2030)",
    "isFormula": false
  },
  "viii_opex_pv_high_2035": {
    "excelCell": "VIII!L129",
    "excelRow": 129,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone PV High (2035)",
    "isFormula": false
  },
  "viii_opex_pv_high_2040": {
    "excelCell": "VIII!M129",
    "excelRow": 129,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone PV High (2040)",
    "isFormula": false
  },
  "viii_opex_pv_high_2045": {
    "excelCell": "VIII!N129",
    "excelRow": 129,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone PV High (2045)",
    "isFormula": false
  },
  "viii_opex_pv_high_2047": {
    "excelCell": "VIII!O129",
    "excelRow": 129,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone PV High (2047)",
    "isFormula": false
  },
  "viii_opex_pv_high_2050": {
    "excelCell": "VIII!P129",
    "excelRow": 129,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone PV High (2050)",
    "isFormula": false
  },
  "viii_opex_pv_high_2055": {
    "excelCell": "VIII!Q129",
    "excelRow": 129,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone PV High (2055)",
    "isFormula": false
  },
  "viii_opex_pv_high_2060": {
    "excelCell": "VIII!R129",
    "excelRow": 129,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone PV High (2060)",
    "isFormula": false
  },
  "viii_opex_pv_high_2065": {
    "excelCell": "VIII!S129",
    "excelRow": 129,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone PV High (2065)",
    "isFormula": false
  },
  "viii_opex_pv_high_2070": {
    "excelCell": "VIII!T129",
    "excelRow": 129,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone PV High (2070)",
    "isFormula": false
  },
  "viii_capex_wind_low_2021": {
    "excelCell": "VIII!H132",
    "excelRow": 132,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone Wind Low (2021)",
    "isFormula": false
  },
  "viii_capex_wind_low_2022": {
    "excelCell": "VIII!I132",
    "excelRow": 132,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone Wind Low (2022)",
    "isFormula": false
  },
  "viii_capex_wind_low_2023": {
    "excelCell": "VIII!J132",
    "excelRow": 132,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone Wind Low (2023)",
    "isFormula": false
  },
  "viii_capex_wind_low_2030": {
    "excelCell": "VIII!K132",
    "excelRow": 132,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone Wind Low (2030)",
    "isFormula": false
  },
  "viii_capex_wind_low_2035": {
    "excelCell": "VIII!L132",
    "excelRow": 132,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone Wind Low (2035)",
    "isFormula": false
  },
  "viii_capex_wind_low_2040": {
    "excelCell": "VIII!M132",
    "excelRow": 132,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone Wind Low (2040)",
    "isFormula": false
  },
  "viii_capex_wind_low_2045": {
    "excelCell": "VIII!N132",
    "excelRow": 132,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone Wind Low (2045)",
    "isFormula": false
  },
  "viii_capex_wind_low_2047": {
    "excelCell": "VIII!O132",
    "excelRow": 132,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone Wind Low (2047)",
    "isFormula": false
  },
  "viii_capex_wind_low_2050": {
    "excelCell": "VIII!P132",
    "excelRow": 132,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone Wind Low (2050)",
    "isFormula": false
  },
  "viii_capex_wind_low_2055": {
    "excelCell": "VIII!Q132",
    "excelRow": 132,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone Wind Low (2055)",
    "isFormula": false
  },
  "viii_capex_wind_low_2060": {
    "excelCell": "VIII!R132",
    "excelRow": 132,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone Wind Low (2060)",
    "isFormula": false
  },
  "viii_capex_wind_low_2065": {
    "excelCell": "VIII!S132",
    "excelRow": 132,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone Wind Low (2065)",
    "isFormula": false
  },
  "viii_capex_wind_low_2070": {
    "excelCell": "VIII!T132",
    "excelRow": 132,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone Wind Low (2070)",
    "isFormula": false
  },
  "viii_capex_wind_point_2021": {
    "excelCell": "VIII!H133",
    "excelRow": 133,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone Wind Point (2021)",
    "isFormula": false
  },
  "viii_capex_wind_point_2022": {
    "excelCell": "VIII!I133",
    "excelRow": 133,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone Wind Point (2022)",
    "isFormula": false
  },
  "viii_capex_wind_point_2023": {
    "excelCell": "VIII!J133",
    "excelRow": 133,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone Wind Point (2023)",
    "isFormula": false
  },
  "viii_capex_wind_point_2030": {
    "excelCell": "VIII!K133",
    "excelRow": 133,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone Wind Point (2030)",
    "isFormula": false
  },
  "viii_capex_wind_point_2035": {
    "excelCell": "VIII!L133",
    "excelRow": 133,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone Wind Point (2035)",
    "isFormula": false
  },
  "viii_capex_wind_point_2040": {
    "excelCell": "VIII!M133",
    "excelRow": 133,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone Wind Point (2040)",
    "isFormula": false
  },
  "viii_capex_wind_point_2045": {
    "excelCell": "VIII!N133",
    "excelRow": 133,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone Wind Point (2045)",
    "isFormula": false
  },
  "viii_capex_wind_point_2047": {
    "excelCell": "VIII!O133",
    "excelRow": 133,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone Wind Point (2047)",
    "isFormula": false
  },
  "viii_capex_wind_point_2050": {
    "excelCell": "VIII!P133",
    "excelRow": 133,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone Wind Point (2050)",
    "isFormula": false
  },
  "viii_capex_wind_point_2055": {
    "excelCell": "VIII!Q133",
    "excelRow": 133,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone Wind Point (2055)",
    "isFormula": false
  },
  "viii_capex_wind_point_2060": {
    "excelCell": "VIII!R133",
    "excelRow": 133,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone Wind Point (2060)",
    "isFormula": false
  },
  "viii_capex_wind_point_2065": {
    "excelCell": "VIII!S133",
    "excelRow": 133,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone Wind Point (2065)",
    "isFormula": false
  },
  "viii_capex_wind_point_2070": {
    "excelCell": "VIII!T133",
    "excelRow": 133,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone Wind Point (2070)",
    "isFormula": false
  },
  "viii_capex_wind_high_2021": {
    "excelCell": "VIII!H134",
    "excelRow": 134,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone Wind High (2021)",
    "isFormula": false
  },
  "viii_capex_wind_high_2022": {
    "excelCell": "VIII!I134",
    "excelRow": 134,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone Wind High (2022)",
    "isFormula": false
  },
  "viii_capex_wind_high_2023": {
    "excelCell": "VIII!J134",
    "excelRow": 134,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone Wind High (2023)",
    "isFormula": false
  },
  "viii_capex_wind_high_2030": {
    "excelCell": "VIII!K134",
    "excelRow": 134,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone Wind High (2030)",
    "isFormula": false
  },
  "viii_capex_wind_high_2035": {
    "excelCell": "VIII!L134",
    "excelRow": 134,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone Wind High (2035)",
    "isFormula": false
  },
  "viii_capex_wind_high_2040": {
    "excelCell": "VIII!M134",
    "excelRow": 134,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone Wind High (2040)",
    "isFormula": false
  },
  "viii_capex_wind_high_2045": {
    "excelCell": "VIII!N134",
    "excelRow": 134,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone Wind High (2045)",
    "isFormula": false
  },
  "viii_capex_wind_high_2047": {
    "excelCell": "VIII!O134",
    "excelRow": 134,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone Wind High (2047)",
    "isFormula": false
  },
  "viii_capex_wind_high_2050": {
    "excelCell": "VIII!P134",
    "excelRow": 134,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone Wind High (2050)",
    "isFormula": false
  },
  "viii_capex_wind_high_2055": {
    "excelCell": "VIII!Q134",
    "excelRow": 134,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone Wind High (2055)",
    "isFormula": false
  },
  "viii_capex_wind_high_2060": {
    "excelCell": "VIII!R134",
    "excelRow": 134,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone Wind High (2060)",
    "isFormula": false
  },
  "viii_capex_wind_high_2065": {
    "excelCell": "VIII!S134",
    "excelRow": 134,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone Wind High (2065)",
    "isFormula": false
  },
  "viii_capex_wind_high_2070": {
    "excelCell": "VIII!T134",
    "excelRow": 134,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Capital Cost Standalone Wind High (2070)",
    "isFormula": false
  },
  "viii_opex_wind_low_2021": {
    "excelCell": "VIII!H137",
    "excelRow": 137,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone Wind Low (2021)",
    "isFormula": false
  },
  "viii_opex_wind_low_2022": {
    "excelCell": "VIII!I137",
    "excelRow": 137,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone Wind Low (2022)",
    "isFormula": false
  },
  "viii_opex_wind_low_2023": {
    "excelCell": "VIII!J137",
    "excelRow": 137,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone Wind Low (2023)",
    "isFormula": false
  },
  "viii_opex_wind_low_2030": {
    "excelCell": "VIII!K137",
    "excelRow": 137,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone Wind Low (2030)",
    "isFormula": false
  },
  "viii_opex_wind_low_2035": {
    "excelCell": "VIII!L137",
    "excelRow": 137,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone Wind Low (2035)",
    "isFormula": false
  },
  "viii_opex_wind_low_2040": {
    "excelCell": "VIII!M137",
    "excelRow": 137,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone Wind Low (2040)",
    "isFormula": false
  },
  "viii_opex_wind_low_2045": {
    "excelCell": "VIII!N137",
    "excelRow": 137,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone Wind Low (2045)",
    "isFormula": false
  },
  "viii_opex_wind_low_2047": {
    "excelCell": "VIII!O137",
    "excelRow": 137,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone Wind Low (2047)",
    "isFormula": false
  },
  "viii_opex_wind_low_2050": {
    "excelCell": "VIII!P137",
    "excelRow": 137,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone Wind Low (2050)",
    "isFormula": false
  },
  "viii_opex_wind_low_2055": {
    "excelCell": "VIII!Q137",
    "excelRow": 137,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone Wind Low (2055)",
    "isFormula": false
  },
  "viii_opex_wind_low_2060": {
    "excelCell": "VIII!R137",
    "excelRow": 137,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone Wind Low (2060)",
    "isFormula": false
  },
  "viii_opex_wind_low_2065": {
    "excelCell": "VIII!S137",
    "excelRow": 137,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone Wind Low (2065)",
    "isFormula": false
  },
  "viii_opex_wind_low_2070": {
    "excelCell": "VIII!T137",
    "excelRow": 137,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone Wind Low (2070)",
    "isFormula": false
  },
  "viii_opex_wind_point_2021": {
    "excelCell": "VIII!H138",
    "excelRow": 138,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone Wind Point (2021)",
    "isFormula": false
  },
  "viii_opex_wind_point_2022": {
    "excelCell": "VIII!I138",
    "excelRow": 138,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone Wind Point (2022)",
    "isFormula": false
  },
  "viii_opex_wind_point_2023": {
    "excelCell": "VIII!J138",
    "excelRow": 138,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone Wind Point (2023)",
    "isFormula": false
  },
  "viii_opex_wind_point_2030": {
    "excelCell": "VIII!K138",
    "excelRow": 138,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone Wind Point (2030)",
    "isFormula": false
  },
  "viii_opex_wind_point_2035": {
    "excelCell": "VIII!L138",
    "excelRow": 138,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone Wind Point (2035)",
    "isFormula": false
  },
  "viii_opex_wind_point_2040": {
    "excelCell": "VIII!M138",
    "excelRow": 138,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone Wind Point (2040)",
    "isFormula": false
  },
  "viii_opex_wind_point_2045": {
    "excelCell": "VIII!N138",
    "excelRow": 138,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone Wind Point (2045)",
    "isFormula": false
  },
  "viii_opex_wind_point_2047": {
    "excelCell": "VIII!O138",
    "excelRow": 138,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone Wind Point (2047)",
    "isFormula": false
  },
  "viii_opex_wind_point_2050": {
    "excelCell": "VIII!P138",
    "excelRow": 138,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone Wind Point (2050)",
    "isFormula": false
  },
  "viii_opex_wind_point_2055": {
    "excelCell": "VIII!Q138",
    "excelRow": 138,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone Wind Point (2055)",
    "isFormula": false
  },
  "viii_opex_wind_point_2060": {
    "excelCell": "VIII!R138",
    "excelRow": 138,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone Wind Point (2060)",
    "isFormula": false
  },
  "viii_opex_wind_point_2065": {
    "excelCell": "VIII!S138",
    "excelRow": 138,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone Wind Point (2065)",
    "isFormula": false
  },
  "viii_opex_wind_point_2070": {
    "excelCell": "VIII!T138",
    "excelRow": 138,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone Wind Point (2070)",
    "isFormula": false
  },
  "viii_opex_wind_high_2021": {
    "excelCell": "VIII!H139",
    "excelRow": 139,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone Wind High (2021)",
    "isFormula": false
  },
  "viii_opex_wind_high_2022": {
    "excelCell": "VIII!I139",
    "excelRow": 139,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone Wind High (2022)",
    "isFormula": false
  },
  "viii_opex_wind_high_2023": {
    "excelCell": "VIII!J139",
    "excelRow": 139,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone Wind High (2023)",
    "isFormula": false
  },
  "viii_opex_wind_high_2030": {
    "excelCell": "VIII!K139",
    "excelRow": 139,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone Wind High (2030)",
    "isFormula": false
  },
  "viii_opex_wind_high_2035": {
    "excelCell": "VIII!L139",
    "excelRow": 139,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone Wind High (2035)",
    "isFormula": false
  },
  "viii_opex_wind_high_2040": {
    "excelCell": "VIII!M139",
    "excelRow": 139,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone Wind High (2040)",
    "isFormula": false
  },
  "viii_opex_wind_high_2045": {
    "excelCell": "VIII!N139",
    "excelRow": 139,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone Wind High (2045)",
    "isFormula": false
  },
  "viii_opex_wind_high_2047": {
    "excelCell": "VIII!O139",
    "excelRow": 139,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone Wind High (2047)",
    "isFormula": false
  },
  "viii_opex_wind_high_2050": {
    "excelCell": "VIII!P139",
    "excelRow": 139,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone Wind High (2050)",
    "isFormula": false
  },
  "viii_opex_wind_high_2055": {
    "excelCell": "VIII!Q139",
    "excelRow": 139,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone Wind High (2055)",
    "isFormula": false
  },
  "viii_opex_wind_high_2060": {
    "excelCell": "VIII!R139",
    "excelRow": 139,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone Wind High (2060)",
    "isFormula": false
  },
  "viii_opex_wind_high_2065": {
    "excelCell": "VIII!S139",
    "excelRow": 139,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone Wind High (2065)",
    "isFormula": false
  },
  "viii_opex_wind_high_2070": {
    "excelCell": "VIII!T139",
    "excelRow": 139,
    "sheet": "VIII",
    "unit": "INR Cr/GW",
    "description": "Operating Cost Standalone Wind High (2070)",
    "isFormula": false
  },
  "viii_traj_level_1_2022": {
    "excelCell": "VIII!S197",
    "excelRow": 197,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Green H2 Adoption Trajectory Level 1 (2022)",
    "isFormula": false
  },
  "viii_traj_level_1_2030": {
    "excelCell": "VIII!T197",
    "excelRow": 197,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Green H2 Adoption Trajectory Level 1 (2030)",
    "isFormula": false
  },
  "viii_traj_level_1_2035": {
    "excelCell": "VIII!U197",
    "excelRow": 197,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Green H2 Adoption Trajectory Level 1 (2035)",
    "isFormula": false
  },
  "viii_traj_level_1_2040": {
    "excelCell": "VIII!V197",
    "excelRow": 197,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Green H2 Adoption Trajectory Level 1 (2040)",
    "isFormula": false
  },
  "viii_traj_level_1_2045": {
    "excelCell": "VIII!W197",
    "excelRow": 197,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Green H2 Adoption Trajectory Level 1 (2045)",
    "isFormula": false
  },
  "viii_traj_level_1_2047": {
    "excelCell": "VIII!X197",
    "excelRow": 197,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Green H2 Adoption Trajectory Level 1 (2047)",
    "isFormula": false
  },
  "viii_traj_level_2_2022": {
    "excelCell": "VIII!S198",
    "excelRow": 198,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Green H2 Adoption Trajectory Level 2 (2022)",
    "isFormula": false
  },
  "viii_traj_level_2_2030": {
    "excelCell": "VIII!T198",
    "excelRow": 198,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Green H2 Adoption Trajectory Level 2 (2030)",
    "isFormula": false
  },
  "viii_traj_level_2_2035": {
    "excelCell": "VIII!U198",
    "excelRow": 198,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Green H2 Adoption Trajectory Level 2 (2035)",
    "isFormula": false
  },
  "viii_traj_level_2_2040": {
    "excelCell": "VIII!V198",
    "excelRow": 198,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Green H2 Adoption Trajectory Level 2 (2040)",
    "isFormula": false
  },
  "viii_traj_level_2_2045": {
    "excelCell": "VIII!W198",
    "excelRow": 198,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Green H2 Adoption Trajectory Level 2 (2045)",
    "isFormula": false
  },
  "viii_traj_level_2_2047": {
    "excelCell": "VIII!X198",
    "excelRow": 198,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Green H2 Adoption Trajectory Level 2 (2047)",
    "isFormula": false
  },
  "viii_traj_level_3_2022": {
    "excelCell": "VIII!S199",
    "excelRow": 199,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Green H2 Adoption Trajectory Level 3 (2022)",
    "isFormula": false
  },
  "viii_traj_level_3_2030": {
    "excelCell": "VIII!T199",
    "excelRow": 199,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Green H2 Adoption Trajectory Level 3 (2030)",
    "isFormula": false
  },
  "viii_traj_level_3_2035": {
    "excelCell": "VIII!U199",
    "excelRow": 199,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Green H2 Adoption Trajectory Level 3 (2035)",
    "isFormula": false
  },
  "viii_traj_level_3_2040": {
    "excelCell": "VIII!V199",
    "excelRow": 199,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Green H2 Adoption Trajectory Level 3 (2040)",
    "isFormula": false
  },
  "viii_traj_level_3_2045": {
    "excelCell": "VIII!W199",
    "excelRow": 199,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Green H2 Adoption Trajectory Level 3 (2045)",
    "isFormula": false
  },
  "viii_traj_level_3_2047": {
    "excelCell": "VIII!X199",
    "excelRow": 199,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Green H2 Adoption Trajectory Level 3 (2047)",
    "isFormula": false
  },
  "viii_traj_level_4_2022": {
    "excelCell": "VIII!S200",
    "excelRow": 200,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Green H2 Adoption Trajectory Level 4 (2022)",
    "isFormula": false
  },
  "viii_traj_level_4_2030": {
    "excelCell": "VIII!T200",
    "excelRow": 200,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Green H2 Adoption Trajectory Level 4 (2030)",
    "isFormula": false
  },
  "viii_traj_level_4_2035": {
    "excelCell": "VIII!U200",
    "excelRow": 200,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Green H2 Adoption Trajectory Level 4 (2035)",
    "isFormula": false
  },
  "viii_traj_level_4_2040": {
    "excelCell": "VIII!V200",
    "excelRow": 200,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Green H2 Adoption Trajectory Level 4 (2040)",
    "isFormula": false
  },
  "viii_traj_level_4_2045": {
    "excelCell": "VIII!W200",
    "excelRow": 200,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Green H2 Adoption Trajectory Level 4 (2045)",
    "isFormula": false
  },
  "viii_traj_level_4_2047": {
    "excelCell": "VIII!X200",
    "excelRow": 200,
    "sheet": "VIII",
    "unit": "MT H2",
    "description": "Green H2 Adoption Trajectory Level 4 (2047)",
    "isFormula": false
  }
};
