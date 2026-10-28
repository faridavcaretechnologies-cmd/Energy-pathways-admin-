/**
 * Baseline data and configuration for Sheet VI: Waste to Energy
 * Extracted directly from MHSEC.xlsx sheet "VI" (sheet36.xml)
 * All 13 milestone years (2021..2070) supported.
 * Formula-calculated "Chosen" rows removed per user request.
 */

export const WASTE_YEARS = [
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

export const WASTE_TRAJECTORIES = [
  { id: "t1", label: "1", name: "Trajectory 1", desc: "Low Growth Scenario" },
  { id: "t2", label: "2", name: "Trajectory 2", desc: "Medium Growth Scenario" },
  { id: "t3", label: "3", name: "Trajectory 3", desc: "High Growth Scenario" },
  { id: "t4", label: "4", name: "Trajectory 4", desc: "Very High Growth Scenario" },
  { id: "user", label: "User Input", name: "User Input", desc: "User-defined drivers" }
];

export const WASTE_COST_LEVELS = [
  { id: "high", label: "High estimate" },
  { id: "point", label: "Point estimate" },
  { id: "low", label: "Low estimate" }
];

export const INITIAL_WASTE_VALUES = {
  "vi_conv_factor_t1_2021": "0.00625",
  "vi_conv_factor_t1_2022": "0.00625",
  "vi_conv_factor_t1_2023": "0.00625",
  "vi_conv_factor_t1_2030": "0.00625",
  "vi_conv_factor_t1_2035": "0.00625",
  "vi_conv_factor_t1_2040": "0.00625",
  "vi_conv_factor_t1_2045": "0.00625",
  "vi_conv_factor_t1_2047": "0.00625",
  "vi_conv_factor_t1_2050": "0.00625",
  "vi_conv_factor_t1_2055": "0.00625",
  "vi_conv_factor_t1_2060": "0.00625",
  "vi_conv_factor_t1_2065": "0.00625",
  "vi_conv_factor_t1_2070": "0.00625",
  "vi_conv_factor_t2_2021": "0.00625",
  "vi_conv_factor_t2_2022": "0.00625",
  "vi_conv_factor_t2_2023": "0.00625",
  "vi_conv_factor_t2_2030": "0.010826",
  "vi_conv_factor_t2_2035": "0.016029",
  "vi_conv_factor_t2_2040": "0.023733",
  "vi_conv_factor_t2_2045": "0.035138",
  "vi_conv_factor_t2_2047": "0.041111",
  "vi_conv_factor_t2_2050": "0.052025",
  "vi_conv_factor_t2_2055": "0.077027",
  "vi_conv_factor_t2_2060": "0.114045",
  "vi_conv_factor_t2_2065": "0.168853",
  "vi_conv_factor_t2_2070": "0.25",
  "vi_conv_factor_t3_2021": "0.00625",
  "vi_conv_factor_t3_2022": "0.00625",
  "vi_conv_factor_t3_2023": "0.00625",
  "vi_conv_factor_t3_2030": "0.012004",
  "vi_conv_factor_t3_2035": "0.019133",
  "vi_conv_factor_t3_2040": "0.030495",
  "vi_conv_factor_t3_2045": "0.048606",
  "vi_conv_factor_t3_2047": "0.058569",
  "vi_conv_factor_t3_2050": "0.077472",
  "vi_conv_factor_t3_2055": "0.123481",
  "vi_conv_factor_t3_2060": "0.196815",
  "vi_conv_factor_t3_2065": "0.313699",
  "vi_conv_factor_t3_2070": "0.5",
  "vi_conv_factor_t4_2021": "0.00625",
  "vi_conv_factor_t4_2022": "0.00625",
  "vi_conv_factor_t4_2023": "0.00625",
  "vi_conv_factor_t4_2030": "0.012751",
  "vi_conv_factor_t4_2035": "0.021219",
  "vi_conv_factor_t4_2040": "0.035312",
  "vi_conv_factor_t4_2045": "0.058764",
  "vi_conv_factor_t4_2047": "0.072043",
  "vi_conv_factor_t4_2050": "0.097792",
  "vi_conv_factor_t4_2055": "0.162739",
  "vi_conv_factor_t4_2060": "0.270821",
  "vi_conv_factor_t4_2065": "0.450684",
  "vi_conv_factor_t4_2070": "0.75",
  "vi_conv_factor_user_2021": "0.00625",
  "vi_conv_factor_user_2022": "0.00625",
  "vi_conv_factor_user_2023": "0.00625",
  "vi_conv_factor_user_2030": "0.010826",
  "vi_conv_factor_user_2035": "0.016029",
  "vi_conv_factor_user_2040": "0.023733",
  "vi_conv_factor_user_2045": "0.035138",
  "vi_conv_factor_user_2047": "0.041111",
  "vi_conv_factor_user_2050": "0.052025",
  "vi_conv_factor_user_2055": "0.077027",
  "vi_conv_factor_user_2060": "0.114045",
  "vi_conv_factor_user_2065": "0.168853",
  "vi_conv_factor_user_2070": "0.25",
  "vi_fuel_usage_t1_2021": "0.047615",
  "vi_fuel_usage_t1_2022": "0.047212",
  "vi_fuel_usage_t1_2023": "0.046232",
  "vi_fuel_usage_t1_2030": "0.055879",
  "vi_fuel_usage_t1_2035": "0.055879",
  "vi_fuel_usage_t1_2040": "0.055879",
  "vi_fuel_usage_t1_2045": "0.055879",
  "vi_fuel_usage_t1_2047": "0.055879",
  "vi_fuel_usage_t1_2050": "0.055879",
  "vi_fuel_usage_t1_2055": "0.055879",
  "vi_fuel_usage_t1_2060": "0.055879",
  "vi_fuel_usage_t1_2065": "0.055879",
  "vi_fuel_usage_t1_2070": "0.055879",
  "vi_fuel_usage_t2_2021": "0.047615",
  "vi_fuel_usage_t2_2022": "0.047212",
  "vi_fuel_usage_t2_2023": "0.046232",
  "vi_fuel_usage_t2_2030": "0.048033",
  "vi_fuel_usage_t2_2035": "0.049361",
  "vi_fuel_usage_t2_2040": "0.050727",
  "vi_fuel_usage_t2_2045": "0.05213",
  "vi_fuel_usage_t2_2047": "0.052702",
  "vi_fuel_usage_t2_2050": "0.053573",
  "vi_fuel_usage_t2_2055": "0.055055",
  "vi_fuel_usage_t2_2060": "0.056578",
  "vi_fuel_usage_t2_2065": "0.058143",
  "vi_fuel_usage_t2_2070": "0.062215",
  "vi_fuel_usage_t3_2021": "0.047615",
  "vi_fuel_usage_t3_2022": "0.047212",
  "vi_fuel_usage_t3_2023": "0.046232",
  "vi_fuel_usage_t3_2030": "0.059718",
  "vi_fuel_usage_t3_2035": "0.071699",
  "vi_fuel_usage_t3_2040": "0.086082",
  "vi_fuel_usage_t3_2045": "0.103351",
  "vi_fuel_usage_t3_2047": "0.111193",
  "vi_fuel_usage_t3_2050": "0.124085",
  "vi_fuel_usage_t3_2055": "0.148978",
  "vi_fuel_usage_t3_2060": "0.178864",
  "vi_fuel_usage_t3_2065": "0.214747",
  "vi_fuel_usage_t3_2070": "0.28569",
  "vi_fuel_usage_t4_2021": "0.047615",
  "vi_fuel_usage_t4_2022": "0.047212",
  "vi_fuel_usage_t4_2023": "0.046232",
  "vi_fuel_usage_t4_2030": "0.061653",
  "vi_fuel_usage_t4_2035": "0.075726",
  "vi_fuel_usage_t4_2040": "0.093011",
  "vi_fuel_usage_t4_2045": "0.114242",
  "vi_fuel_usage_t4_2047": "0.124035",
  "vi_fuel_usage_t4_2050": "0.140319",
  "vi_fuel_usage_t4_2055": "0.172349",
  "vi_fuel_usage_t4_2060": "0.21169",
  "vi_fuel_usage_t4_2065": "0.260011",
  "vi_fuel_usage_t4_2070": "0.357112",
  "vi_fuel_usage_user_2021": "0.047615",
  "vi_fuel_usage_user_2022": "0.047212",
  "vi_fuel_usage_user_2023": "0.046232",
  "vi_fuel_usage_user_2030": "0.047615",
  "vi_fuel_usage_user_2035": "0.049361",
  "vi_fuel_usage_user_2040": "0.050727",
  "vi_fuel_usage_user_2045": "0.05213",
  "vi_fuel_usage_user_2047": "0.052702",
  "vi_fuel_usage_user_2050": "0.053573",
  "vi_fuel_usage_user_2055": "0.055055",
  "vi_fuel_usage_user_2060": "0.056578",
  "vi_fuel_usage_user_2065": "0.058143",
  "vi_fuel_usage_user_2070": "0.062215",
  "vi_elec_gen_t1_2021": "0.000293",
  "vi_elec_gen_t1_2022": "0.000284",
  "vi_elec_gen_t1_2023": "0.000273",
  "vi_elec_gen_t1_2030": "0.000264",
  "vi_elec_gen_t1_2035": "0.000258",
  "vi_elec_gen_t1_2040": "0.000252",
  "vi_elec_gen_t1_2045": "0.000246",
  "vi_elec_gen_t1_2047": "0.000244",
  "vi_elec_gen_t1_2050": "0.00024",
  "vi_elec_gen_t1_2055": "0.000235",
  "vi_elec_gen_t1_2060": "0.000229",
  "vi_elec_gen_t1_2065": "0.000224",
  "vi_elec_gen_t1_2070": "0.000217",
  "vi_elec_gen_t2_2021": "0.000293",
  "vi_elec_gen_t2_2022": "0.000284",
  "vi_elec_gen_t2_2023": "0.000273",
  "vi_elec_gen_t2_2030": "0.000231",
  "vi_elec_gen_t2_2035": "0.000202",
  "vi_elec_gen_t2_2040": "0.000177",
  "vi_elec_gen_t2_2045": "0.000155",
  "vi_elec_gen_t2_2047": "0.000147",
  "vi_elec_gen_t2_2050": "0.000135",
  "vi_elec_gen_t2_2055": "0.000118",
  "vi_elec_gen_t2_2060": "0.000104",
  "vi_elec_gen_t2_2065": "0.000091",
  "vi_elec_gen_t2_2070": "0.000079",
  "vi_elec_gen_t3_2021": "0.000293",
  "vi_elec_gen_t3_2022": "0.000284",
  "vi_elec_gen_t3_2023": "0.000273",
  "vi_elec_gen_t3_2030": "0.000305",
  "vi_elec_gen_t3_2035": "0.000312",
  "vi_elec_gen_t3_2040": "0.000319",
  "vi_elec_gen_t3_2045": "0.000326",
  "vi_elec_gen_t3_2047": "0.000329",
  "vi_elec_gen_t3_2050": "0.000334",
  "vi_elec_gen_t3_2055": "0.000341",
  "vi_elec_gen_t3_2060": "0.000349",
  "vi_elec_gen_t3_2065": "0.000357",
  "vi_elec_gen_t3_2070": "0.000365",
  "vi_elec_gen_t4_2021": "0.000293",
  "vi_elec_gen_t4_2022": "0.000284",
  "vi_elec_gen_t4_2023": "0.000273",
  "vi_elec_gen_t4_2030": "0.000305",
  "vi_elec_gen_t4_2035": "0.000312",
  "vi_elec_gen_t4_2040": "0.000319",
  "vi_elec_gen_t4_2045": "0.000326",
  "vi_elec_gen_t4_2047": "0.000329",
  "vi_elec_gen_t4_2050": "0.000334",
  "vi_elec_gen_t4_2055": "0.000341",
  "vi_elec_gen_t4_2060": "0.000349",
  "vi_elec_gen_t4_2065": "0.000357",
  "vi_elec_gen_t4_2070": "0.000365",
  "vi_elec_gen_user_2021": "0.000293",
  "vi_elec_gen_user_2022": "0.000284",
  "vi_elec_gen_user_2023": "0.000273",
  "vi_elec_gen_user_2030": "0.000231",
  "vi_elec_gen_user_2035": "0.000202",
  "vi_elec_gen_user_2040": "0.000177",
  "vi_elec_gen_user_2045": "0.000155",
  "vi_elec_gen_user_2047": "0.000147",
  "vi_elec_gen_user_2050": "0.000135",
  "vi_elec_gen_user_2055": "0.000118",
  "vi_elec_gen_user_2060": "0.000104",
  "vi_elec_gen_user_2065": "0.000091",
  "vi_elec_gen_user_2070": "0.000079",
  "vi_chp_gen_t1_2021": "0",
  "vi_chp_gen_t1_2022": "0",
  "vi_chp_gen_t1_2023": "0",
  "vi_chp_gen_t1_2030": "0",
  "vi_chp_gen_t1_2035": "0",
  "vi_chp_gen_t1_2040": "0",
  "vi_chp_gen_t1_2045": "0",
  "vi_chp_gen_t1_2047": "0",
  "vi_chp_gen_t1_2050": "0",
  "vi_chp_gen_t1_2055": "0",
  "vi_chp_gen_t1_2060": "0",
  "vi_chp_gen_t1_2065": "0",
  "vi_chp_gen_t1_2070": "0",
  "vi_chp_gen_t2_2021": "0",
  "vi_chp_gen_t2_2022": "0",
  "vi_chp_gen_t2_2023": "0",
  "vi_chp_gen_t2_2030": "0",
  "vi_chp_gen_t2_2035": "0",
  "vi_chp_gen_t2_2040": "0",
  "vi_chp_gen_t2_2045": "0",
  "vi_chp_gen_t2_2047": "0",
  "vi_chp_gen_t2_2050": "0",
  "vi_chp_gen_t2_2055": "0",
  "vi_chp_gen_t2_2060": "0",
  "vi_chp_gen_t2_2065": "0",
  "vi_chp_gen_t2_2070": "0",
  "vi_chp_gen_t3_2021": "0",
  "vi_chp_gen_t3_2022": "0",
  "vi_chp_gen_t3_2023": "0",
  "vi_chp_gen_t3_2030": "0",
  "vi_chp_gen_t3_2035": "0",
  "vi_chp_gen_t3_2040": "0",
  "vi_chp_gen_t3_2045": "0",
  "vi_chp_gen_t3_2047": "0",
  "vi_chp_gen_t3_2050": "0",
  "vi_chp_gen_t3_2055": "0",
  "vi_chp_gen_t3_2060": "0",
  "vi_chp_gen_t3_2065": "0",
  "vi_chp_gen_t3_2070": "0",
  "vi_chp_gen_t4_2021": "0",
  "vi_chp_gen_t4_2022": "0",
  "vi_chp_gen_t4_2023": "0",
  "vi_chp_gen_t4_2030": "0",
  "vi_chp_gen_t4_2035": "0",
  "vi_chp_gen_t4_2040": "0",
  "vi_chp_gen_t4_2045": "0",
  "vi_chp_gen_t4_2047": "0",
  "vi_chp_gen_t4_2050": "0",
  "vi_chp_gen_t4_2055": "0",
  "vi_chp_gen_t4_2060": "0",
  "vi_chp_gen_t4_2065": "0",
  "vi_chp_gen_t4_2070": "0",
  "vi_chp_gen_user_2021": "0",
  "vi_chp_gen_user_2022": "0",
  "vi_chp_gen_user_2023": "0",
  "vi_chp_gen_user_2030": "0",
  "vi_chp_gen_user_2035": "0",
  "vi_chp_gen_user_2040": "0",
  "vi_chp_gen_user_2045": "0",
  "vi_chp_gen_user_2047": "0",
  "vi_chp_gen_user_2050": "0",
  "vi_chp_gen_user_2055": "0",
  "vi_chp_gen_user_2060": "0",
  "vi_chp_gen_user_2065": "0",
  "vi_chp_gen_user_2070": "0",
  "vi_waste_elec_cap_t1_2021": "0.01259",
  "vi_waste_elec_cap_t1_2022": "0.01259",
  "vi_waste_elec_cap_t1_2023": "0.01259",
  "vi_waste_elec_cap_t1_2030": "0.012182",
  "vi_waste_elec_cap_t1_2035": "0.0119",
  "vi_waste_elec_cap_t1_2040": "0.011623",
  "vi_waste_elec_cap_t1_2045": "0.011353",
  "vi_waste_elec_cap_t1_2047": "0.011247",
  "vi_waste_elec_cap_t1_2050": "0.011089",
  "vi_waste_elec_cap_t1_2055": "0.010832",
  "vi_waste_elec_cap_t1_2060": "0.01058",
  "vi_waste_elec_cap_t1_2065": "0.010334",
  "vi_waste_elec_cap_t1_2070": "0.01",
  "vi_waste_elec_cap_t2_2021": "0.01259",
  "vi_waste_elec_cap_t2_2022": "0.01259",
  "vi_waste_elec_cap_t2_2023": "0.01259",
  "vi_waste_elec_cap_t2_2030": "0.015332",
  "vi_waste_elec_cap_t2_2035": "0.017648",
  "vi_waste_elec_cap_t2_2040": "0.020315",
  "vi_waste_elec_cap_t2_2045": "0.023385",
  "vi_waste_elec_cap_t2_2047": "0.024739",
  "vi_waste_elec_cap_t2_2050": "0.026919",
  "vi_waste_elec_cap_t2_2055": "0.030987",
  "vi_waste_elec_cap_t2_2060": "0.035669",
  "vi_waste_elec_cap_t2_2065": "0.041059",
  "vi_waste_elec_cap_t2_2070": "0.05",
  "vi_waste_elec_cap_t3_2021": "0.01259",
  "vi_waste_elec_cap_t3_2022": "0.01259",
  "vi_waste_elec_cap_t3_2023": "0.01259",
  "vi_waste_elec_cap_t3_2030": "0.019062",
  "vi_waste_elec_cap_t3_2035": "0.025635",
  "vi_waste_elec_cap_t3_2040": "0.034474",
  "vi_waste_elec_cap_t3_2045": "0.046362",
  "vi_waste_elec_cap_t3_2047": "0.052195",
  "vi_waste_elec_cap_t3_2050": "0.062349",
  "vi_waste_elec_cap_t3_2055": "0.08385",
  "vi_waste_elec_cap_t3_2060": "0.112764",
  "vi_waste_elec_cap_t3_2065": "0.151648",
  "vi_waste_elec_cap_t3_2070": "0.2296",
  "vi_waste_elec_cap_t4_2021": "0.01259",
  "vi_waste_elec_cap_t4_2022": "0.01259",
  "vi_waste_elec_cap_t4_2023": "0.01259",
  "vi_waste_elec_cap_t4_2030": "0.019679",
  "vi_waste_elec_cap_t4_2035": "0.027075",
  "vi_waste_elec_cap_t4_2040": "0.037249",
  "vi_waste_elec_cap_t4_2045": "0.051248",
  "vi_waste_elec_cap_t4_2047": "0.058223",
  "vi_waste_elec_cap_t4_2050": "0.070507",
  "vi_waste_elec_cap_t4_2055": "0.097004",
  "vi_waste_elec_cap_t4_2060": "0.133458",
  "vi_waste_elec_cap_t4_2065": "0.183613",
  "vi_waste_elec_cap_t4_2070": "0.287",
  "vi_waste_elec_cap_user_2021": "0.01259",
  "vi_waste_elec_cap_user_2022": "0.01259",
  "vi_waste_elec_cap_user_2023": "0.01259",
  "vi_waste_elec_cap_user_2030": "0.015332",
  "vi_waste_elec_cap_user_2035": "0.017648",
  "vi_waste_elec_cap_user_2040": "0.020315",
  "vi_waste_elec_cap_user_2045": "0.023385",
  "vi_waste_elec_cap_user_2047": "0.024739",
  "vi_waste_elec_cap_user_2050": "0.026919",
  "vi_waste_elec_cap_user_2055": "0.030987",
  "vi_waste_elec_cap_user_2060": "0.035669",
  "vi_waste_elec_cap_user_2065": "0.041059",
  "vi_waste_elec_cap_user_2070": "0.05",
  "vi_waste_chp_cap_t1_2021": "0",
  "vi_waste_chp_cap_t1_2022": "0",
  "vi_waste_chp_cap_t1_2023": "0",
  "vi_waste_chp_cap_t1_2030": "0",
  "vi_waste_chp_cap_t1_2035": "0",
  "vi_waste_chp_cap_t1_2040": "0",
  "vi_waste_chp_cap_t1_2045": "0",
  "vi_waste_chp_cap_t1_2047": "0",
  "vi_waste_chp_cap_t1_2050": "0",
  "vi_waste_chp_cap_t1_2055": "0",
  "vi_waste_chp_cap_t1_2060": "0",
  "vi_waste_chp_cap_t1_2065": "0",
  "vi_waste_chp_cap_t1_2070": "0",
  "vi_waste_chp_cap_t2_2021": "0",
  "vi_waste_chp_cap_t2_2022": "0",
  "vi_waste_chp_cap_t2_2023": "0",
  "vi_waste_chp_cap_t2_2030": "0",
  "vi_waste_chp_cap_t2_2035": "0",
  "vi_waste_chp_cap_t2_2040": "0",
  "vi_waste_chp_cap_t2_2045": "0",
  "vi_waste_chp_cap_t2_2047": "0",
  "vi_waste_chp_cap_t2_2050": "0",
  "vi_waste_chp_cap_t2_2055": "0",
  "vi_waste_chp_cap_t2_2060": "0",
  "vi_waste_chp_cap_t2_2065": "0",
  "vi_waste_chp_cap_t2_2070": "0",
  "vi_waste_chp_cap_t3_2021": "0",
  "vi_waste_chp_cap_t3_2022": "0",
  "vi_waste_chp_cap_t3_2023": "0",
  "vi_waste_chp_cap_t3_2030": "0",
  "vi_waste_chp_cap_t3_2035": "0",
  "vi_waste_chp_cap_t3_2040": "0",
  "vi_waste_chp_cap_t3_2045": "0",
  "vi_waste_chp_cap_t3_2047": "0",
  "vi_waste_chp_cap_t3_2050": "0",
  "vi_waste_chp_cap_t3_2055": "0",
  "vi_waste_chp_cap_t3_2060": "0",
  "vi_waste_chp_cap_t3_2065": "0",
  "vi_waste_chp_cap_t3_2070": "0",
  "vi_waste_chp_cap_t4_2021": "0",
  "vi_waste_chp_cap_t4_2022": "0",
  "vi_waste_chp_cap_t4_2023": "0",
  "vi_waste_chp_cap_t4_2030": "0",
  "vi_waste_chp_cap_t4_2035": "0",
  "vi_waste_chp_cap_t4_2040": "0",
  "vi_waste_chp_cap_t4_2045": "0",
  "vi_waste_chp_cap_t4_2047": "0",
  "vi_waste_chp_cap_t4_2050": "0",
  "vi_waste_chp_cap_t4_2055": "0",
  "vi_waste_chp_cap_t4_2060": "0",
  "vi_waste_chp_cap_t4_2065": "0",
  "vi_waste_chp_cap_t4_2070": "0",
  "vi_waste_chp_cap_user_2021": "0",
  "vi_waste_chp_cap_user_2022": "0",
  "vi_waste_chp_cap_user_2023": "0",
  "vi_waste_chp_cap_user_2030": "0",
  "vi_waste_chp_cap_user_2035": "0",
  "vi_waste_chp_cap_user_2040": "0",
  "vi_waste_chp_cap_user_2045": "0",
  "vi_waste_chp_cap_user_2047": "0",
  "vi_waste_chp_cap_user_2050": "0",
  "vi_waste_chp_cap_user_2055": "0",
  "vi_waste_chp_cap_user_2060": "0",
  "vi_waste_chp_cap_user_2065": "0",
  "vi_waste_chp_cap_user_2070": "0",
  "vi_msw_urban_per_capita_2021": "0.394083",
  "vi_msw_urban_per_capita_2022": "0.3823",
  "vi_msw_urban_per_capita_2023": "0.378608",
  "vi_msw_urban_per_capita_2030": "0.400858",
  "vi_msw_urban_per_capita_2035": "0.410589",
  "vi_msw_urban_per_capita_2040": "0.429066",
  "vi_msw_urban_per_capita_2045": "0.448437",
  "vi_msw_urban_per_capita_2047": "0.456445",
  "vi_msw_urban_per_capita_2050": "0.468746",
  "vi_msw_urban_per_capita_2055": "0.490039",
  "vi_msw_urban_per_capita_2060": "0.512367",
  "vi_msw_urban_per_capita_2065": "0.53578",
  "vi_msw_urban_per_capita_2070": "0.560333",
  "vi_msw_rural_per_capita_2021": "0.05",
  "vi_msw_rural_per_capita_2022": "0.05",
  "vi_msw_rural_per_capita_2023": "0.05",
  "vi_msw_rural_per_capita_2030": "0.110436",
  "vi_msw_rural_per_capita_2035": "0.125182",
  "vi_msw_rural_per_capita_2040": "0.141897",
  "vi_msw_rural_per_capita_2045": "0.160844",
  "vi_msw_rural_per_capita_2047": "0.18232",
  "vi_msw_rural_per_capita_2050": "0.196559",
  "vi_msw_rural_per_capita_2055": "0.222805",
  "vi_msw_rural_per_capita_2060": "0.252555",
  "vi_msw_rural_per_capita_2065": "0.286278",
  "vi_msw_rural_per_capita_2070": "0.324503",
  "vi_msw_urban_coll_eff_2021": "0.97",
  "vi_msw_urban_coll_eff_2022": "0.971154",
  "vi_msw_urban_coll_eff_2023": "0.972308",
  "vi_msw_urban_coll_eff_2030": "0.980385",
  "vi_msw_urban_coll_eff_2035": "0.986154",
  "vi_msw_urban_coll_eff_2040": "0.991923",
  "vi_msw_urban_coll_eff_2045": "0.997692",
  "vi_msw_urban_coll_eff_2047": "1",
  "vi_msw_urban_coll_eff_2050": "1",
  "vi_msw_urban_coll_eff_2055": "1",
  "vi_msw_urban_coll_eff_2060": "1",
  "vi_msw_urban_coll_eff_2065": "1",
  "vi_msw_urban_coll_eff_2070": "1",
  "vi_msw_rural_coll_eff_2021": "0.92",
  "vi_msw_rural_coll_eff_2022": "0.93",
  "vi_msw_rural_coll_eff_2023": "0.9328",
  "vi_msw_rural_coll_eff_2030": "0.9524",
  "vi_msw_rural_coll_eff_2035": "0.9664",
  "vi_msw_rural_coll_eff_2040": "0.9804",
  "vi_msw_rural_coll_eff_2045": "0.9944",
  "vi_msw_rural_coll_eff_2047": "1",
  "vi_msw_rural_coll_eff_2050": "1",
  "vi_msw_rural_coll_eff_2055": "1",
  "vi_msw_rural_coll_eff_2060": "1",
  "vi_msw_rural_coll_eff_2065": "1",
  "vi_msw_rural_coll_eff_2070": "1",
  "vi_msw_urban_seg_eff_2021": "21.648244",
  "vi_msw_urban_seg_eff_2022": "21.80664",
  "vi_msw_urban_seg_eff_2023": "22.242025",
  "vi_msw_urban_seg_eff_2030": "25.536715",
  "vi_msw_urban_seg_eff_2035": "28.1775",
  "vi_msw_urban_seg_eff_2040": "31.084846",
  "vi_msw_urban_seg_eff_2045": "34.28518",
  "vi_msw_urban_seg_eff_2047": "35.653755",
  "vi_msw_urban_seg_eff_2050": "37.49257",
  "vi_msw_urban_seg_eff_2055": "40.770413",
  "vi_msw_urban_seg_eff_2060": "44.334825",
  "vi_msw_urban_seg_eff_2065": "48.210862",
  "vi_msw_urban_seg_eff_2070": "52.425767",
  "vi_msw_rural_seg_eff_2021": "0.009709",
  "vi_msw_rural_seg_eff_2022": "0.012124",
  "vi_msw_rural_seg_eff_2023": "0.013578",
  "vi_msw_rural_seg_eff_2030": "0.046572",
  "vi_msw_rural_seg_eff_2035": "0.089964",
  "vi_msw_rural_seg_eff_2040": "0.172116",
  "vi_msw_rural_seg_eff_2045": "0.3286",
  "vi_msw_rural_seg_eff_2047": "0.63514",
  "vi_msw_rural_seg_eff_2050": "0.934672",
  "vi_msw_rural_seg_eff_2055": "1.775949",
  "vi_msw_rural_seg_eff_2060": "3.365158",
  "vi_msw_rural_seg_eff_2065": "6.357027",
  "vi_msw_rural_seg_eff_2070": "11.968032",
  "vi_msw_comp_organic_2021": "0.598",
  "vi_msw_comp_organic_2022": "0.598",
  "vi_msw_comp_organic_2023": "0.598",
  "vi_msw_comp_organic_2030": "0.601237",
  "vi_msw_comp_organic_2035": "0.603043",
  "vi_msw_comp_organic_2040": "0.604854",
  "vi_msw_comp_organic_2045": "0.606671",
  "vi_msw_comp_organic_2047": "0.607399",
  "vi_msw_comp_organic_2050": "0.608493",
  "vi_msw_comp_organic_2055": "0.610321",
  "vi_msw_comp_organic_2060": "0.612154",
  "vi_msw_comp_organic_2065": "0.613993",
  "vi_msw_comp_organic_2070": "0.615837",
  "vi_msw_comp_combust_2021": "0.15",
  "vi_msw_comp_combust_2022": "0.15",
  "vi_msw_comp_combust_2023": "0.15",
  "vi_msw_comp_combust_2030": "0.153271",
  "vi_msw_comp_combust_2035": "0.155119",
  "vi_msw_comp_combust_2040": "0.15699",
  "vi_msw_comp_combust_2045": "0.158883",
  "vi_msw_comp_combust_2047": "0.159646",
  "vi_msw_comp_combust_2050": "0.160798",
  "vi_msw_comp_combust_2055": "0.162737",
  "vi_msw_comp_combust_2060": "0.1647",
  "vi_msw_comp_combust_2065": "0.166685",
  "vi_msw_comp_combust_2070": "0.168695",
  "vi_msw_comp_recycl_2021": "0.1",
  "vi_msw_comp_recycl_2022": "0.1",
  "vi_msw_comp_recycl_2023": "0.1",
  "vi_msw_comp_recycl_2030": "0.100541",
  "vi_msw_comp_recycl_2035": "0.100843",
  "vi_msw_comp_recycl_2040": "0.101146",
  "vi_msw_comp_recycl_2045": "0.10145",
  "vi_msw_comp_recycl_2047": "0.101572",
  "vi_msw_comp_recycl_2050": "0.101755",
  "vi_msw_comp_recycl_2055": "0.10206",
  "vi_msw_comp_recycl_2060": "0.102367",
  "vi_msw_comp_recycl_2065": "0.102674",
  "vi_msw_comp_recycl_2070": "0.102983",
  "vi_msw_comp_others_2021": "0.152",
  "vi_msw_comp_others_2022": "0.152",
  "vi_msw_comp_others_2023": "0.152",
  "vi_msw_comp_others_2030": "0.147013",
  "vi_msw_comp_others_2035": "0.144313",
  "vi_msw_comp_others_2040": "0.141663",
  "vi_msw_comp_others_2045": "0.139061",
  "vi_msw_comp_others_2047": "0.138034",
  "vi_msw_comp_others_2050": "0.136508",
  "vi_msw_comp_others_2055": "0.134001",
  "vi_msw_comp_others_2060": "0.13154",
  "vi_msw_comp_others_2065": "0.129125",
  "vi_msw_comp_others_2070": "0.126754",
  "vi_waste_elec_plf_2021": "0.7",
  "vi_waste_elec_plf_2022": "0",
  "vi_waste_elec_plf_2023": "0",
  "vi_waste_elec_plf_2030": "0",
  "vi_waste_elec_plf_2035": "0",
  "vi_waste_elec_plf_2040": "0",
  "vi_waste_elec_plf_2045": "0",
  "vi_waste_elec_plf_2047": "0",
  "vi_waste_elec_plf_2050": "0",
  "vi_waste_elec_plf_2055": "0",
  "vi_waste_elec_plf_2060": "0",
  "vi_waste_elec_plf_2065": "0",
  "vi_waste_elec_plf_2070": "0",
  "vi_land_req_2021": "396.9",
  "vi_land_req_2022": "396.9",
  "vi_land_req_2023": "396.9",
  "vi_land_req_2030": "396.9",
  "vi_land_req_2035": "396.9",
  "vi_land_req_2040": "396.9",
  "vi_land_req_2045": "396.9",
  "vi_land_req_2047": "396.9",
  "vi_land_req_2050": "396.9",
  "vi_land_req_2055": "396.9",
  "vi_land_req_2060": "396.9",
  "vi_land_req_2065": "396.9",
  "vi_land_req_2070": "396.9",
  "vi_tech_ts": "0.15",
  "vi_tech_tvs": "0.78",
  "vi_tech_digest_eff": "0.6",
  "vi_tech_biogas_yield": "0.6",
  "vi_tech_ncv_combust": "3600",
  "vi_tech_conv_eff": "0.25",
  "vi_tech_ncv_mixed": "2400",
  "vi_capex_seg_high_2021": "16405",
  "vi_capex_seg_high_2022": "16405",
  "vi_capex_seg_high_2023": "16405",
  "vi_capex_seg_high_2030": "16405",
  "vi_capex_seg_high_2035": "16405",
  "vi_capex_seg_high_2040": "16405",
  "vi_capex_seg_high_2045": "16405",
  "vi_capex_seg_high_2047": "16405",
  "vi_capex_seg_high_2050": "16405",
  "vi_capex_seg_high_2055": "16405",
  "vi_capex_seg_high_2060": "16405",
  "vi_capex_seg_high_2065": "16405",
  "vi_capex_seg_high_2070": "16405",
  "vi_capex_seg_point_2021": "16405",
  "vi_capex_seg_point_2022": "16344.575431",
  "vi_capex_seg_point_2023": "16284.150862",
  "vi_capex_seg_point_2030": "15861.178877",
  "vi_capex_seg_point_2035": "15559.056032",
  "vi_capex_seg_point_2040": "15256.933186",
  "vi_capex_seg_point_2045": "14954.81034",
  "vi_capex_seg_point_2047": "14833.961201",
  "vi_capex_seg_point_2050": "14652.687494",
  "vi_capex_seg_point_2055": "14350.564648",
  "vi_capex_seg_point_2060": "14048.441802",
  "vi_capex_seg_point_2065": "13746.318956",
  "vi_capex_seg_point_2070": "0",
  "vi_capex_seg_low_2021": "16405",
  "vi_capex_seg_low_2022": "16284.150862",
  "vi_capex_seg_low_2023": "16163.301723",
  "vi_capex_seg_low_2030": "15317.357755",
  "vi_capex_seg_low_2035": "14713.112063",
  "vi_capex_seg_low_2040": "14108.866371",
  "vi_capex_seg_low_2045": "13504.62068",
  "vi_capex_seg_low_2047": "13262.922403",
  "vi_capex_seg_low_2050": "12900.374988",
  "vi_capex_seg_low_2055": "12296.129296",
  "vi_capex_seg_low_2060": "11691.883604",
  "vi_capex_seg_low_2065": "11087.637913",
  "vi_capex_seg_low_2070": "10483.392221",
  "vi_opex_seg_high_2021": "1312.4",
  "vi_opex_seg_high_2022": "1312.4",
  "vi_opex_seg_high_2023": "1312.4",
  "vi_opex_seg_high_2030": "1312.4",
  "vi_opex_seg_high_2035": "1312.4",
  "vi_opex_seg_high_2040": "1312.4",
  "vi_opex_seg_high_2045": "1312.4",
  "vi_opex_seg_high_2047": "1312.4",
  "vi_opex_seg_high_2050": "1312.4",
  "vi_opex_seg_high_2055": "1312.4",
  "vi_opex_seg_high_2060": "1312.4",
  "vi_opex_seg_high_2065": "1312.4",
  "vi_opex_seg_high_2070": "1312.4",
  "vi_opex_seg_point_2021": "1312.4",
  "vi_opex_seg_point_2022": "1307.566034",
  "vi_opex_seg_point_2023": "1302.732069",
  "vi_opex_seg_point_2030": "1268.89431",
  "vi_opex_seg_point_2035": "1244.724483",
  "vi_opex_seg_point_2040": "1220.554655",
  "vi_opex_seg_point_2045": "1196.384827",
  "vi_opex_seg_point_2047": "1186.716896",
  "vi_opex_seg_point_2050": "1172.215",
  "vi_opex_seg_point_2055": "1148.045172",
  "vi_opex_seg_point_2060": "1123.875344",
  "vi_opex_seg_point_2065": "1099.705517",
  "vi_opex_seg_point_2070": "0",
  "vi_opex_seg_low_2021": "1312.4",
  "vi_opex_seg_low_2022": "1302.732069",
  "vi_opex_seg_low_2023": "1293.064138",
  "vi_opex_seg_low_2030": "1225.38862",
  "vi_opex_seg_low_2035": "1177.048965",
  "vi_opex_seg_low_2040": "1128.70931",
  "vi_opex_seg_low_2045": "1080.369654",
  "vi_opex_seg_low_2047": "1061.033792",
  "vi_opex_seg_low_2050": "1032.029999",
  "vi_opex_seg_low_2055": "983.690344",
  "vi_opex_seg_low_2060": "935.350688",
  "vi_opex_seg_low_2065": "887.011033",
  "vi_opex_seg_low_2070": "838.671378",
  "vi_capex_mix_high_2021": "20160",
  "vi_capex_mix_high_2022": "20160",
  "vi_capex_mix_high_2023": "20160",
  "vi_capex_mix_high_2030": "20160",
  "vi_capex_mix_high_2035": "20160",
  "vi_capex_mix_high_2040": "20160",
  "vi_capex_mix_high_2045": "20160",
  "vi_capex_mix_high_2047": "20160",
  "vi_capex_mix_high_2050": "20160",
  "vi_capex_mix_high_2055": "20160",
  "vi_capex_mix_high_2060": "20160",
  "vi_capex_mix_high_2065": "20160",
  "vi_capex_mix_high_2070": "20160",
  "vi_capex_mix_point_2021": "20160",
  "vi_capex_mix_point_2022": "20104.436517",
  "vi_capex_mix_point_2023": "20048.873033",
  "vi_capex_mix_point_2030": "19659.928649",
  "vi_capex_mix_point_2035": "19382.111232",
  "vi_capex_mix_point_2040": "19104.293815",
  "vi_capex_mix_point_2045": "18826.476398",
  "vi_capex_mix_point_2047": "18715.349431",
  "vi_capex_mix_point_2050": "18548.658981",
  "vi_capex_mix_point_2055": "18270.841564",
  "vi_capex_mix_point_2060": "17993.024147",
  "vi_capex_mix_point_2065": "17715.20673",
  "vi_capex_mix_point_2070": "17437.389313",
  "vi_capex_mix_low_2021": "20160",
  "vi_capex_mix_low_2022": "20048.873033",
  "vi_capex_mix_low_2023": "19937.746066",
  "vi_capex_mix_low_2030": "19159.857299",
  "vi_capex_mix_low_2035": "18604.222465",
  "vi_capex_mix_low_2040": "18048.58763",
  "vi_capex_mix_low_2045": "17492.952796",
  "vi_capex_mix_low_2047": "17270.698863",
  "vi_capex_mix_low_2050": "16937.317962",
  "vi_capex_mix_low_2055": "16381.683128",
  "vi_capex_mix_low_2060": "15826.048294",
  "vi_capex_mix_low_2065": "15270.41346",
  "vi_capex_mix_low_2070": "14714.778626",
  "vi_opex_mix_high_2021": "2016",
  "vi_opex_mix_high_2022": "2016",
  "vi_opex_mix_high_2023": "2016",
  "vi_opex_mix_high_2030": "2016",
  "vi_opex_mix_high_2035": "2016",
  "vi_opex_mix_high_2040": "2016",
  "vi_opex_mix_high_2045": "2016",
  "vi_opex_mix_high_2047": "2016",
  "vi_opex_mix_high_2050": "2016",
  "vi_opex_mix_high_2055": "2016",
  "vi_opex_mix_high_2060": "2016",
  "vi_opex_mix_high_2065": "2016",
  "vi_opex_mix_high_2070": "2016",
  "vi_opex_mix_point_2021": "2016",
  "vi_opex_mix_point_2022": "2010.443652",
  "vi_opex_mix_point_2023": "2004.887303",
  "vi_opex_mix_point_2030": "1965.992865",
  "vi_opex_mix_point_2035": "1938.211123",
  "vi_opex_mix_point_2040": "1910.429382",
  "vi_opex_mix_point_2045": "1882.64764",
  "vi_opex_mix_point_2047": "1871.534943",
  "vi_opex_mix_point_2050": "1854.865898",
  "vi_opex_mix_point_2055": "1827.084156",
  "vi_opex_mix_point_2060": "1799.302415",
  "vi_opex_mix_point_2065": "1771.520673",
  "vi_opex_mix_point_2070": "1743.738931",
  "vi_opex_mix_low_2021": "2016",
  "vi_opex_mix_low_2022": "2004.887303",
  "vi_opex_mix_low_2023": "1993.774607",
  "vi_opex_mix_low_2030": "1915.98573",
  "vi_opex_mix_low_2035": "1860.422246",
  "vi_opex_mix_low_2040": "1804.858763",
  "vi_opex_mix_low_2045": "1749.29528",
  "vi_opex_mix_low_2047": "1727.069886",
  "vi_opex_mix_low_2050": "1693.731796",
  "vi_opex_mix_low_2055": "1638.168313",
  "vi_opex_mix_low_2060": "1582.604829",
  "vi_opex_mix_low_2065": "1527.041346",
  "vi_opex_mix_low_2070": "1471.477863",
  "vi_capex_biogas_high_2021": "0.000274",
  "vi_capex_biogas_high_2022": "0.000273",
  "vi_capex_biogas_high_2023": "0.000273",
  "vi_capex_biogas_high_2030": "0.000272",
  "vi_capex_biogas_high_2035": "0.000271",
  "vi_capex_biogas_high_2040": "0.000271",
  "vi_capex_biogas_high_2045": "0.00027",
  "vi_capex_biogas_high_2047": "0.000269",
  "vi_capex_biogas_high_2050": "0.000269",
  "vi_capex_biogas_high_2055": "0.000268",
  "vi_capex_biogas_high_2060": "0.000267",
  "vi_capex_biogas_high_2065": "0.000266",
  "vi_capex_biogas_high_2070": "0.000266",
  "vi_capex_biogas_point_2021": "0.000274",
  "vi_capex_biogas_point_2022": "0.000272",
  "vi_capex_biogas_point_2023": "0.000271",
  "vi_capex_biogas_point_2030": "0.000262",
  "vi_capex_biogas_point_2035": "0.000256",
  "vi_capex_biogas_point_2040": "0.00025",
  "vi_capex_biogas_point_2045": "0.000244",
  "vi_capex_biogas_point_2047": "0.000241",
  "vi_capex_biogas_point_2050": "0.000237",
  "vi_capex_biogas_point_2055": "0.000231",
  "vi_capex_biogas_point_2060": "0.000225",
  "vi_capex_biogas_point_2065": "0.000219",
  "vi_capex_biogas_point_2070": "0.000216",
  "vi_capex_biogas_low_2021": "0.000274",
  "vi_capex_biogas_low_2022": "0.000271",
  "vi_capex_biogas_low_2023": "0.000269",
  "vi_capex_biogas_low_2030": "0.000253",
  "vi_capex_biogas_low_2035": "0.000241",
  "vi_capex_biogas_low_2040": "0.000229",
  "vi_capex_biogas_low_2045": "0.000217",
  "vi_capex_biogas_low_2047": "0.000213",
  "vi_capex_biogas_low_2050": "0.000206",
  "vi_capex_biogas_low_2055": "0.000194",
  "vi_capex_biogas_low_2060": "0.000182",
  "vi_capex_biogas_low_2065": "0.000171",
  "vi_capex_biogas_low_2070": "0.000159",
  "vi_opex_biogas_high_2021": "0.000015",
  "vi_opex_biogas_high_2022": "0.000015",
  "vi_opex_biogas_high_2023": "0.000015",
  "vi_opex_biogas_high_2030": "0.000015",
  "vi_opex_biogas_high_2035": "0.000015",
  "vi_opex_biogas_high_2040": "0.000015",
  "vi_opex_biogas_high_2045": "0.000015",
  "vi_opex_biogas_high_2047": "0.000015",
  "vi_opex_biogas_high_2050": "0.000015",
  "vi_opex_biogas_high_2055": "0.000015",
  "vi_opex_biogas_high_2060": "0.000015",
  "vi_opex_biogas_high_2065": "0.000015",
  "vi_opex_biogas_high_2070": "0.000015",
  "vi_opex_biogas_point_2021": "0.000011",
  "vi_opex_biogas_point_2022": "0.000011",
  "vi_opex_biogas_point_2023": "0.000011",
  "vi_opex_biogas_point_2030": "0.00001",
  "vi_opex_biogas_point_2035": "0.00001",
  "vi_opex_biogas_point_2040": "0.00001",
  "vi_opex_biogas_point_2045": "0.00001",
  "vi_opex_biogas_point_2047": "0.00001",
  "vi_opex_biogas_point_2050": "0.000009",
  "vi_opex_biogas_point_2055": "0.000009",
  "vi_opex_biogas_point_2060": "0.000009",
  "vi_opex_biogas_point_2065": "0.000009",
  "vi_opex_biogas_point_2070": "0.000009",
  "vi_opex_biogas_low_2021": "0.000011",
  "vi_opex_biogas_low_2022": "0.000011",
  "vi_opex_biogas_low_2023": "0.000011",
  "vi_opex_biogas_low_2030": "0.00001",
  "vi_opex_biogas_low_2035": "0.00001",
  "vi_opex_biogas_low_2040": "0.000009",
  "vi_opex_biogas_low_2045": "0.000009",
  "vi_opex_biogas_low_2047": "0.000009",
  "vi_opex_biogas_low_2050": "0.000008",
  "vi_opex_biogas_low_2055": "0.000008",
  "vi_opex_biogas_low_2060": "0.000007",
  "vi_opex_biogas_low_2065": "0.000007",
  "vi_opex_biogas_low_2070": "0.000006"
};

export const WASTE_CELL_METADATA = {
  "vi_conv_factor_t1_2021": {
    "excelCell": "H16",
    "excelRow": 16,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 1 (2021)",
    "isFormula": false
  },
  "vi_conv_factor_t1_2022": {
    "excelCell": "I16",
    "excelRow": 16,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 1 (2022)",
    "isFormula": false
  },
  "vi_conv_factor_t1_2023": {
    "excelCell": "J16",
    "excelRow": 16,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 1 (2023)",
    "isFormula": false
  },
  "vi_conv_factor_t1_2030": {
    "excelCell": "K16",
    "excelRow": 16,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 1 (2030)",
    "isFormula": false
  },
  "vi_conv_factor_t1_2035": {
    "excelCell": "L16",
    "excelRow": 16,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 1 (2035)",
    "isFormula": false
  },
  "vi_conv_factor_t1_2040": {
    "excelCell": "M16",
    "excelRow": 16,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 1 (2040)",
    "isFormula": false
  },
  "vi_conv_factor_t1_2045": {
    "excelCell": "N16",
    "excelRow": 16,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 1 (2045)",
    "isFormula": false
  },
  "vi_conv_factor_t1_2047": {
    "excelCell": "O16",
    "excelRow": 16,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 1 (2047)",
    "isFormula": false
  },
  "vi_conv_factor_t1_2050": {
    "excelCell": "P16",
    "excelRow": 16,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 1 (2050)",
    "isFormula": false
  },
  "vi_conv_factor_t1_2055": {
    "excelCell": "Q16",
    "excelRow": 16,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 1 (2055)",
    "isFormula": false
  },
  "vi_conv_factor_t1_2060": {
    "excelCell": "R16",
    "excelRow": 16,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 1 (2060)",
    "isFormula": false
  },
  "vi_conv_factor_t1_2065": {
    "excelCell": "S16",
    "excelRow": 16,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 1 (2065)",
    "isFormula": false
  },
  "vi_conv_factor_t1_2070": {
    "excelCell": "T16",
    "excelRow": 16,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 1 (2070)",
    "isFormula": false
  },
  "vi_conv_factor_t2_2021": {
    "excelCell": "H17",
    "excelRow": 17,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 2 (2021)",
    "isFormula": false
  },
  "vi_conv_factor_t2_2022": {
    "excelCell": "I17",
    "excelRow": 17,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 2 (2022)",
    "isFormula": false
  },
  "vi_conv_factor_t2_2023": {
    "excelCell": "J17",
    "excelRow": 17,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 2 (2023)",
    "isFormula": false
  },
  "vi_conv_factor_t2_2030": {
    "excelCell": "K17",
    "excelRow": 17,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 2 (2030)",
    "isFormula": false
  },
  "vi_conv_factor_t2_2035": {
    "excelCell": "L17",
    "excelRow": 17,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 2 (2035)",
    "isFormula": false
  },
  "vi_conv_factor_t2_2040": {
    "excelCell": "M17",
    "excelRow": 17,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 2 (2040)",
    "isFormula": false
  },
  "vi_conv_factor_t2_2045": {
    "excelCell": "N17",
    "excelRow": 17,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 2 (2045)",
    "isFormula": false
  },
  "vi_conv_factor_t2_2047": {
    "excelCell": "O17",
    "excelRow": 17,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 2 (2047)",
    "isFormula": false
  },
  "vi_conv_factor_t2_2050": {
    "excelCell": "P17",
    "excelRow": 17,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 2 (2050)",
    "isFormula": false
  },
  "vi_conv_factor_t2_2055": {
    "excelCell": "Q17",
    "excelRow": 17,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 2 (2055)",
    "isFormula": false
  },
  "vi_conv_factor_t2_2060": {
    "excelCell": "R17",
    "excelRow": 17,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 2 (2060)",
    "isFormula": false
  },
  "vi_conv_factor_t2_2065": {
    "excelCell": "S17",
    "excelRow": 17,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 2 (2065)",
    "isFormula": false
  },
  "vi_conv_factor_t2_2070": {
    "excelCell": "T17",
    "excelRow": 17,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 2 (2070)",
    "isFormula": false
  },
  "vi_conv_factor_t3_2021": {
    "excelCell": "H18",
    "excelRow": 18,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 3 (2021)",
    "isFormula": false
  },
  "vi_conv_factor_t3_2022": {
    "excelCell": "I18",
    "excelRow": 18,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 3 (2022)",
    "isFormula": false
  },
  "vi_conv_factor_t3_2023": {
    "excelCell": "J18",
    "excelRow": 18,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 3 (2023)",
    "isFormula": false
  },
  "vi_conv_factor_t3_2030": {
    "excelCell": "K18",
    "excelRow": 18,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 3 (2030)",
    "isFormula": false
  },
  "vi_conv_factor_t3_2035": {
    "excelCell": "L18",
    "excelRow": 18,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 3 (2035)",
    "isFormula": false
  },
  "vi_conv_factor_t3_2040": {
    "excelCell": "M18",
    "excelRow": 18,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 3 (2040)",
    "isFormula": false
  },
  "vi_conv_factor_t3_2045": {
    "excelCell": "N18",
    "excelRow": 18,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 3 (2045)",
    "isFormula": false
  },
  "vi_conv_factor_t3_2047": {
    "excelCell": "O18",
    "excelRow": 18,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 3 (2047)",
    "isFormula": false
  },
  "vi_conv_factor_t3_2050": {
    "excelCell": "P18",
    "excelRow": 18,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 3 (2050)",
    "isFormula": false
  },
  "vi_conv_factor_t3_2055": {
    "excelCell": "Q18",
    "excelRow": 18,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 3 (2055)",
    "isFormula": false
  },
  "vi_conv_factor_t3_2060": {
    "excelCell": "R18",
    "excelRow": 18,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 3 (2060)",
    "isFormula": false
  },
  "vi_conv_factor_t3_2065": {
    "excelCell": "S18",
    "excelRow": 18,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 3 (2065)",
    "isFormula": false
  },
  "vi_conv_factor_t3_2070": {
    "excelCell": "T18",
    "excelRow": 18,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 3 (2070)",
    "isFormula": false
  },
  "vi_conv_factor_t4_2021": {
    "excelCell": "H19",
    "excelRow": 19,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 4 (2021)",
    "isFormula": false
  },
  "vi_conv_factor_t4_2022": {
    "excelCell": "I19",
    "excelRow": 19,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 4 (2022)",
    "isFormula": false
  },
  "vi_conv_factor_t4_2023": {
    "excelCell": "J19",
    "excelRow": 19,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 4 (2023)",
    "isFormula": false
  },
  "vi_conv_factor_t4_2030": {
    "excelCell": "K19",
    "excelRow": 19,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 4 (2030)",
    "isFormula": false
  },
  "vi_conv_factor_t4_2035": {
    "excelCell": "L19",
    "excelRow": 19,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 4 (2035)",
    "isFormula": false
  },
  "vi_conv_factor_t4_2040": {
    "excelCell": "M19",
    "excelRow": 19,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 4 (2040)",
    "isFormula": false
  },
  "vi_conv_factor_t4_2045": {
    "excelCell": "N19",
    "excelRow": 19,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 4 (2045)",
    "isFormula": false
  },
  "vi_conv_factor_t4_2047": {
    "excelCell": "O19",
    "excelRow": 19,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 4 (2047)",
    "isFormula": false
  },
  "vi_conv_factor_t4_2050": {
    "excelCell": "P19",
    "excelRow": 19,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 4 (2050)",
    "isFormula": false
  },
  "vi_conv_factor_t4_2055": {
    "excelCell": "Q19",
    "excelRow": 19,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 4 (2055)",
    "isFormula": false
  },
  "vi_conv_factor_t4_2060": {
    "excelCell": "R19",
    "excelRow": 19,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 4 (2060)",
    "isFormula": false
  },
  "vi_conv_factor_t4_2065": {
    "excelCell": "S19",
    "excelRow": 19,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 4 (2065)",
    "isFormula": false
  },
  "vi_conv_factor_t4_2070": {
    "excelCell": "T19",
    "excelRow": 19,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor Trajectory 4 (2070)",
    "isFormula": false
  },
  "vi_conv_factor_user_2021": {
    "excelCell": "H20",
    "excelRow": 20,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor User Input (2021)",
    "isFormula": false
  },
  "vi_conv_factor_user_2022": {
    "excelCell": "I20",
    "excelRow": 20,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor User Input (2022)",
    "isFormula": false
  },
  "vi_conv_factor_user_2023": {
    "excelCell": "J20",
    "excelRow": 20,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor User Input (2023)",
    "isFormula": false
  },
  "vi_conv_factor_user_2030": {
    "excelCell": "K20",
    "excelRow": 20,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor User Input (2030)",
    "isFormula": false
  },
  "vi_conv_factor_user_2035": {
    "excelCell": "L20",
    "excelRow": 20,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor User Input (2035)",
    "isFormula": false
  },
  "vi_conv_factor_user_2040": {
    "excelCell": "M20",
    "excelRow": 20,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor User Input (2040)",
    "isFormula": false
  },
  "vi_conv_factor_user_2045": {
    "excelCell": "N20",
    "excelRow": 20,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor User Input (2045)",
    "isFormula": false
  },
  "vi_conv_factor_user_2047": {
    "excelCell": "O20",
    "excelRow": 20,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor User Input (2047)",
    "isFormula": false
  },
  "vi_conv_factor_user_2050": {
    "excelCell": "P20",
    "excelRow": 20,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor User Input (2050)",
    "isFormula": false
  },
  "vi_conv_factor_user_2055": {
    "excelCell": "Q20",
    "excelRow": 20,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor User Input (2055)",
    "isFormula": false
  },
  "vi_conv_factor_user_2060": {
    "excelCell": "R20",
    "excelRow": 20,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor User Input (2060)",
    "isFormula": false
  },
  "vi_conv_factor_user_2065": {
    "excelCell": "S20",
    "excelRow": 20,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor User Input (2065)",
    "isFormula": false
  },
  "vi_conv_factor_user_2070": {
    "excelCell": "T20",
    "excelRow": 20,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban Conversion Factor User Input (2070)",
    "isFormula": false
  },
  "vi_fuel_usage_t1_2021": {
    "excelCell": "H25",
    "excelRow": 25,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 1 (2021)",
    "isFormula": false
  },
  "vi_fuel_usage_t1_2022": {
    "excelCell": "I25",
    "excelRow": 25,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 1 (2022)",
    "isFormula": false
  },
  "vi_fuel_usage_t1_2023": {
    "excelCell": "J25",
    "excelRow": 25,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 1 (2023)",
    "isFormula": false
  },
  "vi_fuel_usage_t1_2030": {
    "excelCell": "K25",
    "excelRow": 25,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 1 (2030)",
    "isFormula": false
  },
  "vi_fuel_usage_t1_2035": {
    "excelCell": "L25",
    "excelRow": 25,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 1 (2035)",
    "isFormula": false
  },
  "vi_fuel_usage_t1_2040": {
    "excelCell": "M25",
    "excelRow": 25,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 1 (2040)",
    "isFormula": false
  },
  "vi_fuel_usage_t1_2045": {
    "excelCell": "N25",
    "excelRow": 25,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 1 (2045)",
    "isFormula": false
  },
  "vi_fuel_usage_t1_2047": {
    "excelCell": "O25",
    "excelRow": 25,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 1 (2047)",
    "isFormula": false
  },
  "vi_fuel_usage_t1_2050": {
    "excelCell": "P25",
    "excelRow": 25,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 1 (2050)",
    "isFormula": false
  },
  "vi_fuel_usage_t1_2055": {
    "excelCell": "Q25",
    "excelRow": 25,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 1 (2055)",
    "isFormula": false
  },
  "vi_fuel_usage_t1_2060": {
    "excelCell": "R25",
    "excelRow": 25,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 1 (2060)",
    "isFormula": false
  },
  "vi_fuel_usage_t1_2065": {
    "excelCell": "S25",
    "excelRow": 25,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 1 (2065)",
    "isFormula": false
  },
  "vi_fuel_usage_t1_2070": {
    "excelCell": "T25",
    "excelRow": 25,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 1 (2070)",
    "isFormula": false
  },
  "vi_fuel_usage_t2_2021": {
    "excelCell": "H26",
    "excelRow": 26,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 2 (2021)",
    "isFormula": false
  },
  "vi_fuel_usage_t2_2022": {
    "excelCell": "I26",
    "excelRow": 26,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 2 (2022)",
    "isFormula": false
  },
  "vi_fuel_usage_t2_2023": {
    "excelCell": "J26",
    "excelRow": 26,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 2 (2023)",
    "isFormula": false
  },
  "vi_fuel_usage_t2_2030": {
    "excelCell": "K26",
    "excelRow": 26,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 2 (2030)",
    "isFormula": false
  },
  "vi_fuel_usage_t2_2035": {
    "excelCell": "L26",
    "excelRow": 26,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 2 (2035)",
    "isFormula": false
  },
  "vi_fuel_usage_t2_2040": {
    "excelCell": "M26",
    "excelRow": 26,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 2 (2040)",
    "isFormula": false
  },
  "vi_fuel_usage_t2_2045": {
    "excelCell": "N26",
    "excelRow": 26,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 2 (2045)",
    "isFormula": false
  },
  "vi_fuel_usage_t2_2047": {
    "excelCell": "O26",
    "excelRow": 26,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 2 (2047)",
    "isFormula": false
  },
  "vi_fuel_usage_t2_2050": {
    "excelCell": "P26",
    "excelRow": 26,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 2 (2050)",
    "isFormula": false
  },
  "vi_fuel_usage_t2_2055": {
    "excelCell": "Q26",
    "excelRow": 26,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 2 (2055)",
    "isFormula": false
  },
  "vi_fuel_usage_t2_2060": {
    "excelCell": "R26",
    "excelRow": 26,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 2 (2060)",
    "isFormula": false
  },
  "vi_fuel_usage_t2_2065": {
    "excelCell": "S26",
    "excelRow": 26,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 2 (2065)",
    "isFormula": false
  },
  "vi_fuel_usage_t2_2070": {
    "excelCell": "T26",
    "excelRow": 26,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 2 (2070)",
    "isFormula": false
  },
  "vi_fuel_usage_t3_2021": {
    "excelCell": "H27",
    "excelRow": 27,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 3 (2021)",
    "isFormula": false
  },
  "vi_fuel_usage_t3_2022": {
    "excelCell": "I27",
    "excelRow": 27,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 3 (2022)",
    "isFormula": false
  },
  "vi_fuel_usage_t3_2023": {
    "excelCell": "J27",
    "excelRow": 27,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 3 (2023)",
    "isFormula": false
  },
  "vi_fuel_usage_t3_2030": {
    "excelCell": "K27",
    "excelRow": 27,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 3 (2030)",
    "isFormula": false
  },
  "vi_fuel_usage_t3_2035": {
    "excelCell": "L27",
    "excelRow": 27,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 3 (2035)",
    "isFormula": false
  },
  "vi_fuel_usage_t3_2040": {
    "excelCell": "M27",
    "excelRow": 27,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 3 (2040)",
    "isFormula": false
  },
  "vi_fuel_usage_t3_2045": {
    "excelCell": "N27",
    "excelRow": 27,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 3 (2045)",
    "isFormula": false
  },
  "vi_fuel_usage_t3_2047": {
    "excelCell": "O27",
    "excelRow": 27,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 3 (2047)",
    "isFormula": false
  },
  "vi_fuel_usage_t3_2050": {
    "excelCell": "P27",
    "excelRow": 27,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 3 (2050)",
    "isFormula": false
  },
  "vi_fuel_usage_t3_2055": {
    "excelCell": "Q27",
    "excelRow": 27,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 3 (2055)",
    "isFormula": false
  },
  "vi_fuel_usage_t3_2060": {
    "excelCell": "R27",
    "excelRow": 27,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 3 (2060)",
    "isFormula": false
  },
  "vi_fuel_usage_t3_2065": {
    "excelCell": "S27",
    "excelRow": 27,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 3 (2065)",
    "isFormula": false
  },
  "vi_fuel_usage_t3_2070": {
    "excelCell": "T27",
    "excelRow": 27,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 3 (2070)",
    "isFormula": false
  },
  "vi_fuel_usage_t4_2021": {
    "excelCell": "H28",
    "excelRow": 28,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 4 (2021)",
    "isFormula": false
  },
  "vi_fuel_usage_t4_2022": {
    "excelCell": "I28",
    "excelRow": 28,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 4 (2022)",
    "isFormula": false
  },
  "vi_fuel_usage_t4_2023": {
    "excelCell": "J28",
    "excelRow": 28,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 4 (2023)",
    "isFormula": false
  },
  "vi_fuel_usage_t4_2030": {
    "excelCell": "K28",
    "excelRow": 28,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 4 (2030)",
    "isFormula": false
  },
  "vi_fuel_usage_t4_2035": {
    "excelCell": "L28",
    "excelRow": 28,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 4 (2035)",
    "isFormula": false
  },
  "vi_fuel_usage_t4_2040": {
    "excelCell": "M28",
    "excelRow": 28,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 4 (2040)",
    "isFormula": false
  },
  "vi_fuel_usage_t4_2045": {
    "excelCell": "N28",
    "excelRow": 28,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 4 (2045)",
    "isFormula": false
  },
  "vi_fuel_usage_t4_2047": {
    "excelCell": "O28",
    "excelRow": 28,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 4 (2047)",
    "isFormula": false
  },
  "vi_fuel_usage_t4_2050": {
    "excelCell": "P28",
    "excelRow": 28,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 4 (2050)",
    "isFormula": false
  },
  "vi_fuel_usage_t4_2055": {
    "excelCell": "Q28",
    "excelRow": 28,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 4 (2055)",
    "isFormula": false
  },
  "vi_fuel_usage_t4_2060": {
    "excelCell": "R28",
    "excelRow": 28,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 4 (2060)",
    "isFormula": false
  },
  "vi_fuel_usage_t4_2065": {
    "excelCell": "S28",
    "excelRow": 28,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 4 (2065)",
    "isFormula": false
  },
  "vi_fuel_usage_t4_2070": {
    "excelCell": "T28",
    "excelRow": 28,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage Trajectory 4 (2070)",
    "isFormula": false
  },
  "vi_fuel_usage_user_2021": {
    "excelCell": "H29",
    "excelRow": 29,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage User Input (2021)",
    "isFormula": false
  },
  "vi_fuel_usage_user_2022": {
    "excelCell": "I29",
    "excelRow": 29,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage User Input (2022)",
    "isFormula": false
  },
  "vi_fuel_usage_user_2023": {
    "excelCell": "J29",
    "excelRow": 29,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage User Input (2023)",
    "isFormula": false
  },
  "vi_fuel_usage_user_2030": {
    "excelCell": "K29",
    "excelRow": 29,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage User Input (2030)",
    "isFormula": false
  },
  "vi_fuel_usage_user_2035": {
    "excelCell": "L29",
    "excelRow": 29,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage User Input (2035)",
    "isFormula": false
  },
  "vi_fuel_usage_user_2040": {
    "excelCell": "M29",
    "excelRow": 29,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage User Input (2040)",
    "isFormula": false
  },
  "vi_fuel_usage_user_2045": {
    "excelCell": "N29",
    "excelRow": 29,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage User Input (2045)",
    "isFormula": false
  },
  "vi_fuel_usage_user_2047": {
    "excelCell": "O29",
    "excelRow": 29,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage User Input (2047)",
    "isFormula": false
  },
  "vi_fuel_usage_user_2050": {
    "excelCell": "P29",
    "excelRow": 29,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage User Input (2050)",
    "isFormula": false
  },
  "vi_fuel_usage_user_2055": {
    "excelCell": "Q29",
    "excelRow": 29,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage User Input (2055)",
    "isFormula": false
  },
  "vi_fuel_usage_user_2060": {
    "excelCell": "R29",
    "excelRow": 29,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage User Input (2060)",
    "isFormula": false
  },
  "vi_fuel_usage_user_2065": {
    "excelCell": "S29",
    "excelRow": 29,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage User Input (2065)",
    "isFormula": false
  },
  "vi_fuel_usage_user_2070": {
    "excelCell": "T29",
    "excelRow": 29,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Fuel Usage User Input (2070)",
    "isFormula": false
  },
  "vi_elec_gen_t1_2021": {
    "excelCell": "H34",
    "excelRow": 34,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 1 (2021)",
    "isFormula": false
  },
  "vi_elec_gen_t1_2022": {
    "excelCell": "I34",
    "excelRow": 34,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 1 (2022)",
    "isFormula": false
  },
  "vi_elec_gen_t1_2023": {
    "excelCell": "J34",
    "excelRow": 34,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 1 (2023)",
    "isFormula": false
  },
  "vi_elec_gen_t1_2030": {
    "excelCell": "K34",
    "excelRow": 34,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 1 (2030)",
    "isFormula": false
  },
  "vi_elec_gen_t1_2035": {
    "excelCell": "L34",
    "excelRow": 34,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 1 (2035)",
    "isFormula": false
  },
  "vi_elec_gen_t1_2040": {
    "excelCell": "M34",
    "excelRow": 34,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 1 (2040)",
    "isFormula": false
  },
  "vi_elec_gen_t1_2045": {
    "excelCell": "N34",
    "excelRow": 34,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 1 (2045)",
    "isFormula": false
  },
  "vi_elec_gen_t1_2047": {
    "excelCell": "O34",
    "excelRow": 34,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 1 (2047)",
    "isFormula": false
  },
  "vi_elec_gen_t1_2050": {
    "excelCell": "P34",
    "excelRow": 34,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 1 (2050)",
    "isFormula": false
  },
  "vi_elec_gen_t1_2055": {
    "excelCell": "Q34",
    "excelRow": 34,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 1 (2055)",
    "isFormula": false
  },
  "vi_elec_gen_t1_2060": {
    "excelCell": "R34",
    "excelRow": 34,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 1 (2060)",
    "isFormula": false
  },
  "vi_elec_gen_t1_2065": {
    "excelCell": "S34",
    "excelRow": 34,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 1 (2065)",
    "isFormula": false
  },
  "vi_elec_gen_t1_2070": {
    "excelCell": "T34",
    "excelRow": 34,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 1 (2070)",
    "isFormula": false
  },
  "vi_elec_gen_t2_2021": {
    "excelCell": "H35",
    "excelRow": 35,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 2 (2021)",
    "isFormula": false
  },
  "vi_elec_gen_t2_2022": {
    "excelCell": "I35",
    "excelRow": 35,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 2 (2022)",
    "isFormula": false
  },
  "vi_elec_gen_t2_2023": {
    "excelCell": "J35",
    "excelRow": 35,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 2 (2023)",
    "isFormula": false
  },
  "vi_elec_gen_t2_2030": {
    "excelCell": "K35",
    "excelRow": 35,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 2 (2030)",
    "isFormula": false
  },
  "vi_elec_gen_t2_2035": {
    "excelCell": "L35",
    "excelRow": 35,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 2 (2035)",
    "isFormula": false
  },
  "vi_elec_gen_t2_2040": {
    "excelCell": "M35",
    "excelRow": 35,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 2 (2040)",
    "isFormula": false
  },
  "vi_elec_gen_t2_2045": {
    "excelCell": "N35",
    "excelRow": 35,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 2 (2045)",
    "isFormula": false
  },
  "vi_elec_gen_t2_2047": {
    "excelCell": "O35",
    "excelRow": 35,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 2 (2047)",
    "isFormula": false
  },
  "vi_elec_gen_t2_2050": {
    "excelCell": "P35",
    "excelRow": 35,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 2 (2050)",
    "isFormula": false
  },
  "vi_elec_gen_t2_2055": {
    "excelCell": "Q35",
    "excelRow": 35,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 2 (2055)",
    "isFormula": false
  },
  "vi_elec_gen_t2_2060": {
    "excelCell": "R35",
    "excelRow": 35,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 2 (2060)",
    "isFormula": false
  },
  "vi_elec_gen_t2_2065": {
    "excelCell": "S35",
    "excelRow": 35,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 2 (2065)",
    "isFormula": false
  },
  "vi_elec_gen_t2_2070": {
    "excelCell": "T35",
    "excelRow": 35,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 2 (2070)",
    "isFormula": false
  },
  "vi_elec_gen_t3_2021": {
    "excelCell": "H36",
    "excelRow": 36,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 3 (2021)",
    "isFormula": false
  },
  "vi_elec_gen_t3_2022": {
    "excelCell": "I36",
    "excelRow": 36,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 3 (2022)",
    "isFormula": false
  },
  "vi_elec_gen_t3_2023": {
    "excelCell": "J36",
    "excelRow": 36,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 3 (2023)",
    "isFormula": false
  },
  "vi_elec_gen_t3_2030": {
    "excelCell": "K36",
    "excelRow": 36,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 3 (2030)",
    "isFormula": false
  },
  "vi_elec_gen_t3_2035": {
    "excelCell": "L36",
    "excelRow": 36,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 3 (2035)",
    "isFormula": false
  },
  "vi_elec_gen_t3_2040": {
    "excelCell": "M36",
    "excelRow": 36,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 3 (2040)",
    "isFormula": false
  },
  "vi_elec_gen_t3_2045": {
    "excelCell": "N36",
    "excelRow": 36,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 3 (2045)",
    "isFormula": false
  },
  "vi_elec_gen_t3_2047": {
    "excelCell": "O36",
    "excelRow": 36,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 3 (2047)",
    "isFormula": false
  },
  "vi_elec_gen_t3_2050": {
    "excelCell": "P36",
    "excelRow": 36,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 3 (2050)",
    "isFormula": false
  },
  "vi_elec_gen_t3_2055": {
    "excelCell": "Q36",
    "excelRow": 36,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 3 (2055)",
    "isFormula": false
  },
  "vi_elec_gen_t3_2060": {
    "excelCell": "R36",
    "excelRow": 36,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 3 (2060)",
    "isFormula": false
  },
  "vi_elec_gen_t3_2065": {
    "excelCell": "S36",
    "excelRow": 36,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 3 (2065)",
    "isFormula": false
  },
  "vi_elec_gen_t3_2070": {
    "excelCell": "T36",
    "excelRow": 36,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 3 (2070)",
    "isFormula": false
  },
  "vi_elec_gen_t4_2021": {
    "excelCell": "H37",
    "excelRow": 37,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 4 (2021)",
    "isFormula": false
  },
  "vi_elec_gen_t4_2022": {
    "excelCell": "I37",
    "excelRow": 37,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 4 (2022)",
    "isFormula": false
  },
  "vi_elec_gen_t4_2023": {
    "excelCell": "J37",
    "excelRow": 37,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 4 (2023)",
    "isFormula": false
  },
  "vi_elec_gen_t4_2030": {
    "excelCell": "K37",
    "excelRow": 37,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 4 (2030)",
    "isFormula": false
  },
  "vi_elec_gen_t4_2035": {
    "excelCell": "L37",
    "excelRow": 37,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 4 (2035)",
    "isFormula": false
  },
  "vi_elec_gen_t4_2040": {
    "excelCell": "M37",
    "excelRow": 37,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 4 (2040)",
    "isFormula": false
  },
  "vi_elec_gen_t4_2045": {
    "excelCell": "N37",
    "excelRow": 37,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 4 (2045)",
    "isFormula": false
  },
  "vi_elec_gen_t4_2047": {
    "excelCell": "O37",
    "excelRow": 37,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 4 (2047)",
    "isFormula": false
  },
  "vi_elec_gen_t4_2050": {
    "excelCell": "P37",
    "excelRow": 37,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 4 (2050)",
    "isFormula": false
  },
  "vi_elec_gen_t4_2055": {
    "excelCell": "Q37",
    "excelRow": 37,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 4 (2055)",
    "isFormula": false
  },
  "vi_elec_gen_t4_2060": {
    "excelCell": "R37",
    "excelRow": 37,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 4 (2060)",
    "isFormula": false
  },
  "vi_elec_gen_t4_2065": {
    "excelCell": "S37",
    "excelRow": 37,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 4 (2065)",
    "isFormula": false
  },
  "vi_elec_gen_t4_2070": {
    "excelCell": "T37",
    "excelRow": 37,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation Trajectory 4 (2070)",
    "isFormula": false
  },
  "vi_elec_gen_user_2021": {
    "excelCell": "H38",
    "excelRow": 38,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation User Input (2021)",
    "isFormula": false
  },
  "vi_elec_gen_user_2022": {
    "excelCell": "I38",
    "excelRow": 38,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation User Input (2022)",
    "isFormula": false
  },
  "vi_elec_gen_user_2023": {
    "excelCell": "J38",
    "excelRow": 38,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation User Input (2023)",
    "isFormula": false
  },
  "vi_elec_gen_user_2030": {
    "excelCell": "K38",
    "excelRow": 38,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation User Input (2030)",
    "isFormula": false
  },
  "vi_elec_gen_user_2035": {
    "excelCell": "L38",
    "excelRow": 38,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation User Input (2035)",
    "isFormula": false
  },
  "vi_elec_gen_user_2040": {
    "excelCell": "M38",
    "excelRow": 38,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation User Input (2040)",
    "isFormula": false
  },
  "vi_elec_gen_user_2045": {
    "excelCell": "N38",
    "excelRow": 38,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation User Input (2045)",
    "isFormula": false
  },
  "vi_elec_gen_user_2047": {
    "excelCell": "O38",
    "excelRow": 38,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation User Input (2047)",
    "isFormula": false
  },
  "vi_elec_gen_user_2050": {
    "excelCell": "P38",
    "excelRow": 38,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation User Input (2050)",
    "isFormula": false
  },
  "vi_elec_gen_user_2055": {
    "excelCell": "Q38",
    "excelRow": 38,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation User Input (2055)",
    "isFormula": false
  },
  "vi_elec_gen_user_2060": {
    "excelCell": "R38",
    "excelRow": 38,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation User Input (2060)",
    "isFormula": false
  },
  "vi_elec_gen_user_2065": {
    "excelCell": "S38",
    "excelRow": 38,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation User Input (2065)",
    "isFormula": false
  },
  "vi_elec_gen_user_2070": {
    "excelCell": "T38",
    "excelRow": 38,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Electricity Generation User Input (2070)",
    "isFormula": false
  },
  "vi_chp_gen_t1_2021": {
    "excelCell": "H43",
    "excelRow": 43,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 1 (2021)",
    "isFormula": false
  },
  "vi_chp_gen_t1_2022": {
    "excelCell": "I43",
    "excelRow": 43,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 1 (2022)",
    "isFormula": false
  },
  "vi_chp_gen_t1_2023": {
    "excelCell": "J43",
    "excelRow": 43,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 1 (2023)",
    "isFormula": false
  },
  "vi_chp_gen_t1_2030": {
    "excelCell": "K43",
    "excelRow": 43,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 1 (2030)",
    "isFormula": false
  },
  "vi_chp_gen_t1_2035": {
    "excelCell": "L43",
    "excelRow": 43,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 1 (2035)",
    "isFormula": false
  },
  "vi_chp_gen_t1_2040": {
    "excelCell": "M43",
    "excelRow": 43,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 1 (2040)",
    "isFormula": false
  },
  "vi_chp_gen_t1_2045": {
    "excelCell": "N43",
    "excelRow": 43,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 1 (2045)",
    "isFormula": false
  },
  "vi_chp_gen_t1_2047": {
    "excelCell": "O43",
    "excelRow": 43,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 1 (2047)",
    "isFormula": false
  },
  "vi_chp_gen_t1_2050": {
    "excelCell": "P43",
    "excelRow": 43,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 1 (2050)",
    "isFormula": false
  },
  "vi_chp_gen_t1_2055": {
    "excelCell": "Q43",
    "excelRow": 43,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 1 (2055)",
    "isFormula": false
  },
  "vi_chp_gen_t1_2060": {
    "excelCell": "R43",
    "excelRow": 43,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 1 (2060)",
    "isFormula": false
  },
  "vi_chp_gen_t1_2065": {
    "excelCell": "S43",
    "excelRow": 43,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 1 (2065)",
    "isFormula": false
  },
  "vi_chp_gen_t1_2070": {
    "excelCell": "T43",
    "excelRow": 43,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 1 (2070)",
    "isFormula": false
  },
  "vi_chp_gen_t2_2021": {
    "excelCell": "H44",
    "excelRow": 44,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 2 (2021)",
    "isFormula": false
  },
  "vi_chp_gen_t2_2022": {
    "excelCell": "I44",
    "excelRow": 44,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 2 (2022)",
    "isFormula": false
  },
  "vi_chp_gen_t2_2023": {
    "excelCell": "J44",
    "excelRow": 44,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 2 (2023)",
    "isFormula": false
  },
  "vi_chp_gen_t2_2030": {
    "excelCell": "K44",
    "excelRow": 44,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 2 (2030)",
    "isFormula": false
  },
  "vi_chp_gen_t2_2035": {
    "excelCell": "L44",
    "excelRow": 44,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 2 (2035)",
    "isFormula": false
  },
  "vi_chp_gen_t2_2040": {
    "excelCell": "M44",
    "excelRow": 44,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 2 (2040)",
    "isFormula": false
  },
  "vi_chp_gen_t2_2045": {
    "excelCell": "N44",
    "excelRow": 44,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 2 (2045)",
    "isFormula": false
  },
  "vi_chp_gen_t2_2047": {
    "excelCell": "O44",
    "excelRow": 44,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 2 (2047)",
    "isFormula": false
  },
  "vi_chp_gen_t2_2050": {
    "excelCell": "P44",
    "excelRow": 44,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 2 (2050)",
    "isFormula": false
  },
  "vi_chp_gen_t2_2055": {
    "excelCell": "Q44",
    "excelRow": 44,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 2 (2055)",
    "isFormula": false
  },
  "vi_chp_gen_t2_2060": {
    "excelCell": "R44",
    "excelRow": 44,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 2 (2060)",
    "isFormula": false
  },
  "vi_chp_gen_t2_2065": {
    "excelCell": "S44",
    "excelRow": 44,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 2 (2065)",
    "isFormula": false
  },
  "vi_chp_gen_t2_2070": {
    "excelCell": "T44",
    "excelRow": 44,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 2 (2070)",
    "isFormula": false
  },
  "vi_chp_gen_t3_2021": {
    "excelCell": "H45",
    "excelRow": 45,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 3 (2021)",
    "isFormula": false
  },
  "vi_chp_gen_t3_2022": {
    "excelCell": "I45",
    "excelRow": 45,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 3 (2022)",
    "isFormula": false
  },
  "vi_chp_gen_t3_2023": {
    "excelCell": "J45",
    "excelRow": 45,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 3 (2023)",
    "isFormula": false
  },
  "vi_chp_gen_t3_2030": {
    "excelCell": "K45",
    "excelRow": 45,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 3 (2030)",
    "isFormula": false
  },
  "vi_chp_gen_t3_2035": {
    "excelCell": "L45",
    "excelRow": 45,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 3 (2035)",
    "isFormula": false
  },
  "vi_chp_gen_t3_2040": {
    "excelCell": "M45",
    "excelRow": 45,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 3 (2040)",
    "isFormula": false
  },
  "vi_chp_gen_t3_2045": {
    "excelCell": "N45",
    "excelRow": 45,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 3 (2045)",
    "isFormula": false
  },
  "vi_chp_gen_t3_2047": {
    "excelCell": "O45",
    "excelRow": 45,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 3 (2047)",
    "isFormula": false
  },
  "vi_chp_gen_t3_2050": {
    "excelCell": "P45",
    "excelRow": 45,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 3 (2050)",
    "isFormula": false
  },
  "vi_chp_gen_t3_2055": {
    "excelCell": "Q45",
    "excelRow": 45,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 3 (2055)",
    "isFormula": false
  },
  "vi_chp_gen_t3_2060": {
    "excelCell": "R45",
    "excelRow": 45,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 3 (2060)",
    "isFormula": false
  },
  "vi_chp_gen_t3_2065": {
    "excelCell": "S45",
    "excelRow": 45,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 3 (2065)",
    "isFormula": false
  },
  "vi_chp_gen_t3_2070": {
    "excelCell": "T45",
    "excelRow": 45,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 3 (2070)",
    "isFormula": false
  },
  "vi_chp_gen_t4_2021": {
    "excelCell": "H46",
    "excelRow": 46,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 4 (2021)",
    "isFormula": false
  },
  "vi_chp_gen_t4_2022": {
    "excelCell": "I46",
    "excelRow": 46,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 4 (2022)",
    "isFormula": false
  },
  "vi_chp_gen_t4_2023": {
    "excelCell": "J46",
    "excelRow": 46,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 4 (2023)",
    "isFormula": false
  },
  "vi_chp_gen_t4_2030": {
    "excelCell": "K46",
    "excelRow": 46,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 4 (2030)",
    "isFormula": false
  },
  "vi_chp_gen_t4_2035": {
    "excelCell": "L46",
    "excelRow": 46,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 4 (2035)",
    "isFormula": false
  },
  "vi_chp_gen_t4_2040": {
    "excelCell": "M46",
    "excelRow": 46,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 4 (2040)",
    "isFormula": false
  },
  "vi_chp_gen_t4_2045": {
    "excelCell": "N46",
    "excelRow": 46,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 4 (2045)",
    "isFormula": false
  },
  "vi_chp_gen_t4_2047": {
    "excelCell": "O46",
    "excelRow": 46,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 4 (2047)",
    "isFormula": false
  },
  "vi_chp_gen_t4_2050": {
    "excelCell": "P46",
    "excelRow": 46,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 4 (2050)",
    "isFormula": false
  },
  "vi_chp_gen_t4_2055": {
    "excelCell": "Q46",
    "excelRow": 46,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 4 (2055)",
    "isFormula": false
  },
  "vi_chp_gen_t4_2060": {
    "excelCell": "R46",
    "excelRow": 46,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 4 (2060)",
    "isFormula": false
  },
  "vi_chp_gen_t4_2065": {
    "excelCell": "S46",
    "excelRow": 46,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 4 (2065)",
    "isFormula": false
  },
  "vi_chp_gen_t4_2070": {
    "excelCell": "T46",
    "excelRow": 46,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation Trajectory 4 (2070)",
    "isFormula": false
  },
  "vi_chp_gen_user_2021": {
    "excelCell": "H47",
    "excelRow": 47,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation User Input (2021)",
    "isFormula": false
  },
  "vi_chp_gen_user_2022": {
    "excelCell": "I47",
    "excelRow": 47,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation User Input (2022)",
    "isFormula": false
  },
  "vi_chp_gen_user_2023": {
    "excelCell": "J47",
    "excelRow": 47,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation User Input (2023)",
    "isFormula": false
  },
  "vi_chp_gen_user_2030": {
    "excelCell": "K47",
    "excelRow": 47,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation User Input (2030)",
    "isFormula": false
  },
  "vi_chp_gen_user_2035": {
    "excelCell": "L47",
    "excelRow": 47,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation User Input (2035)",
    "isFormula": false
  },
  "vi_chp_gen_user_2040": {
    "excelCell": "M47",
    "excelRow": 47,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation User Input (2040)",
    "isFormula": false
  },
  "vi_chp_gen_user_2045": {
    "excelCell": "N47",
    "excelRow": 47,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation User Input (2045)",
    "isFormula": false
  },
  "vi_chp_gen_user_2047": {
    "excelCell": "O47",
    "excelRow": 47,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation User Input (2047)",
    "isFormula": false
  },
  "vi_chp_gen_user_2050": {
    "excelCell": "P47",
    "excelRow": 47,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation User Input (2050)",
    "isFormula": false
  },
  "vi_chp_gen_user_2055": {
    "excelCell": "Q47",
    "excelRow": 47,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation User Input (2055)",
    "isFormula": false
  },
  "vi_chp_gen_user_2060": {
    "excelCell": "R47",
    "excelRow": 47,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation User Input (2060)",
    "isFormula": false
  },
  "vi_chp_gen_user_2065": {
    "excelCell": "S47",
    "excelRow": 47,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation User Input (2065)",
    "isFormula": false
  },
  "vi_chp_gen_user_2070": {
    "excelCell": "T47",
    "excelRow": 47,
    "sheet": "VI",
    "unit": "%",
    "description": "VI CHP Generation User Input (2070)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t1_2021": {
    "excelCell": "H52",
    "excelRow": 52,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 1 (2021)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t1_2022": {
    "excelCell": "I52",
    "excelRow": 52,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 1 (2022)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t1_2023": {
    "excelCell": "J52",
    "excelRow": 52,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 1 (2023)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t1_2030": {
    "excelCell": "K52",
    "excelRow": 52,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 1 (2030)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t1_2035": {
    "excelCell": "L52",
    "excelRow": 52,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 1 (2035)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t1_2040": {
    "excelCell": "M52",
    "excelRow": 52,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 1 (2040)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t1_2045": {
    "excelCell": "N52",
    "excelRow": 52,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 1 (2045)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t1_2047": {
    "excelCell": "O52",
    "excelRow": 52,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 1 (2047)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t1_2050": {
    "excelCell": "P52",
    "excelRow": 52,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 1 (2050)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t1_2055": {
    "excelCell": "Q52",
    "excelRow": 52,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 1 (2055)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t1_2060": {
    "excelCell": "R52",
    "excelRow": 52,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 1 (2060)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t1_2065": {
    "excelCell": "S52",
    "excelRow": 52,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 1 (2065)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t1_2070": {
    "excelCell": "T52",
    "excelRow": 52,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 1 (2070)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t2_2021": {
    "excelCell": "H53",
    "excelRow": 53,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 2 (2021)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t2_2022": {
    "excelCell": "I53",
    "excelRow": 53,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 2 (2022)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t2_2023": {
    "excelCell": "J53",
    "excelRow": 53,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 2 (2023)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t2_2030": {
    "excelCell": "K53",
    "excelRow": 53,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 2 (2030)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t2_2035": {
    "excelCell": "L53",
    "excelRow": 53,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 2 (2035)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t2_2040": {
    "excelCell": "M53",
    "excelRow": 53,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 2 (2040)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t2_2045": {
    "excelCell": "N53",
    "excelRow": 53,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 2 (2045)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t2_2047": {
    "excelCell": "O53",
    "excelRow": 53,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 2 (2047)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t2_2050": {
    "excelCell": "P53",
    "excelRow": 53,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 2 (2050)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t2_2055": {
    "excelCell": "Q53",
    "excelRow": 53,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 2 (2055)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t2_2060": {
    "excelCell": "R53",
    "excelRow": 53,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 2 (2060)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t2_2065": {
    "excelCell": "S53",
    "excelRow": 53,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 2 (2065)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t2_2070": {
    "excelCell": "T53",
    "excelRow": 53,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 2 (2070)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t3_2021": {
    "excelCell": "H54",
    "excelRow": 54,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 3 (2021)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t3_2022": {
    "excelCell": "I54",
    "excelRow": 54,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 3 (2022)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t3_2023": {
    "excelCell": "J54",
    "excelRow": 54,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 3 (2023)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t3_2030": {
    "excelCell": "K54",
    "excelRow": 54,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 3 (2030)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t3_2035": {
    "excelCell": "L54",
    "excelRow": 54,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 3 (2035)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t3_2040": {
    "excelCell": "M54",
    "excelRow": 54,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 3 (2040)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t3_2045": {
    "excelCell": "N54",
    "excelRow": 54,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 3 (2045)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t3_2047": {
    "excelCell": "O54",
    "excelRow": 54,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 3 (2047)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t3_2050": {
    "excelCell": "P54",
    "excelRow": 54,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 3 (2050)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t3_2055": {
    "excelCell": "Q54",
    "excelRow": 54,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 3 (2055)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t3_2060": {
    "excelCell": "R54",
    "excelRow": 54,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 3 (2060)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t3_2065": {
    "excelCell": "S54",
    "excelRow": 54,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 3 (2065)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t3_2070": {
    "excelCell": "T54",
    "excelRow": 54,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 3 (2070)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t4_2021": {
    "excelCell": "H55",
    "excelRow": 55,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 4 (2021)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t4_2022": {
    "excelCell": "I55",
    "excelRow": 55,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 4 (2022)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t4_2023": {
    "excelCell": "J55",
    "excelRow": 55,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 4 (2023)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t4_2030": {
    "excelCell": "K55",
    "excelRow": 55,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 4 (2030)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t4_2035": {
    "excelCell": "L55",
    "excelRow": 55,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 4 (2035)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t4_2040": {
    "excelCell": "M55",
    "excelRow": 55,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 4 (2040)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t4_2045": {
    "excelCell": "N55",
    "excelRow": 55,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 4 (2045)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t4_2047": {
    "excelCell": "O55",
    "excelRow": 55,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 4 (2047)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t4_2050": {
    "excelCell": "P55",
    "excelRow": 55,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 4 (2050)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t4_2055": {
    "excelCell": "Q55",
    "excelRow": 55,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 4 (2055)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t4_2060": {
    "excelCell": "R55",
    "excelRow": 55,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 4 (2060)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t4_2065": {
    "excelCell": "S55",
    "excelRow": 55,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 4 (2065)",
    "isFormula": false
  },
  "vi_waste_elec_cap_t4_2070": {
    "excelCell": "T55",
    "excelRow": 55,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap Trajectory 4 (2070)",
    "isFormula": false
  },
  "vi_waste_elec_cap_user_2021": {
    "excelCell": "H56",
    "excelRow": 56,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap User Input (2021)",
    "isFormula": false
  },
  "vi_waste_elec_cap_user_2022": {
    "excelCell": "I56",
    "excelRow": 56,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap User Input (2022)",
    "isFormula": false
  },
  "vi_waste_elec_cap_user_2023": {
    "excelCell": "J56",
    "excelRow": 56,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap User Input (2023)",
    "isFormula": false
  },
  "vi_waste_elec_cap_user_2030": {
    "excelCell": "K56",
    "excelRow": 56,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap User Input (2030)",
    "isFormula": false
  },
  "vi_waste_elec_cap_user_2035": {
    "excelCell": "L56",
    "excelRow": 56,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap User Input (2035)",
    "isFormula": false
  },
  "vi_waste_elec_cap_user_2040": {
    "excelCell": "M56",
    "excelRow": 56,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap User Input (2040)",
    "isFormula": false
  },
  "vi_waste_elec_cap_user_2045": {
    "excelCell": "N56",
    "excelRow": 56,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap User Input (2045)",
    "isFormula": false
  },
  "vi_waste_elec_cap_user_2047": {
    "excelCell": "O56",
    "excelRow": 56,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap User Input (2047)",
    "isFormula": false
  },
  "vi_waste_elec_cap_user_2050": {
    "excelCell": "P56",
    "excelRow": 56,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap User Input (2050)",
    "isFormula": false
  },
  "vi_waste_elec_cap_user_2055": {
    "excelCell": "Q56",
    "excelRow": 56,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap User Input (2055)",
    "isFormula": false
  },
  "vi_waste_elec_cap_user_2060": {
    "excelCell": "R56",
    "excelRow": 56,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap User Input (2060)",
    "isFormula": false
  },
  "vi_waste_elec_cap_user_2065": {
    "excelCell": "S56",
    "excelRow": 56,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap User Input (2065)",
    "isFormula": false
  },
  "vi_waste_elec_cap_user_2070": {
    "excelCell": "T56",
    "excelRow": 56,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to Electricity Cap User Input (2070)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t1_2021": {
    "excelCell": "H61",
    "excelRow": 61,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 1 (2021)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t1_2022": {
    "excelCell": "I61",
    "excelRow": 61,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 1 (2022)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t1_2023": {
    "excelCell": "J61",
    "excelRow": 61,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 1 (2023)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t1_2030": {
    "excelCell": "K61",
    "excelRow": 61,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 1 (2030)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t1_2035": {
    "excelCell": "L61",
    "excelRow": 61,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 1 (2035)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t1_2040": {
    "excelCell": "M61",
    "excelRow": 61,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 1 (2040)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t1_2045": {
    "excelCell": "N61",
    "excelRow": 61,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 1 (2045)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t1_2047": {
    "excelCell": "O61",
    "excelRow": 61,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 1 (2047)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t1_2050": {
    "excelCell": "P61",
    "excelRow": 61,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 1 (2050)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t1_2055": {
    "excelCell": "Q61",
    "excelRow": 61,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 1 (2055)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t1_2060": {
    "excelCell": "R61",
    "excelRow": 61,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 1 (2060)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t1_2065": {
    "excelCell": "S61",
    "excelRow": 61,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 1 (2065)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t1_2070": {
    "excelCell": "T61",
    "excelRow": 61,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 1 (2070)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t2_2021": {
    "excelCell": "H62",
    "excelRow": 62,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 2 (2021)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t2_2022": {
    "excelCell": "I62",
    "excelRow": 62,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 2 (2022)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t2_2023": {
    "excelCell": "J62",
    "excelRow": 62,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 2 (2023)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t2_2030": {
    "excelCell": "K62",
    "excelRow": 62,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 2 (2030)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t2_2035": {
    "excelCell": "L62",
    "excelRow": 62,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 2 (2035)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t2_2040": {
    "excelCell": "M62",
    "excelRow": 62,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 2 (2040)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t2_2045": {
    "excelCell": "N62",
    "excelRow": 62,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 2 (2045)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t2_2047": {
    "excelCell": "O62",
    "excelRow": 62,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 2 (2047)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t2_2050": {
    "excelCell": "P62",
    "excelRow": 62,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 2 (2050)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t2_2055": {
    "excelCell": "Q62",
    "excelRow": 62,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 2 (2055)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t2_2060": {
    "excelCell": "R62",
    "excelRow": 62,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 2 (2060)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t2_2065": {
    "excelCell": "S62",
    "excelRow": 62,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 2 (2065)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t2_2070": {
    "excelCell": "T62",
    "excelRow": 62,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 2 (2070)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t3_2021": {
    "excelCell": "H63",
    "excelRow": 63,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 3 (2021)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t3_2022": {
    "excelCell": "I63",
    "excelRow": 63,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 3 (2022)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t3_2023": {
    "excelCell": "J63",
    "excelRow": 63,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 3 (2023)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t3_2030": {
    "excelCell": "K63",
    "excelRow": 63,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 3 (2030)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t3_2035": {
    "excelCell": "L63",
    "excelRow": 63,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 3 (2035)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t3_2040": {
    "excelCell": "M63",
    "excelRow": 63,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 3 (2040)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t3_2045": {
    "excelCell": "N63",
    "excelRow": 63,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 3 (2045)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t3_2047": {
    "excelCell": "O63",
    "excelRow": 63,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 3 (2047)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t3_2050": {
    "excelCell": "P63",
    "excelRow": 63,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 3 (2050)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t3_2055": {
    "excelCell": "Q63",
    "excelRow": 63,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 3 (2055)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t3_2060": {
    "excelCell": "R63",
    "excelRow": 63,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 3 (2060)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t3_2065": {
    "excelCell": "S63",
    "excelRow": 63,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 3 (2065)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t3_2070": {
    "excelCell": "T63",
    "excelRow": 63,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 3 (2070)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t4_2021": {
    "excelCell": "H64",
    "excelRow": 64,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 4 (2021)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t4_2022": {
    "excelCell": "I64",
    "excelRow": 64,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 4 (2022)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t4_2023": {
    "excelCell": "J64",
    "excelRow": 64,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 4 (2023)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t4_2030": {
    "excelCell": "K64",
    "excelRow": 64,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 4 (2030)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t4_2035": {
    "excelCell": "L64",
    "excelRow": 64,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 4 (2035)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t4_2040": {
    "excelCell": "M64",
    "excelRow": 64,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 4 (2040)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t4_2045": {
    "excelCell": "N64",
    "excelRow": 64,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 4 (2045)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t4_2047": {
    "excelCell": "O64",
    "excelRow": 64,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 4 (2047)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t4_2050": {
    "excelCell": "P64",
    "excelRow": 64,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 4 (2050)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t4_2055": {
    "excelCell": "Q64",
    "excelRow": 64,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 4 (2055)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t4_2060": {
    "excelCell": "R64",
    "excelRow": 64,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 4 (2060)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t4_2065": {
    "excelCell": "S64",
    "excelRow": 64,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 4 (2065)",
    "isFormula": false
  },
  "vi_waste_chp_cap_t4_2070": {
    "excelCell": "T64",
    "excelRow": 64,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap Trajectory 4 (2070)",
    "isFormula": false
  },
  "vi_waste_chp_cap_user_2021": {
    "excelCell": "H65",
    "excelRow": 65,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap User Input (2021)",
    "isFormula": false
  },
  "vi_waste_chp_cap_user_2022": {
    "excelCell": "I65",
    "excelRow": 65,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap User Input (2022)",
    "isFormula": false
  },
  "vi_waste_chp_cap_user_2023": {
    "excelCell": "J65",
    "excelRow": 65,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap User Input (2023)",
    "isFormula": false
  },
  "vi_waste_chp_cap_user_2030": {
    "excelCell": "K65",
    "excelRow": 65,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap User Input (2030)",
    "isFormula": false
  },
  "vi_waste_chp_cap_user_2035": {
    "excelCell": "L65",
    "excelRow": 65,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap User Input (2035)",
    "isFormula": false
  },
  "vi_waste_chp_cap_user_2040": {
    "excelCell": "M65",
    "excelRow": 65,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap User Input (2040)",
    "isFormula": false
  },
  "vi_waste_chp_cap_user_2045": {
    "excelCell": "N65",
    "excelRow": 65,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap User Input (2045)",
    "isFormula": false
  },
  "vi_waste_chp_cap_user_2047": {
    "excelCell": "O65",
    "excelRow": 65,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap User Input (2047)",
    "isFormula": false
  },
  "vi_waste_chp_cap_user_2050": {
    "excelCell": "P65",
    "excelRow": 65,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap User Input (2050)",
    "isFormula": false
  },
  "vi_waste_chp_cap_user_2055": {
    "excelCell": "Q65",
    "excelRow": 65,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap User Input (2055)",
    "isFormula": false
  },
  "vi_waste_chp_cap_user_2060": {
    "excelCell": "R65",
    "excelRow": 65,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap User Input (2060)",
    "isFormula": false
  },
  "vi_waste_chp_cap_user_2065": {
    "excelCell": "S65",
    "excelRow": 65,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap User Input (2065)",
    "isFormula": false
  },
  "vi_waste_chp_cap_user_2070": {
    "excelCell": "T65",
    "excelRow": 65,
    "sheet": "VI",
    "unit": "GW",
    "description": "VI Waste to CHP Cap User Input (2070)",
    "isFormula": false
  },
  "vi_msw_urban_per_capita_2021": {
    "excelCell": "H150",
    "excelRow": 150,
    "sheet": "VI",
    "unit": "kg/capita/day",
    "description": "VI Daily Urban Per Capita MSW Generated (2021)",
    "isFormula": false
  },
  "vi_msw_urban_per_capita_2022": {
    "excelCell": "I150",
    "excelRow": 150,
    "sheet": "VI",
    "unit": "kg/capita/day",
    "description": "VI Daily Urban Per Capita MSW Generated (2022)",
    "isFormula": false
  },
  "vi_msw_urban_per_capita_2023": {
    "excelCell": "J150",
    "excelRow": 150,
    "sheet": "VI",
    "unit": "kg/capita/day",
    "description": "VI Daily Urban Per Capita MSW Generated (2023)",
    "isFormula": false
  },
  "vi_msw_urban_per_capita_2030": {
    "excelCell": "K150",
    "excelRow": 150,
    "sheet": "VI",
    "unit": "kg/capita/day",
    "description": "VI Daily Urban Per Capita MSW Generated (2030)",
    "isFormula": false
  },
  "vi_msw_urban_per_capita_2035": {
    "excelCell": "L150",
    "excelRow": 150,
    "sheet": "VI",
    "unit": "kg/capita/day",
    "description": "VI Daily Urban Per Capita MSW Generated (2035)",
    "isFormula": false
  },
  "vi_msw_urban_per_capita_2040": {
    "excelCell": "M150",
    "excelRow": 150,
    "sheet": "VI",
    "unit": "kg/capita/day",
    "description": "VI Daily Urban Per Capita MSW Generated (2040)",
    "isFormula": false
  },
  "vi_msw_urban_per_capita_2045": {
    "excelCell": "N150",
    "excelRow": 150,
    "sheet": "VI",
    "unit": "kg/capita/day",
    "description": "VI Daily Urban Per Capita MSW Generated (2045)",
    "isFormula": false
  },
  "vi_msw_urban_per_capita_2047": {
    "excelCell": "O150",
    "excelRow": 150,
    "sheet": "VI",
    "unit": "kg/capita/day",
    "description": "VI Daily Urban Per Capita MSW Generated (2047)",
    "isFormula": false
  },
  "vi_msw_urban_per_capita_2050": {
    "excelCell": "P150",
    "excelRow": 150,
    "sheet": "VI",
    "unit": "kg/capita/day",
    "description": "VI Daily Urban Per Capita MSW Generated (2050)",
    "isFormula": false
  },
  "vi_msw_urban_per_capita_2055": {
    "excelCell": "Q150",
    "excelRow": 150,
    "sheet": "VI",
    "unit": "kg/capita/day",
    "description": "VI Daily Urban Per Capita MSW Generated (2055)",
    "isFormula": false
  },
  "vi_msw_urban_per_capita_2060": {
    "excelCell": "R150",
    "excelRow": 150,
    "sheet": "VI",
    "unit": "kg/capita/day",
    "description": "VI Daily Urban Per Capita MSW Generated (2060)",
    "isFormula": false
  },
  "vi_msw_urban_per_capita_2065": {
    "excelCell": "S150",
    "excelRow": 150,
    "sheet": "VI",
    "unit": "kg/capita/day",
    "description": "VI Daily Urban Per Capita MSW Generated (2065)",
    "isFormula": false
  },
  "vi_msw_urban_per_capita_2070": {
    "excelCell": "T150",
    "excelRow": 150,
    "sheet": "VI",
    "unit": "kg/capita/day",
    "description": "VI Daily Urban Per Capita MSW Generated (2070)",
    "isFormula": false
  },
  "vi_msw_rural_per_capita_2021": {
    "excelCell": "H160",
    "excelRow": 160,
    "sheet": "VI",
    "unit": "kg/capita/day",
    "description": "VI Daily Rural Per Capita Organic MSW Generated (2021)",
    "isFormula": false
  },
  "vi_msw_rural_per_capita_2022": {
    "excelCell": "I160",
    "excelRow": 160,
    "sheet": "VI",
    "unit": "kg/capita/day",
    "description": "VI Daily Rural Per Capita Organic MSW Generated (2022)",
    "isFormula": false
  },
  "vi_msw_rural_per_capita_2023": {
    "excelCell": "J160",
    "excelRow": 160,
    "sheet": "VI",
    "unit": "kg/capita/day",
    "description": "VI Daily Rural Per Capita Organic MSW Generated (2023)",
    "isFormula": false
  },
  "vi_msw_rural_per_capita_2030": {
    "excelCell": "K160",
    "excelRow": 160,
    "sheet": "VI",
    "unit": "kg/capita/day",
    "description": "VI Daily Rural Per Capita Organic MSW Generated (2030)",
    "isFormula": false
  },
  "vi_msw_rural_per_capita_2035": {
    "excelCell": "L160",
    "excelRow": 160,
    "sheet": "VI",
    "unit": "kg/capita/day",
    "description": "VI Daily Rural Per Capita Organic MSW Generated (2035)",
    "isFormula": false
  },
  "vi_msw_rural_per_capita_2040": {
    "excelCell": "M160",
    "excelRow": 160,
    "sheet": "VI",
    "unit": "kg/capita/day",
    "description": "VI Daily Rural Per Capita Organic MSW Generated (2040)",
    "isFormula": false
  },
  "vi_msw_rural_per_capita_2045": {
    "excelCell": "N160",
    "excelRow": 160,
    "sheet": "VI",
    "unit": "kg/capita/day",
    "description": "VI Daily Rural Per Capita Organic MSW Generated (2045)",
    "isFormula": false
  },
  "vi_msw_rural_per_capita_2047": {
    "excelCell": "O160",
    "excelRow": 160,
    "sheet": "VI",
    "unit": "kg/capita/day",
    "description": "VI Daily Rural Per Capita Organic MSW Generated (2047)",
    "isFormula": false
  },
  "vi_msw_rural_per_capita_2050": {
    "excelCell": "P160",
    "excelRow": 160,
    "sheet": "VI",
    "unit": "kg/capita/day",
    "description": "VI Daily Rural Per Capita Organic MSW Generated (2050)",
    "isFormula": false
  },
  "vi_msw_rural_per_capita_2055": {
    "excelCell": "Q160",
    "excelRow": 160,
    "sheet": "VI",
    "unit": "kg/capita/day",
    "description": "VI Daily Rural Per Capita Organic MSW Generated (2055)",
    "isFormula": false
  },
  "vi_msw_rural_per_capita_2060": {
    "excelCell": "R160",
    "excelRow": 160,
    "sheet": "VI",
    "unit": "kg/capita/day",
    "description": "VI Daily Rural Per Capita Organic MSW Generated (2060)",
    "isFormula": false
  },
  "vi_msw_rural_per_capita_2065": {
    "excelCell": "S160",
    "excelRow": 160,
    "sheet": "VI",
    "unit": "kg/capita/day",
    "description": "VI Daily Rural Per Capita Organic MSW Generated (2065)",
    "isFormula": false
  },
  "vi_msw_rural_per_capita_2070": {
    "excelCell": "T160",
    "excelRow": 160,
    "sheet": "VI",
    "unit": "kg/capita/day",
    "description": "VI Daily Rural Per Capita Organic MSW Generated (2070)",
    "isFormula": false
  },
  "vi_msw_urban_coll_eff_2021": {
    "excelCell": "H170",
    "excelRow": 170,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban MSW Collection Efficiency (2021)",
    "isFormula": false
  },
  "vi_msw_urban_coll_eff_2022": {
    "excelCell": "I170",
    "excelRow": 170,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban MSW Collection Efficiency (2022)",
    "isFormula": false
  },
  "vi_msw_urban_coll_eff_2023": {
    "excelCell": "J170",
    "excelRow": 170,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban MSW Collection Efficiency (2023)",
    "isFormula": false
  },
  "vi_msw_urban_coll_eff_2030": {
    "excelCell": "K170",
    "excelRow": 170,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban MSW Collection Efficiency (2030)",
    "isFormula": false
  },
  "vi_msw_urban_coll_eff_2035": {
    "excelCell": "L170",
    "excelRow": 170,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban MSW Collection Efficiency (2035)",
    "isFormula": false
  },
  "vi_msw_urban_coll_eff_2040": {
    "excelCell": "M170",
    "excelRow": 170,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban MSW Collection Efficiency (2040)",
    "isFormula": false
  },
  "vi_msw_urban_coll_eff_2045": {
    "excelCell": "N170",
    "excelRow": 170,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban MSW Collection Efficiency (2045)",
    "isFormula": false
  },
  "vi_msw_urban_coll_eff_2047": {
    "excelCell": "O170",
    "excelRow": 170,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban MSW Collection Efficiency (2047)",
    "isFormula": false
  },
  "vi_msw_urban_coll_eff_2050": {
    "excelCell": "P170",
    "excelRow": 170,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban MSW Collection Efficiency (2050)",
    "isFormula": false
  },
  "vi_msw_urban_coll_eff_2055": {
    "excelCell": "Q170",
    "excelRow": 170,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban MSW Collection Efficiency (2055)",
    "isFormula": false
  },
  "vi_msw_urban_coll_eff_2060": {
    "excelCell": "R170",
    "excelRow": 170,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban MSW Collection Efficiency (2060)",
    "isFormula": false
  },
  "vi_msw_urban_coll_eff_2065": {
    "excelCell": "S170",
    "excelRow": 170,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban MSW Collection Efficiency (2065)",
    "isFormula": false
  },
  "vi_msw_urban_coll_eff_2070": {
    "excelCell": "T170",
    "excelRow": 170,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban MSW Collection Efficiency (2070)",
    "isFormula": false
  },
  "vi_msw_rural_coll_eff_2021": {
    "excelCell": "H180",
    "excelRow": 180,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Rural MSW Collection Efficiency (2021)",
    "isFormula": false
  },
  "vi_msw_rural_coll_eff_2022": {
    "excelCell": "I180",
    "excelRow": 180,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Rural MSW Collection Efficiency (2022)",
    "isFormula": false
  },
  "vi_msw_rural_coll_eff_2023": {
    "excelCell": "J180",
    "excelRow": 180,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Rural MSW Collection Efficiency (2023)",
    "isFormula": false
  },
  "vi_msw_rural_coll_eff_2030": {
    "excelCell": "K180",
    "excelRow": 180,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Rural MSW Collection Efficiency (2030)",
    "isFormula": false
  },
  "vi_msw_rural_coll_eff_2035": {
    "excelCell": "L180",
    "excelRow": 180,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Rural MSW Collection Efficiency (2035)",
    "isFormula": false
  },
  "vi_msw_rural_coll_eff_2040": {
    "excelCell": "M180",
    "excelRow": 180,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Rural MSW Collection Efficiency (2040)",
    "isFormula": false
  },
  "vi_msw_rural_coll_eff_2045": {
    "excelCell": "N180",
    "excelRow": 180,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Rural MSW Collection Efficiency (2045)",
    "isFormula": false
  },
  "vi_msw_rural_coll_eff_2047": {
    "excelCell": "O180",
    "excelRow": 180,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Rural MSW Collection Efficiency (2047)",
    "isFormula": false
  },
  "vi_msw_rural_coll_eff_2050": {
    "excelCell": "P180",
    "excelRow": 180,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Rural MSW Collection Efficiency (2050)",
    "isFormula": false
  },
  "vi_msw_rural_coll_eff_2055": {
    "excelCell": "Q180",
    "excelRow": 180,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Rural MSW Collection Efficiency (2055)",
    "isFormula": false
  },
  "vi_msw_rural_coll_eff_2060": {
    "excelCell": "R180",
    "excelRow": 180,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Rural MSW Collection Efficiency (2060)",
    "isFormula": false
  },
  "vi_msw_rural_coll_eff_2065": {
    "excelCell": "S180",
    "excelRow": 180,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Rural MSW Collection Efficiency (2065)",
    "isFormula": false
  },
  "vi_msw_rural_coll_eff_2070": {
    "excelCell": "T180",
    "excelRow": 180,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Rural MSW Collection Efficiency (2070)",
    "isFormula": false
  },
  "vi_msw_urban_seg_eff_2021": {
    "excelCell": "H190",
    "excelRow": 190,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban MSW Segregation Efficiency (2021)",
    "isFormula": false
  },
  "vi_msw_urban_seg_eff_2022": {
    "excelCell": "I190",
    "excelRow": 190,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban MSW Segregation Efficiency (2022)",
    "isFormula": false
  },
  "vi_msw_urban_seg_eff_2023": {
    "excelCell": "J190",
    "excelRow": 190,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban MSW Segregation Efficiency (2023)",
    "isFormula": false
  },
  "vi_msw_urban_seg_eff_2030": {
    "excelCell": "K190",
    "excelRow": 190,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban MSW Segregation Efficiency (2030)",
    "isFormula": false
  },
  "vi_msw_urban_seg_eff_2035": {
    "excelCell": "L190",
    "excelRow": 190,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban MSW Segregation Efficiency (2035)",
    "isFormula": false
  },
  "vi_msw_urban_seg_eff_2040": {
    "excelCell": "M190",
    "excelRow": 190,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban MSW Segregation Efficiency (2040)",
    "isFormula": false
  },
  "vi_msw_urban_seg_eff_2045": {
    "excelCell": "N190",
    "excelRow": 190,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban MSW Segregation Efficiency (2045)",
    "isFormula": false
  },
  "vi_msw_urban_seg_eff_2047": {
    "excelCell": "O190",
    "excelRow": 190,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban MSW Segregation Efficiency (2047)",
    "isFormula": false
  },
  "vi_msw_urban_seg_eff_2050": {
    "excelCell": "P190",
    "excelRow": 190,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban MSW Segregation Efficiency (2050)",
    "isFormula": false
  },
  "vi_msw_urban_seg_eff_2055": {
    "excelCell": "Q190",
    "excelRow": 190,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban MSW Segregation Efficiency (2055)",
    "isFormula": false
  },
  "vi_msw_urban_seg_eff_2060": {
    "excelCell": "R190",
    "excelRow": 190,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban MSW Segregation Efficiency (2060)",
    "isFormula": false
  },
  "vi_msw_urban_seg_eff_2065": {
    "excelCell": "S190",
    "excelRow": 190,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban MSW Segregation Efficiency (2065)",
    "isFormula": false
  },
  "vi_msw_urban_seg_eff_2070": {
    "excelCell": "T190",
    "excelRow": 190,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Urban MSW Segregation Efficiency (2070)",
    "isFormula": false
  },
  "vi_msw_rural_seg_eff_2021": {
    "excelCell": "H200",
    "excelRow": 200,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Rural MSW Segregation Efficiency (2021)",
    "isFormula": false
  },
  "vi_msw_rural_seg_eff_2022": {
    "excelCell": "I200",
    "excelRow": 200,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Rural MSW Segregation Efficiency (2022)",
    "isFormula": false
  },
  "vi_msw_rural_seg_eff_2023": {
    "excelCell": "J200",
    "excelRow": 200,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Rural MSW Segregation Efficiency (2023)",
    "isFormula": false
  },
  "vi_msw_rural_seg_eff_2030": {
    "excelCell": "K200",
    "excelRow": 200,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Rural MSW Segregation Efficiency (2030)",
    "isFormula": false
  },
  "vi_msw_rural_seg_eff_2035": {
    "excelCell": "L200",
    "excelRow": 200,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Rural MSW Segregation Efficiency (2035)",
    "isFormula": false
  },
  "vi_msw_rural_seg_eff_2040": {
    "excelCell": "M200",
    "excelRow": 200,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Rural MSW Segregation Efficiency (2040)",
    "isFormula": false
  },
  "vi_msw_rural_seg_eff_2045": {
    "excelCell": "N200",
    "excelRow": 200,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Rural MSW Segregation Efficiency (2045)",
    "isFormula": false
  },
  "vi_msw_rural_seg_eff_2047": {
    "excelCell": "O200",
    "excelRow": 200,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Rural MSW Segregation Efficiency (2047)",
    "isFormula": false
  },
  "vi_msw_rural_seg_eff_2050": {
    "excelCell": "P200",
    "excelRow": 200,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Rural MSW Segregation Efficiency (2050)",
    "isFormula": false
  },
  "vi_msw_rural_seg_eff_2055": {
    "excelCell": "Q200",
    "excelRow": 200,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Rural MSW Segregation Efficiency (2055)",
    "isFormula": false
  },
  "vi_msw_rural_seg_eff_2060": {
    "excelCell": "R200",
    "excelRow": 200,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Rural MSW Segregation Efficiency (2060)",
    "isFormula": false
  },
  "vi_msw_rural_seg_eff_2065": {
    "excelCell": "S200",
    "excelRow": 200,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Rural MSW Segregation Efficiency (2065)",
    "isFormula": false
  },
  "vi_msw_rural_seg_eff_2070": {
    "excelCell": "T200",
    "excelRow": 200,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Rural MSW Segregation Efficiency (2070)",
    "isFormula": false
  },
  "vi_msw_comp_organic_2021": {
    "excelCell": "H210",
    "excelRow": 210,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Organic/ compostables (food waste) (%) (2021)",
    "isFormula": false
  },
  "vi_msw_comp_organic_2022": {
    "excelCell": "I210",
    "excelRow": 210,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Organic/ compostables (food waste) (%) (2022)",
    "isFormula": false
  },
  "vi_msw_comp_organic_2023": {
    "excelCell": "J210",
    "excelRow": 210,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Organic/ compostables (food waste) (%) (2023)",
    "isFormula": false
  },
  "vi_msw_comp_organic_2030": {
    "excelCell": "K210",
    "excelRow": 210,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Organic/ compostables (food waste) (%) (2030)",
    "isFormula": false
  },
  "vi_msw_comp_organic_2035": {
    "excelCell": "L210",
    "excelRow": 210,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Organic/ compostables (food waste) (%) (2035)",
    "isFormula": false
  },
  "vi_msw_comp_organic_2040": {
    "excelCell": "M210",
    "excelRow": 210,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Organic/ compostables (food waste) (%) (2040)",
    "isFormula": false
  },
  "vi_msw_comp_organic_2045": {
    "excelCell": "N210",
    "excelRow": 210,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Organic/ compostables (food waste) (%) (2045)",
    "isFormula": false
  },
  "vi_msw_comp_organic_2047": {
    "excelCell": "O210",
    "excelRow": 210,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Organic/ compostables (food waste) (%) (2047)",
    "isFormula": false
  },
  "vi_msw_comp_organic_2050": {
    "excelCell": "P210",
    "excelRow": 210,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Organic/ compostables (food waste) (%) (2050)",
    "isFormula": false
  },
  "vi_msw_comp_organic_2055": {
    "excelCell": "Q210",
    "excelRow": 210,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Organic/ compostables (food waste) (%) (2055)",
    "isFormula": false
  },
  "vi_msw_comp_organic_2060": {
    "excelCell": "R210",
    "excelRow": 210,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Organic/ compostables (food waste) (%) (2060)",
    "isFormula": false
  },
  "vi_msw_comp_organic_2065": {
    "excelCell": "S210",
    "excelRow": 210,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Organic/ compostables (food waste) (%) (2065)",
    "isFormula": false
  },
  "vi_msw_comp_organic_2070": {
    "excelCell": "T210",
    "excelRow": 210,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Organic/ compostables (food waste) (%) (2070)",
    "isFormula": false
  },
  "vi_msw_comp_combust_2021": {
    "excelCell": "H211",
    "excelRow": 211,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Combustibles (paper, wood, plastics, rags, cloth, etc.) (%) (2021)",
    "isFormula": false
  },
  "vi_msw_comp_combust_2022": {
    "excelCell": "I211",
    "excelRow": 211,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Combustibles (paper, wood, plastics, rags, cloth, etc.) (%) (2022)",
    "isFormula": false
  },
  "vi_msw_comp_combust_2023": {
    "excelCell": "J211",
    "excelRow": 211,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Combustibles (paper, wood, plastics, rags, cloth, etc.) (%) (2023)",
    "isFormula": false
  },
  "vi_msw_comp_combust_2030": {
    "excelCell": "K211",
    "excelRow": 211,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Combustibles (paper, wood, plastics, rags, cloth, etc.) (%) (2030)",
    "isFormula": false
  },
  "vi_msw_comp_combust_2035": {
    "excelCell": "L211",
    "excelRow": 211,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Combustibles (paper, wood, plastics, rags, cloth, etc.) (%) (2035)",
    "isFormula": false
  },
  "vi_msw_comp_combust_2040": {
    "excelCell": "M211",
    "excelRow": 211,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Combustibles (paper, wood, plastics, rags, cloth, etc.) (%) (2040)",
    "isFormula": false
  },
  "vi_msw_comp_combust_2045": {
    "excelCell": "N211",
    "excelRow": 211,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Combustibles (paper, wood, plastics, rags, cloth, etc.) (%) (2045)",
    "isFormula": false
  },
  "vi_msw_comp_combust_2047": {
    "excelCell": "O211",
    "excelRow": 211,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Combustibles (paper, wood, plastics, rags, cloth, etc.) (%) (2047)",
    "isFormula": false
  },
  "vi_msw_comp_combust_2050": {
    "excelCell": "P211",
    "excelRow": 211,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Combustibles (paper, wood, plastics, rags, cloth, etc.) (%) (2050)",
    "isFormula": false
  },
  "vi_msw_comp_combust_2055": {
    "excelCell": "Q211",
    "excelRow": 211,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Combustibles (paper, wood, plastics, rags, cloth, etc.) (%) (2055)",
    "isFormula": false
  },
  "vi_msw_comp_combust_2060": {
    "excelCell": "R211",
    "excelRow": 211,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Combustibles (paper, wood, plastics, rags, cloth, etc.) (%) (2060)",
    "isFormula": false
  },
  "vi_msw_comp_combust_2065": {
    "excelCell": "S211",
    "excelRow": 211,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Combustibles (paper, wood, plastics, rags, cloth, etc.) (%) (2065)",
    "isFormula": false
  },
  "vi_msw_comp_combust_2070": {
    "excelCell": "T211",
    "excelRow": 211,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Combustibles (paper, wood, plastics, rags, cloth, etc.) (%) (2070)",
    "isFormula": false
  },
  "vi_msw_comp_recycl_2021": {
    "excelCell": "H212",
    "excelRow": 212,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Recyclables/inorganic (metals, ceramics, glass) (%) (2021)",
    "isFormula": false
  },
  "vi_msw_comp_recycl_2022": {
    "excelCell": "I212",
    "excelRow": 212,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Recyclables/inorganic (metals, ceramics, glass) (%) (2022)",
    "isFormula": false
  },
  "vi_msw_comp_recycl_2023": {
    "excelCell": "J212",
    "excelRow": 212,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Recyclables/inorganic (metals, ceramics, glass) (%) (2023)",
    "isFormula": false
  },
  "vi_msw_comp_recycl_2030": {
    "excelCell": "K212",
    "excelRow": 212,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Recyclables/inorganic (metals, ceramics, glass) (%) (2030)",
    "isFormula": false
  },
  "vi_msw_comp_recycl_2035": {
    "excelCell": "L212",
    "excelRow": 212,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Recyclables/inorganic (metals, ceramics, glass) (%) (2035)",
    "isFormula": false
  },
  "vi_msw_comp_recycl_2040": {
    "excelCell": "M212",
    "excelRow": 212,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Recyclables/inorganic (metals, ceramics, glass) (%) (2040)",
    "isFormula": false
  },
  "vi_msw_comp_recycl_2045": {
    "excelCell": "N212",
    "excelRow": 212,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Recyclables/inorganic (metals, ceramics, glass) (%) (2045)",
    "isFormula": false
  },
  "vi_msw_comp_recycl_2047": {
    "excelCell": "O212",
    "excelRow": 212,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Recyclables/inorganic (metals, ceramics, glass) (%) (2047)",
    "isFormula": false
  },
  "vi_msw_comp_recycl_2050": {
    "excelCell": "P212",
    "excelRow": 212,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Recyclables/inorganic (metals, ceramics, glass) (%) (2050)",
    "isFormula": false
  },
  "vi_msw_comp_recycl_2055": {
    "excelCell": "Q212",
    "excelRow": 212,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Recyclables/inorganic (metals, ceramics, glass) (%) (2055)",
    "isFormula": false
  },
  "vi_msw_comp_recycl_2060": {
    "excelCell": "R212",
    "excelRow": 212,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Recyclables/inorganic (metals, ceramics, glass) (%) (2060)",
    "isFormula": false
  },
  "vi_msw_comp_recycl_2065": {
    "excelCell": "S212",
    "excelRow": 212,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Recyclables/inorganic (metals, ceramics, glass) (%) (2065)",
    "isFormula": false
  },
  "vi_msw_comp_recycl_2070": {
    "excelCell": "T212",
    "excelRow": 212,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Recyclables/inorganic (metals, ceramics, glass) (%) (2070)",
    "isFormula": false
  },
  "vi_msw_comp_others_2021": {
    "excelCell": "H213",
    "excelRow": 213,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Others (dust, ash, fines, inerts) (%) (2021)",
    "isFormula": false
  },
  "vi_msw_comp_others_2022": {
    "excelCell": "I213",
    "excelRow": 213,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Others (dust, ash, fines, inerts) (%) (2022)",
    "isFormula": false
  },
  "vi_msw_comp_others_2023": {
    "excelCell": "J213",
    "excelRow": 213,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Others (dust, ash, fines, inerts) (%) (2023)",
    "isFormula": false
  },
  "vi_msw_comp_others_2030": {
    "excelCell": "K213",
    "excelRow": 213,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Others (dust, ash, fines, inerts) (%) (2030)",
    "isFormula": false
  },
  "vi_msw_comp_others_2035": {
    "excelCell": "L213",
    "excelRow": 213,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Others (dust, ash, fines, inerts) (%) (2035)",
    "isFormula": false
  },
  "vi_msw_comp_others_2040": {
    "excelCell": "M213",
    "excelRow": 213,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Others (dust, ash, fines, inerts) (%) (2040)",
    "isFormula": false
  },
  "vi_msw_comp_others_2045": {
    "excelCell": "N213",
    "excelRow": 213,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Others (dust, ash, fines, inerts) (%) (2045)",
    "isFormula": false
  },
  "vi_msw_comp_others_2047": {
    "excelCell": "O213",
    "excelRow": 213,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Others (dust, ash, fines, inerts) (%) (2047)",
    "isFormula": false
  },
  "vi_msw_comp_others_2050": {
    "excelCell": "P213",
    "excelRow": 213,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Others (dust, ash, fines, inerts) (%) (2050)",
    "isFormula": false
  },
  "vi_msw_comp_others_2055": {
    "excelCell": "Q213",
    "excelRow": 213,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Others (dust, ash, fines, inerts) (%) (2055)",
    "isFormula": false
  },
  "vi_msw_comp_others_2060": {
    "excelCell": "R213",
    "excelRow": 213,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Others (dust, ash, fines, inerts) (%) (2060)",
    "isFormula": false
  },
  "vi_msw_comp_others_2065": {
    "excelCell": "S213",
    "excelRow": 213,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Others (dust, ash, fines, inerts) (%) (2065)",
    "isFormula": false
  },
  "vi_msw_comp_others_2070": {
    "excelCell": "T213",
    "excelRow": 213,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Others (dust, ash, fines, inerts) (%) (2070)",
    "isFormula": false
  },
  "vi_waste_elec_plf_2021": {
    "excelCell": "H94",
    "excelRow": 94,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Waste to Electricity PLF (2021)",
    "isFormula": false
  },
  "vi_waste_elec_plf_2022": {
    "excelCell": "I94",
    "excelRow": 94,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Waste to Electricity PLF (2022)",
    "isFormula": false
  },
  "vi_waste_elec_plf_2023": {
    "excelCell": "J94",
    "excelRow": 94,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Waste to Electricity PLF (2023)",
    "isFormula": false
  },
  "vi_waste_elec_plf_2030": {
    "excelCell": "K94",
    "excelRow": 94,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Waste to Electricity PLF (2030)",
    "isFormula": false
  },
  "vi_waste_elec_plf_2035": {
    "excelCell": "L94",
    "excelRow": 94,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Waste to Electricity PLF (2035)",
    "isFormula": false
  },
  "vi_waste_elec_plf_2040": {
    "excelCell": "M94",
    "excelRow": 94,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Waste to Electricity PLF (2040)",
    "isFormula": false
  },
  "vi_waste_elec_plf_2045": {
    "excelCell": "N94",
    "excelRow": 94,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Waste to Electricity PLF (2045)",
    "isFormula": false
  },
  "vi_waste_elec_plf_2047": {
    "excelCell": "O94",
    "excelRow": 94,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Waste to Electricity PLF (2047)",
    "isFormula": false
  },
  "vi_waste_elec_plf_2050": {
    "excelCell": "P94",
    "excelRow": 94,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Waste to Electricity PLF (2050)",
    "isFormula": false
  },
  "vi_waste_elec_plf_2055": {
    "excelCell": "Q94",
    "excelRow": 94,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Waste to Electricity PLF (2055)",
    "isFormula": false
  },
  "vi_waste_elec_plf_2060": {
    "excelCell": "R94",
    "excelRow": 94,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Waste to Electricity PLF (2060)",
    "isFormula": false
  },
  "vi_waste_elec_plf_2065": {
    "excelCell": "S94",
    "excelRow": 94,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Waste to Electricity PLF (2065)",
    "isFormula": false
  },
  "vi_waste_elec_plf_2070": {
    "excelCell": "T94",
    "excelRow": 94,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Waste to Electricity PLF (2070)",
    "isFormula": false
  },
  "vi_land_req_2021": {
    "excelCell": "H268",
    "excelRow": 268,
    "sheet": "VI",
    "unit": "ha/GW",
    "description": "VI Land required for waste to electricity generation (2021)",
    "isFormula": false
  },
  "vi_land_req_2022": {
    "excelCell": "I268",
    "excelRow": 268,
    "sheet": "VI",
    "unit": "ha/GW",
    "description": "VI Land required for waste to electricity generation (2022)",
    "isFormula": false
  },
  "vi_land_req_2023": {
    "excelCell": "J268",
    "excelRow": 268,
    "sheet": "VI",
    "unit": "ha/GW",
    "description": "VI Land required for waste to electricity generation (2023)",
    "isFormula": false
  },
  "vi_land_req_2030": {
    "excelCell": "K268",
    "excelRow": 268,
    "sheet": "VI",
    "unit": "ha/GW",
    "description": "VI Land required for waste to electricity generation (2030)",
    "isFormula": false
  },
  "vi_land_req_2035": {
    "excelCell": "L268",
    "excelRow": 268,
    "sheet": "VI",
    "unit": "ha/GW",
    "description": "VI Land required for waste to electricity generation (2035)",
    "isFormula": false
  },
  "vi_land_req_2040": {
    "excelCell": "M268",
    "excelRow": 268,
    "sheet": "VI",
    "unit": "ha/GW",
    "description": "VI Land required for waste to electricity generation (2040)",
    "isFormula": false
  },
  "vi_land_req_2045": {
    "excelCell": "N268",
    "excelRow": 268,
    "sheet": "VI",
    "unit": "ha/GW",
    "description": "VI Land required for waste to electricity generation (2045)",
    "isFormula": false
  },
  "vi_land_req_2047": {
    "excelCell": "O268",
    "excelRow": 268,
    "sheet": "VI",
    "unit": "ha/GW",
    "description": "VI Land required for waste to electricity generation (2047)",
    "isFormula": false
  },
  "vi_land_req_2050": {
    "excelCell": "P268",
    "excelRow": 268,
    "sheet": "VI",
    "unit": "ha/GW",
    "description": "VI Land required for waste to electricity generation (2050)",
    "isFormula": false
  },
  "vi_land_req_2055": {
    "excelCell": "Q268",
    "excelRow": 268,
    "sheet": "VI",
    "unit": "ha/GW",
    "description": "VI Land required for waste to electricity generation (2055)",
    "isFormula": false
  },
  "vi_land_req_2060": {
    "excelCell": "R268",
    "excelRow": 268,
    "sheet": "VI",
    "unit": "ha/GW",
    "description": "VI Land required for waste to electricity generation (2060)",
    "isFormula": false
  },
  "vi_land_req_2065": {
    "excelCell": "S268",
    "excelRow": 268,
    "sheet": "VI",
    "unit": "ha/GW",
    "description": "VI Land required for waste to electricity generation (2065)",
    "isFormula": false
  },
  "vi_land_req_2070": {
    "excelCell": "T268",
    "excelRow": 268,
    "sheet": "VI",
    "unit": "ha/GW",
    "description": "VI Land required for waste to electricity generation (2070)",
    "isFormula": false
  },
  "vi_tech_ts": {
    "excelCell": "F219",
    "excelRow": 219,
    "sheet": "VI",
    "unit": "fraction",
    "description": "VI Total Solids (TS)",
    "isFormula": false
  },
  "vi_tech_tvs": {
    "excelCell": "F220",
    "excelRow": 220,
    "sheet": "VI",
    "unit": "fraction",
    "description": "VI Total Volatile Solids (% of TS)",
    "isFormula": false
  },
  "vi_tech_digest_eff": {
    "excelCell": "F221",
    "excelRow": 221,
    "sheet": "VI",
    "unit": "fraction",
    "description": "VI Typical digestion efficiency",
    "isFormula": false
  },
  "vi_tech_biogas_yield": {
    "excelCell": "F222",
    "excelRow": 222,
    "sheet": "VI",
    "unit": "m3/kg VS destroyed",
    "description": "VI Typical bio-gas yield",
    "isFormula": false
  },
  "vi_tech_ncv_combust": {
    "excelCell": "E230",
    "excelRow": 230,
    "sheet": "VI",
    "unit": "kCal/kg",
    "description": "VI NCV of segregated combustibles",
    "isFormula": false
  },
  "vi_tech_conv_eff": {
    "excelCell": "F231",
    "excelRow": 231,
    "sheet": "VI",
    "unit": "%",
    "description": "VI Conversion efficiency of 1 GW waste to electricity plant",
    "isFormula": false
  },
  "vi_tech_ncv_mixed": {
    "excelCell": "E233",
    "excelRow": 233,
    "sheet": "VI",
    "unit": "kCal/kg",
    "description": "VI NCV of non-segregated waste",
    "isFormula": false
  },
  "vi_capex_seg_high_2021": {
    "excelCell": "H278",
    "excelRow": 278,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Segregated Waste High (2021)",
    "isFormula": false
  },
  "vi_capex_seg_high_2022": {
    "excelCell": "I278",
    "excelRow": 278,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Segregated Waste High (2022)",
    "isFormula": false
  },
  "vi_capex_seg_high_2023": {
    "excelCell": "J278",
    "excelRow": 278,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Segregated Waste High (2023)",
    "isFormula": false
  },
  "vi_capex_seg_high_2030": {
    "excelCell": "K278",
    "excelRow": 278,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Segregated Waste High (2030)",
    "isFormula": false
  },
  "vi_capex_seg_high_2035": {
    "excelCell": "L278",
    "excelRow": 278,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Segregated Waste High (2035)",
    "isFormula": false
  },
  "vi_capex_seg_high_2040": {
    "excelCell": "M278",
    "excelRow": 278,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Segregated Waste High (2040)",
    "isFormula": false
  },
  "vi_capex_seg_high_2045": {
    "excelCell": "N278",
    "excelRow": 278,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Segregated Waste High (2045)",
    "isFormula": false
  },
  "vi_capex_seg_high_2047": {
    "excelCell": "O278",
    "excelRow": 278,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Segregated Waste High (2047)",
    "isFormula": false
  },
  "vi_capex_seg_high_2050": {
    "excelCell": "P278",
    "excelRow": 278,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Segregated Waste High (2050)",
    "isFormula": false
  },
  "vi_capex_seg_high_2055": {
    "excelCell": "Q278",
    "excelRow": 278,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Segregated Waste High (2055)",
    "isFormula": false
  },
  "vi_capex_seg_high_2060": {
    "excelCell": "R278",
    "excelRow": 278,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Segregated Waste High (2060)",
    "isFormula": false
  },
  "vi_capex_seg_high_2065": {
    "excelCell": "S278",
    "excelRow": 278,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Segregated Waste High (2065)",
    "isFormula": false
  },
  "vi_capex_seg_high_2070": {
    "excelCell": "T278",
    "excelRow": 278,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Segregated Waste High (2070)",
    "isFormula": false
  },
  "vi_capex_seg_point_2021": {
    "excelCell": "H279",
    "excelRow": 279,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Segregated Waste Point (2021)",
    "isFormula": false
  },
  "vi_capex_seg_point_2022": {
    "excelCell": "I279",
    "excelRow": 279,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Segregated Waste Point (2022)",
    "isFormula": false
  },
  "vi_capex_seg_point_2023": {
    "excelCell": "J279",
    "excelRow": 279,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Segregated Waste Point (2023)",
    "isFormula": false
  },
  "vi_capex_seg_point_2030": {
    "excelCell": "K279",
    "excelRow": 279,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Segregated Waste Point (2030)",
    "isFormula": false
  },
  "vi_capex_seg_point_2035": {
    "excelCell": "L279",
    "excelRow": 279,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Segregated Waste Point (2035)",
    "isFormula": false
  },
  "vi_capex_seg_point_2040": {
    "excelCell": "M279",
    "excelRow": 279,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Segregated Waste Point (2040)",
    "isFormula": false
  },
  "vi_capex_seg_point_2045": {
    "excelCell": "N279",
    "excelRow": 279,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Segregated Waste Point (2045)",
    "isFormula": false
  },
  "vi_capex_seg_point_2047": {
    "excelCell": "O279",
    "excelRow": 279,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Segregated Waste Point (2047)",
    "isFormula": false
  },
  "vi_capex_seg_point_2050": {
    "excelCell": "P279",
    "excelRow": 279,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Segregated Waste Point (2050)",
    "isFormula": false
  },
  "vi_capex_seg_point_2055": {
    "excelCell": "Q279",
    "excelRow": 279,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Segregated Waste Point (2055)",
    "isFormula": false
  },
  "vi_capex_seg_point_2060": {
    "excelCell": "R279",
    "excelRow": 279,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Segregated Waste Point (2060)",
    "isFormula": false
  },
  "vi_capex_seg_point_2065": {
    "excelCell": "S279",
    "excelRow": 279,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Segregated Waste Point (2065)",
    "isFormula": false
  },
  "vi_capex_seg_point_2070": {
    "excelCell": "T279",
    "excelRow": 279,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Segregated Waste Point (2070)",
    "isFormula": false
  },
  "vi_capex_seg_low_2021": {
    "excelCell": "H280",
    "excelRow": 280,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Segregated Waste Low (2021)",
    "isFormula": false
  },
  "vi_capex_seg_low_2022": {
    "excelCell": "I280",
    "excelRow": 280,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Segregated Waste Low (2022)",
    "isFormula": false
  },
  "vi_capex_seg_low_2023": {
    "excelCell": "J280",
    "excelRow": 280,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Segregated Waste Low (2023)",
    "isFormula": false
  },
  "vi_capex_seg_low_2030": {
    "excelCell": "K280",
    "excelRow": 280,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Segregated Waste Low (2030)",
    "isFormula": false
  },
  "vi_capex_seg_low_2035": {
    "excelCell": "L280",
    "excelRow": 280,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Segregated Waste Low (2035)",
    "isFormula": false
  },
  "vi_capex_seg_low_2040": {
    "excelCell": "M280",
    "excelRow": 280,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Segregated Waste Low (2040)",
    "isFormula": false
  },
  "vi_capex_seg_low_2045": {
    "excelCell": "N280",
    "excelRow": 280,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Segregated Waste Low (2045)",
    "isFormula": false
  },
  "vi_capex_seg_low_2047": {
    "excelCell": "O280",
    "excelRow": 280,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Segregated Waste Low (2047)",
    "isFormula": false
  },
  "vi_capex_seg_low_2050": {
    "excelCell": "P280",
    "excelRow": 280,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Segregated Waste Low (2050)",
    "isFormula": false
  },
  "vi_capex_seg_low_2055": {
    "excelCell": "Q280",
    "excelRow": 280,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Segregated Waste Low (2055)",
    "isFormula": false
  },
  "vi_capex_seg_low_2060": {
    "excelCell": "R280",
    "excelRow": 280,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Segregated Waste Low (2060)",
    "isFormula": false
  },
  "vi_capex_seg_low_2065": {
    "excelCell": "S280",
    "excelRow": 280,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Segregated Waste Low (2065)",
    "isFormula": false
  },
  "vi_capex_seg_low_2070": {
    "excelCell": "T280",
    "excelRow": 280,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Segregated Waste Low (2070)",
    "isFormula": false
  },
  "vi_opex_seg_high_2021": {
    "excelCell": "H285",
    "excelRow": 285,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Segregated Waste High (2021)",
    "isFormula": false
  },
  "vi_opex_seg_high_2022": {
    "excelCell": "I285",
    "excelRow": 285,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Segregated Waste High (2022)",
    "isFormula": false
  },
  "vi_opex_seg_high_2023": {
    "excelCell": "J285",
    "excelRow": 285,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Segregated Waste High (2023)",
    "isFormula": false
  },
  "vi_opex_seg_high_2030": {
    "excelCell": "K285",
    "excelRow": 285,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Segregated Waste High (2030)",
    "isFormula": false
  },
  "vi_opex_seg_high_2035": {
    "excelCell": "L285",
    "excelRow": 285,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Segregated Waste High (2035)",
    "isFormula": false
  },
  "vi_opex_seg_high_2040": {
    "excelCell": "M285",
    "excelRow": 285,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Segregated Waste High (2040)",
    "isFormula": false
  },
  "vi_opex_seg_high_2045": {
    "excelCell": "N285",
    "excelRow": 285,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Segregated Waste High (2045)",
    "isFormula": false
  },
  "vi_opex_seg_high_2047": {
    "excelCell": "O285",
    "excelRow": 285,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Segregated Waste High (2047)",
    "isFormula": false
  },
  "vi_opex_seg_high_2050": {
    "excelCell": "P285",
    "excelRow": 285,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Segregated Waste High (2050)",
    "isFormula": false
  },
  "vi_opex_seg_high_2055": {
    "excelCell": "Q285",
    "excelRow": 285,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Segregated Waste High (2055)",
    "isFormula": false
  },
  "vi_opex_seg_high_2060": {
    "excelCell": "R285",
    "excelRow": 285,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Segregated Waste High (2060)",
    "isFormula": false
  },
  "vi_opex_seg_high_2065": {
    "excelCell": "S285",
    "excelRow": 285,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Segregated Waste High (2065)",
    "isFormula": false
  },
  "vi_opex_seg_high_2070": {
    "excelCell": "T285",
    "excelRow": 285,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Segregated Waste High (2070)",
    "isFormula": false
  },
  "vi_opex_seg_point_2021": {
    "excelCell": "H286",
    "excelRow": 286,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Segregated Waste Point (2021)",
    "isFormula": false
  },
  "vi_opex_seg_point_2022": {
    "excelCell": "I286",
    "excelRow": 286,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Segregated Waste Point (2022)",
    "isFormula": false
  },
  "vi_opex_seg_point_2023": {
    "excelCell": "J286",
    "excelRow": 286,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Segregated Waste Point (2023)",
    "isFormula": false
  },
  "vi_opex_seg_point_2030": {
    "excelCell": "K286",
    "excelRow": 286,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Segregated Waste Point (2030)",
    "isFormula": false
  },
  "vi_opex_seg_point_2035": {
    "excelCell": "L286",
    "excelRow": 286,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Segregated Waste Point (2035)",
    "isFormula": false
  },
  "vi_opex_seg_point_2040": {
    "excelCell": "M286",
    "excelRow": 286,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Segregated Waste Point (2040)",
    "isFormula": false
  },
  "vi_opex_seg_point_2045": {
    "excelCell": "N286",
    "excelRow": 286,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Segregated Waste Point (2045)",
    "isFormula": false
  },
  "vi_opex_seg_point_2047": {
    "excelCell": "O286",
    "excelRow": 286,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Segregated Waste Point (2047)",
    "isFormula": false
  },
  "vi_opex_seg_point_2050": {
    "excelCell": "P286",
    "excelRow": 286,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Segregated Waste Point (2050)",
    "isFormula": false
  },
  "vi_opex_seg_point_2055": {
    "excelCell": "Q286",
    "excelRow": 286,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Segregated Waste Point (2055)",
    "isFormula": false
  },
  "vi_opex_seg_point_2060": {
    "excelCell": "R286",
    "excelRow": 286,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Segregated Waste Point (2060)",
    "isFormula": false
  },
  "vi_opex_seg_point_2065": {
    "excelCell": "S286",
    "excelRow": 286,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Segregated Waste Point (2065)",
    "isFormula": false
  },
  "vi_opex_seg_point_2070": {
    "excelCell": "T286",
    "excelRow": 286,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Segregated Waste Point (2070)",
    "isFormula": false
  },
  "vi_opex_seg_low_2021": {
    "excelCell": "H287",
    "excelRow": 287,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Segregated Waste Low (2021)",
    "isFormula": false
  },
  "vi_opex_seg_low_2022": {
    "excelCell": "I287",
    "excelRow": 287,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Segregated Waste Low (2022)",
    "isFormula": false
  },
  "vi_opex_seg_low_2023": {
    "excelCell": "J287",
    "excelRow": 287,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Segregated Waste Low (2023)",
    "isFormula": false
  },
  "vi_opex_seg_low_2030": {
    "excelCell": "K287",
    "excelRow": 287,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Segregated Waste Low (2030)",
    "isFormula": false
  },
  "vi_opex_seg_low_2035": {
    "excelCell": "L287",
    "excelRow": 287,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Segregated Waste Low (2035)",
    "isFormula": false
  },
  "vi_opex_seg_low_2040": {
    "excelCell": "M287",
    "excelRow": 287,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Segregated Waste Low (2040)",
    "isFormula": false
  },
  "vi_opex_seg_low_2045": {
    "excelCell": "N287",
    "excelRow": 287,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Segregated Waste Low (2045)",
    "isFormula": false
  },
  "vi_opex_seg_low_2047": {
    "excelCell": "O287",
    "excelRow": 287,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Segregated Waste Low (2047)",
    "isFormula": false
  },
  "vi_opex_seg_low_2050": {
    "excelCell": "P287",
    "excelRow": 287,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Segregated Waste Low (2050)",
    "isFormula": false
  },
  "vi_opex_seg_low_2055": {
    "excelCell": "Q287",
    "excelRow": 287,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Segregated Waste Low (2055)",
    "isFormula": false
  },
  "vi_opex_seg_low_2060": {
    "excelCell": "R287",
    "excelRow": 287,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Segregated Waste Low (2060)",
    "isFormula": false
  },
  "vi_opex_seg_low_2065": {
    "excelCell": "S287",
    "excelRow": 287,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Segregated Waste Low (2065)",
    "isFormula": false
  },
  "vi_opex_seg_low_2070": {
    "excelCell": "T287",
    "excelRow": 287,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Segregated Waste Low (2070)",
    "isFormula": false
  },
  "vi_capex_mix_high_2021": {
    "excelCell": "H292",
    "excelRow": 292,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Mixed Waste High (2021)",
    "isFormula": false
  },
  "vi_capex_mix_high_2022": {
    "excelCell": "I292",
    "excelRow": 292,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Mixed Waste High (2022)",
    "isFormula": false
  },
  "vi_capex_mix_high_2023": {
    "excelCell": "J292",
    "excelRow": 292,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Mixed Waste High (2023)",
    "isFormula": false
  },
  "vi_capex_mix_high_2030": {
    "excelCell": "K292",
    "excelRow": 292,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Mixed Waste High (2030)",
    "isFormula": false
  },
  "vi_capex_mix_high_2035": {
    "excelCell": "L292",
    "excelRow": 292,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Mixed Waste High (2035)",
    "isFormula": false
  },
  "vi_capex_mix_high_2040": {
    "excelCell": "M292",
    "excelRow": 292,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Mixed Waste High (2040)",
    "isFormula": false
  },
  "vi_capex_mix_high_2045": {
    "excelCell": "N292",
    "excelRow": 292,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Mixed Waste High (2045)",
    "isFormula": false
  },
  "vi_capex_mix_high_2047": {
    "excelCell": "O292",
    "excelRow": 292,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Mixed Waste High (2047)",
    "isFormula": false
  },
  "vi_capex_mix_high_2050": {
    "excelCell": "P292",
    "excelRow": 292,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Mixed Waste High (2050)",
    "isFormula": false
  },
  "vi_capex_mix_high_2055": {
    "excelCell": "Q292",
    "excelRow": 292,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Mixed Waste High (2055)",
    "isFormula": false
  },
  "vi_capex_mix_high_2060": {
    "excelCell": "R292",
    "excelRow": 292,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Mixed Waste High (2060)",
    "isFormula": false
  },
  "vi_capex_mix_high_2065": {
    "excelCell": "S292",
    "excelRow": 292,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Mixed Waste High (2065)",
    "isFormula": false
  },
  "vi_capex_mix_high_2070": {
    "excelCell": "T292",
    "excelRow": 292,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Mixed Waste High (2070)",
    "isFormula": false
  },
  "vi_capex_mix_point_2021": {
    "excelCell": "H293",
    "excelRow": 293,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Mixed Waste Point (2021)",
    "isFormula": false
  },
  "vi_capex_mix_point_2022": {
    "excelCell": "I293",
    "excelRow": 293,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Mixed Waste Point (2022)",
    "isFormula": false
  },
  "vi_capex_mix_point_2023": {
    "excelCell": "J293",
    "excelRow": 293,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Mixed Waste Point (2023)",
    "isFormula": false
  },
  "vi_capex_mix_point_2030": {
    "excelCell": "K293",
    "excelRow": 293,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Mixed Waste Point (2030)",
    "isFormula": false
  },
  "vi_capex_mix_point_2035": {
    "excelCell": "L293",
    "excelRow": 293,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Mixed Waste Point (2035)",
    "isFormula": false
  },
  "vi_capex_mix_point_2040": {
    "excelCell": "M293",
    "excelRow": 293,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Mixed Waste Point (2040)",
    "isFormula": false
  },
  "vi_capex_mix_point_2045": {
    "excelCell": "N293",
    "excelRow": 293,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Mixed Waste Point (2045)",
    "isFormula": false
  },
  "vi_capex_mix_point_2047": {
    "excelCell": "O293",
    "excelRow": 293,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Mixed Waste Point (2047)",
    "isFormula": false
  },
  "vi_capex_mix_point_2050": {
    "excelCell": "P293",
    "excelRow": 293,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Mixed Waste Point (2050)",
    "isFormula": false
  },
  "vi_capex_mix_point_2055": {
    "excelCell": "Q293",
    "excelRow": 293,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Mixed Waste Point (2055)",
    "isFormula": false
  },
  "vi_capex_mix_point_2060": {
    "excelCell": "R293",
    "excelRow": 293,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Mixed Waste Point (2060)",
    "isFormula": false
  },
  "vi_capex_mix_point_2065": {
    "excelCell": "S293",
    "excelRow": 293,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Mixed Waste Point (2065)",
    "isFormula": false
  },
  "vi_capex_mix_point_2070": {
    "excelCell": "T293",
    "excelRow": 293,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Mixed Waste Point (2070)",
    "isFormula": false
  },
  "vi_capex_mix_low_2021": {
    "excelCell": "H294",
    "excelRow": 294,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Mixed Waste Low (2021)",
    "isFormula": false
  },
  "vi_capex_mix_low_2022": {
    "excelCell": "I294",
    "excelRow": 294,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Mixed Waste Low (2022)",
    "isFormula": false
  },
  "vi_capex_mix_low_2023": {
    "excelCell": "J294",
    "excelRow": 294,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Mixed Waste Low (2023)",
    "isFormula": false
  },
  "vi_capex_mix_low_2030": {
    "excelCell": "K294",
    "excelRow": 294,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Mixed Waste Low (2030)",
    "isFormula": false
  },
  "vi_capex_mix_low_2035": {
    "excelCell": "L294",
    "excelRow": 294,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Mixed Waste Low (2035)",
    "isFormula": false
  },
  "vi_capex_mix_low_2040": {
    "excelCell": "M294",
    "excelRow": 294,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Mixed Waste Low (2040)",
    "isFormula": false
  },
  "vi_capex_mix_low_2045": {
    "excelCell": "N294",
    "excelRow": 294,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Mixed Waste Low (2045)",
    "isFormula": false
  },
  "vi_capex_mix_low_2047": {
    "excelCell": "O294",
    "excelRow": 294,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Mixed Waste Low (2047)",
    "isFormula": false
  },
  "vi_capex_mix_low_2050": {
    "excelCell": "P294",
    "excelRow": 294,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Mixed Waste Low (2050)",
    "isFormula": false
  },
  "vi_capex_mix_low_2055": {
    "excelCell": "Q294",
    "excelRow": 294,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Mixed Waste Low (2055)",
    "isFormula": false
  },
  "vi_capex_mix_low_2060": {
    "excelCell": "R294",
    "excelRow": 294,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Mixed Waste Low (2060)",
    "isFormula": false
  },
  "vi_capex_mix_low_2065": {
    "excelCell": "S294",
    "excelRow": 294,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Mixed Waste Low (2065)",
    "isFormula": false
  },
  "vi_capex_mix_low_2070": {
    "excelCell": "T294",
    "excelRow": 294,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Capital Cost Mixed Waste Low (2070)",
    "isFormula": false
  },
  "vi_opex_mix_high_2021": {
    "excelCell": "H299",
    "excelRow": 299,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Mixed Waste High (2021)",
    "isFormula": false
  },
  "vi_opex_mix_high_2022": {
    "excelCell": "I299",
    "excelRow": 299,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Mixed Waste High (2022)",
    "isFormula": false
  },
  "vi_opex_mix_high_2023": {
    "excelCell": "J299",
    "excelRow": 299,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Mixed Waste High (2023)",
    "isFormula": false
  },
  "vi_opex_mix_high_2030": {
    "excelCell": "K299",
    "excelRow": 299,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Mixed Waste High (2030)",
    "isFormula": false
  },
  "vi_opex_mix_high_2035": {
    "excelCell": "L299",
    "excelRow": 299,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Mixed Waste High (2035)",
    "isFormula": false
  },
  "vi_opex_mix_high_2040": {
    "excelCell": "M299",
    "excelRow": 299,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Mixed Waste High (2040)",
    "isFormula": false
  },
  "vi_opex_mix_high_2045": {
    "excelCell": "N299",
    "excelRow": 299,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Mixed Waste High (2045)",
    "isFormula": false
  },
  "vi_opex_mix_high_2047": {
    "excelCell": "O299",
    "excelRow": 299,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Mixed Waste High (2047)",
    "isFormula": false
  },
  "vi_opex_mix_high_2050": {
    "excelCell": "P299",
    "excelRow": 299,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Mixed Waste High (2050)",
    "isFormula": false
  },
  "vi_opex_mix_high_2055": {
    "excelCell": "Q299",
    "excelRow": 299,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Mixed Waste High (2055)",
    "isFormula": false
  },
  "vi_opex_mix_high_2060": {
    "excelCell": "R299",
    "excelRow": 299,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Mixed Waste High (2060)",
    "isFormula": false
  },
  "vi_opex_mix_high_2065": {
    "excelCell": "S299",
    "excelRow": 299,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Mixed Waste High (2065)",
    "isFormula": false
  },
  "vi_opex_mix_high_2070": {
    "excelCell": "T299",
    "excelRow": 299,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Mixed Waste High (2070)",
    "isFormula": false
  },
  "vi_opex_mix_point_2021": {
    "excelCell": "H300",
    "excelRow": 300,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Mixed Waste Point (2021)",
    "isFormula": false
  },
  "vi_opex_mix_point_2022": {
    "excelCell": "I300",
    "excelRow": 300,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Mixed Waste Point (2022)",
    "isFormula": false
  },
  "vi_opex_mix_point_2023": {
    "excelCell": "J300",
    "excelRow": 300,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Mixed Waste Point (2023)",
    "isFormula": false
  },
  "vi_opex_mix_point_2030": {
    "excelCell": "K300",
    "excelRow": 300,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Mixed Waste Point (2030)",
    "isFormula": false
  },
  "vi_opex_mix_point_2035": {
    "excelCell": "L300",
    "excelRow": 300,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Mixed Waste Point (2035)",
    "isFormula": false
  },
  "vi_opex_mix_point_2040": {
    "excelCell": "M300",
    "excelRow": 300,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Mixed Waste Point (2040)",
    "isFormula": false
  },
  "vi_opex_mix_point_2045": {
    "excelCell": "N300",
    "excelRow": 300,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Mixed Waste Point (2045)",
    "isFormula": false
  },
  "vi_opex_mix_point_2047": {
    "excelCell": "O300",
    "excelRow": 300,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Mixed Waste Point (2047)",
    "isFormula": false
  },
  "vi_opex_mix_point_2050": {
    "excelCell": "P300",
    "excelRow": 300,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Mixed Waste Point (2050)",
    "isFormula": false
  },
  "vi_opex_mix_point_2055": {
    "excelCell": "Q300",
    "excelRow": 300,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Mixed Waste Point (2055)",
    "isFormula": false
  },
  "vi_opex_mix_point_2060": {
    "excelCell": "R300",
    "excelRow": 300,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Mixed Waste Point (2060)",
    "isFormula": false
  },
  "vi_opex_mix_point_2065": {
    "excelCell": "S300",
    "excelRow": 300,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Mixed Waste Point (2065)",
    "isFormula": false
  },
  "vi_opex_mix_point_2070": {
    "excelCell": "T300",
    "excelRow": 300,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Mixed Waste Point (2070)",
    "isFormula": false
  },
  "vi_opex_mix_low_2021": {
    "excelCell": "H301",
    "excelRow": 301,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Mixed Waste Low (2021)",
    "isFormula": false
  },
  "vi_opex_mix_low_2022": {
    "excelCell": "I301",
    "excelRow": 301,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Mixed Waste Low (2022)",
    "isFormula": false
  },
  "vi_opex_mix_low_2023": {
    "excelCell": "J301",
    "excelRow": 301,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Mixed Waste Low (2023)",
    "isFormula": false
  },
  "vi_opex_mix_low_2030": {
    "excelCell": "K301",
    "excelRow": 301,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Mixed Waste Low (2030)",
    "isFormula": false
  },
  "vi_opex_mix_low_2035": {
    "excelCell": "L301",
    "excelRow": 301,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Mixed Waste Low (2035)",
    "isFormula": false
  },
  "vi_opex_mix_low_2040": {
    "excelCell": "M301",
    "excelRow": 301,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Mixed Waste Low (2040)",
    "isFormula": false
  },
  "vi_opex_mix_low_2045": {
    "excelCell": "N301",
    "excelRow": 301,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Mixed Waste Low (2045)",
    "isFormula": false
  },
  "vi_opex_mix_low_2047": {
    "excelCell": "O301",
    "excelRow": 301,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Mixed Waste Low (2047)",
    "isFormula": false
  },
  "vi_opex_mix_low_2050": {
    "excelCell": "P301",
    "excelRow": 301,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Mixed Waste Low (2050)",
    "isFormula": false
  },
  "vi_opex_mix_low_2055": {
    "excelCell": "Q301",
    "excelRow": 301,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Mixed Waste Low (2055)",
    "isFormula": false
  },
  "vi_opex_mix_low_2060": {
    "excelCell": "R301",
    "excelRow": 301,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Mixed Waste Low (2060)",
    "isFormula": false
  },
  "vi_opex_mix_low_2065": {
    "excelCell": "S301",
    "excelRow": 301,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Mixed Waste Low (2065)",
    "isFormula": false
  },
  "vi_opex_mix_low_2070": {
    "excelCell": "T301",
    "excelRow": 301,
    "sheet": "VI",
    "unit": "INR Cr/GW",
    "description": "VI Operating Cost Mixed Waste Low (2070)",
    "isFormula": false
  },
  "vi_capex_biogas_high_2021": {
    "excelCell": "H307",
    "excelRow": 307,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Capital Cost Waste to Biogas High (2021)",
    "isFormula": false
  },
  "vi_capex_biogas_high_2022": {
    "excelCell": "I307",
    "excelRow": 307,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Capital Cost Waste to Biogas High (2022)",
    "isFormula": false
  },
  "vi_capex_biogas_high_2023": {
    "excelCell": "J307",
    "excelRow": 307,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Capital Cost Waste to Biogas High (2023)",
    "isFormula": false
  },
  "vi_capex_biogas_high_2030": {
    "excelCell": "K307",
    "excelRow": 307,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Capital Cost Waste to Biogas High (2030)",
    "isFormula": false
  },
  "vi_capex_biogas_high_2035": {
    "excelCell": "L307",
    "excelRow": 307,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Capital Cost Waste to Biogas High (2035)",
    "isFormula": false
  },
  "vi_capex_biogas_high_2040": {
    "excelCell": "M307",
    "excelRow": 307,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Capital Cost Waste to Biogas High (2040)",
    "isFormula": false
  },
  "vi_capex_biogas_high_2045": {
    "excelCell": "N307",
    "excelRow": 307,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Capital Cost Waste to Biogas High (2045)",
    "isFormula": false
  },
  "vi_capex_biogas_high_2047": {
    "excelCell": "O307",
    "excelRow": 307,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Capital Cost Waste to Biogas High (2047)",
    "isFormula": false
  },
  "vi_capex_biogas_high_2050": {
    "excelCell": "P307",
    "excelRow": 307,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Capital Cost Waste to Biogas High (2050)",
    "isFormula": false
  },
  "vi_capex_biogas_high_2055": {
    "excelCell": "Q307",
    "excelRow": 307,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Capital Cost Waste to Biogas High (2055)",
    "isFormula": false
  },
  "vi_capex_biogas_high_2060": {
    "excelCell": "R307",
    "excelRow": 307,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Capital Cost Waste to Biogas High (2060)",
    "isFormula": false
  },
  "vi_capex_biogas_high_2065": {
    "excelCell": "S307",
    "excelRow": 307,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Capital Cost Waste to Biogas High (2065)",
    "isFormula": false
  },
  "vi_capex_biogas_high_2070": {
    "excelCell": "T307",
    "excelRow": 307,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Capital Cost Waste to Biogas High (2070)",
    "isFormula": false
  },
  "vi_capex_biogas_point_2021": {
    "excelCell": "H308",
    "excelRow": 308,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Capital Cost Waste to Biogas Point (2021)",
    "isFormula": false
  },
  "vi_capex_biogas_point_2022": {
    "excelCell": "I308",
    "excelRow": 308,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Capital Cost Waste to Biogas Point (2022)",
    "isFormula": false
  },
  "vi_capex_biogas_point_2023": {
    "excelCell": "J308",
    "excelRow": 308,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Capital Cost Waste to Biogas Point (2023)",
    "isFormula": false
  },
  "vi_capex_biogas_point_2030": {
    "excelCell": "K308",
    "excelRow": 308,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Capital Cost Waste to Biogas Point (2030)",
    "isFormula": false
  },
  "vi_capex_biogas_point_2035": {
    "excelCell": "L308",
    "excelRow": 308,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Capital Cost Waste to Biogas Point (2035)",
    "isFormula": false
  },
  "vi_capex_biogas_point_2040": {
    "excelCell": "M308",
    "excelRow": 308,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Capital Cost Waste to Biogas Point (2040)",
    "isFormula": false
  },
  "vi_capex_biogas_point_2045": {
    "excelCell": "N308",
    "excelRow": 308,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Capital Cost Waste to Biogas Point (2045)",
    "isFormula": false
  },
  "vi_capex_biogas_point_2047": {
    "excelCell": "O308",
    "excelRow": 308,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Capital Cost Waste to Biogas Point (2047)",
    "isFormula": false
  },
  "vi_capex_biogas_point_2050": {
    "excelCell": "P308",
    "excelRow": 308,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Capital Cost Waste to Biogas Point (2050)",
    "isFormula": false
  },
  "vi_capex_biogas_point_2055": {
    "excelCell": "Q308",
    "excelRow": 308,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Capital Cost Waste to Biogas Point (2055)",
    "isFormula": false
  },
  "vi_capex_biogas_point_2060": {
    "excelCell": "R308",
    "excelRow": 308,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Capital Cost Waste to Biogas Point (2060)",
    "isFormula": false
  },
  "vi_capex_biogas_point_2065": {
    "excelCell": "S308",
    "excelRow": 308,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Capital Cost Waste to Biogas Point (2065)",
    "isFormula": false
  },
  "vi_capex_biogas_point_2070": {
    "excelCell": "T308",
    "excelRow": 308,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Capital Cost Waste to Biogas Point (2070)",
    "isFormula": false
  },
  "vi_capex_biogas_low_2021": {
    "excelCell": "H309",
    "excelRow": 309,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Capital Cost Waste to Biogas Low (2021)",
    "isFormula": false
  },
  "vi_capex_biogas_low_2022": {
    "excelCell": "I309",
    "excelRow": 309,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Capital Cost Waste to Biogas Low (2022)",
    "isFormula": false
  },
  "vi_capex_biogas_low_2023": {
    "excelCell": "J309",
    "excelRow": 309,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Capital Cost Waste to Biogas Low (2023)",
    "isFormula": false
  },
  "vi_capex_biogas_low_2030": {
    "excelCell": "K309",
    "excelRow": 309,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Capital Cost Waste to Biogas Low (2030)",
    "isFormula": false
  },
  "vi_capex_biogas_low_2035": {
    "excelCell": "L309",
    "excelRow": 309,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Capital Cost Waste to Biogas Low (2035)",
    "isFormula": false
  },
  "vi_capex_biogas_low_2040": {
    "excelCell": "M309",
    "excelRow": 309,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Capital Cost Waste to Biogas Low (2040)",
    "isFormula": false
  },
  "vi_capex_biogas_low_2045": {
    "excelCell": "N309",
    "excelRow": 309,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Capital Cost Waste to Biogas Low (2045)",
    "isFormula": false
  },
  "vi_capex_biogas_low_2047": {
    "excelCell": "O309",
    "excelRow": 309,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Capital Cost Waste to Biogas Low (2047)",
    "isFormula": false
  },
  "vi_capex_biogas_low_2050": {
    "excelCell": "P309",
    "excelRow": 309,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Capital Cost Waste to Biogas Low (2050)",
    "isFormula": false
  },
  "vi_capex_biogas_low_2055": {
    "excelCell": "Q309",
    "excelRow": 309,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Capital Cost Waste to Biogas Low (2055)",
    "isFormula": false
  },
  "vi_capex_biogas_low_2060": {
    "excelCell": "R309",
    "excelRow": 309,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Capital Cost Waste to Biogas Low (2060)",
    "isFormula": false
  },
  "vi_capex_biogas_low_2065": {
    "excelCell": "S309",
    "excelRow": 309,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Capital Cost Waste to Biogas Low (2065)",
    "isFormula": false
  },
  "vi_capex_biogas_low_2070": {
    "excelCell": "T309",
    "excelRow": 309,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Capital Cost Waste to Biogas Low (2070)",
    "isFormula": false
  },
  "vi_opex_biogas_high_2021": {
    "excelCell": "H314",
    "excelRow": 314,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Operating Cost Waste to Biogas High (2021)",
    "isFormula": false
  },
  "vi_opex_biogas_high_2022": {
    "excelCell": "I314",
    "excelRow": 314,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Operating Cost Waste to Biogas High (2022)",
    "isFormula": false
  },
  "vi_opex_biogas_high_2023": {
    "excelCell": "J314",
    "excelRow": 314,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Operating Cost Waste to Biogas High (2023)",
    "isFormula": false
  },
  "vi_opex_biogas_high_2030": {
    "excelCell": "K314",
    "excelRow": 314,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Operating Cost Waste to Biogas High (2030)",
    "isFormula": false
  },
  "vi_opex_biogas_high_2035": {
    "excelCell": "L314",
    "excelRow": 314,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Operating Cost Waste to Biogas High (2035)",
    "isFormula": false
  },
  "vi_opex_biogas_high_2040": {
    "excelCell": "M314",
    "excelRow": 314,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Operating Cost Waste to Biogas High (2040)",
    "isFormula": false
  },
  "vi_opex_biogas_high_2045": {
    "excelCell": "N314",
    "excelRow": 314,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Operating Cost Waste to Biogas High (2045)",
    "isFormula": false
  },
  "vi_opex_biogas_high_2047": {
    "excelCell": "O314",
    "excelRow": 314,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Operating Cost Waste to Biogas High (2047)",
    "isFormula": false
  },
  "vi_opex_biogas_high_2050": {
    "excelCell": "P314",
    "excelRow": 314,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Operating Cost Waste to Biogas High (2050)",
    "isFormula": false
  },
  "vi_opex_biogas_high_2055": {
    "excelCell": "Q314",
    "excelRow": 314,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Operating Cost Waste to Biogas High (2055)",
    "isFormula": false
  },
  "vi_opex_biogas_high_2060": {
    "excelCell": "R314",
    "excelRow": 314,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Operating Cost Waste to Biogas High (2060)",
    "isFormula": false
  },
  "vi_opex_biogas_high_2065": {
    "excelCell": "S314",
    "excelRow": 314,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Operating Cost Waste to Biogas High (2065)",
    "isFormula": false
  },
  "vi_opex_biogas_high_2070": {
    "excelCell": "T314",
    "excelRow": 314,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Operating Cost Waste to Biogas High (2070)",
    "isFormula": false
  },
  "vi_opex_biogas_point_2021": {
    "excelCell": "H315",
    "excelRow": 315,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Operating Cost Waste to Biogas Point (2021)",
    "isFormula": false
  },
  "vi_opex_biogas_point_2022": {
    "excelCell": "I315",
    "excelRow": 315,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Operating Cost Waste to Biogas Point (2022)",
    "isFormula": false
  },
  "vi_opex_biogas_point_2023": {
    "excelCell": "J315",
    "excelRow": 315,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Operating Cost Waste to Biogas Point (2023)",
    "isFormula": false
  },
  "vi_opex_biogas_point_2030": {
    "excelCell": "K315",
    "excelRow": 315,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Operating Cost Waste to Biogas Point (2030)",
    "isFormula": false
  },
  "vi_opex_biogas_point_2035": {
    "excelCell": "L315",
    "excelRow": 315,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Operating Cost Waste to Biogas Point (2035)",
    "isFormula": false
  },
  "vi_opex_biogas_point_2040": {
    "excelCell": "M315",
    "excelRow": 315,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Operating Cost Waste to Biogas Point (2040)",
    "isFormula": false
  },
  "vi_opex_biogas_point_2045": {
    "excelCell": "N315",
    "excelRow": 315,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Operating Cost Waste to Biogas Point (2045)",
    "isFormula": false
  },
  "vi_opex_biogas_point_2047": {
    "excelCell": "O315",
    "excelRow": 315,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Operating Cost Waste to Biogas Point (2047)",
    "isFormula": false
  },
  "vi_opex_biogas_point_2050": {
    "excelCell": "P315",
    "excelRow": 315,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Operating Cost Waste to Biogas Point (2050)",
    "isFormula": false
  },
  "vi_opex_biogas_point_2055": {
    "excelCell": "Q315",
    "excelRow": 315,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Operating Cost Waste to Biogas Point (2055)",
    "isFormula": false
  },
  "vi_opex_biogas_point_2060": {
    "excelCell": "R315",
    "excelRow": 315,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Operating Cost Waste to Biogas Point (2060)",
    "isFormula": false
  },
  "vi_opex_biogas_point_2065": {
    "excelCell": "S315",
    "excelRow": 315,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Operating Cost Waste to Biogas Point (2065)",
    "isFormula": false
  },
  "vi_opex_biogas_point_2070": {
    "excelCell": "T315",
    "excelRow": 315,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Operating Cost Waste to Biogas Point (2070)",
    "isFormula": false
  },
  "vi_opex_biogas_low_2021": {
    "excelCell": "H316",
    "excelRow": 316,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Operating Cost Waste to Biogas Low (2021)",
    "isFormula": false
  },
  "vi_opex_biogas_low_2022": {
    "excelCell": "I316",
    "excelRow": 316,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Operating Cost Waste to Biogas Low (2022)",
    "isFormula": false
  },
  "vi_opex_biogas_low_2023": {
    "excelCell": "J316",
    "excelRow": 316,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Operating Cost Waste to Biogas Low (2023)",
    "isFormula": false
  },
  "vi_opex_biogas_low_2030": {
    "excelCell": "K316",
    "excelRow": 316,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Operating Cost Waste to Biogas Low (2030)",
    "isFormula": false
  },
  "vi_opex_biogas_low_2035": {
    "excelCell": "L316",
    "excelRow": 316,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Operating Cost Waste to Biogas Low (2035)",
    "isFormula": false
  },
  "vi_opex_biogas_low_2040": {
    "excelCell": "M316",
    "excelRow": 316,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Operating Cost Waste to Biogas Low (2040)",
    "isFormula": false
  },
  "vi_opex_biogas_low_2045": {
    "excelCell": "N316",
    "excelRow": 316,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Operating Cost Waste to Biogas Low (2045)",
    "isFormula": false
  },
  "vi_opex_biogas_low_2047": {
    "excelCell": "O316",
    "excelRow": 316,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Operating Cost Waste to Biogas Low (2047)",
    "isFormula": false
  },
  "vi_opex_biogas_low_2050": {
    "excelCell": "P316",
    "excelRow": 316,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Operating Cost Waste to Biogas Low (2050)",
    "isFormula": false
  },
  "vi_opex_biogas_low_2055": {
    "excelCell": "Q316",
    "excelRow": 316,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Operating Cost Waste to Biogas Low (2055)",
    "isFormula": false
  },
  "vi_opex_biogas_low_2060": {
    "excelCell": "R316",
    "excelRow": 316,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Operating Cost Waste to Biogas Low (2060)",
    "isFormula": false
  },
  "vi_opex_biogas_low_2065": {
    "excelCell": "S316",
    "excelRow": 316,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Operating Cost Waste to Biogas Low (2065)",
    "isFormula": false
  },
  "vi_opex_biogas_low_2070": {
    "excelCell": "T316",
    "excelRow": 316,
    "sheet": "VI",
    "unit": "INR Cr/TPD",
    "description": "VI Operating Cost Waste to Biogas Low (2070)",
    "isFormula": false
  }
};
