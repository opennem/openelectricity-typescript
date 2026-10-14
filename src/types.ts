/**
 * Type definitions for OpenElectricity API
 */

import type { IFacilityRecord } from "./client"
import type { DataTable } from "./datatable"
import type { RecordTable } from "./recordtable"

// Network and Data Types
export type NetworkCode = "NEM" | "WEM" | "AU"
export type DataInterval =
  | "5m"
  | "30m"
  | "1h"
  | "1d"
  | "7d"
  | "1M"
  | "3M"
  | "season"
  | "1y"
  | "fy"
export type DataPrimaryGrouping = "network" | "network_region"
export type DataSecondaryGrouping =
  | "fueltech"
  | "fueltech_group"
  | "status"
  | "renewable"

// Metric Types
export type DataMetric =
  | "power"
  | "energy"
  | "emissions"
  | "market_value"
  | "pollution"
  | "renewable_proportion"
  | "storage_battery"
export type MarketMetric =
  | "price"
  | "demand"
  | "demand_energy"
  | "demand_gross"
  | "demand_gross_energy"
  | "generation_renewable"
  | "generation_renewable_energy"
  | "generation_renewable_with_storage"
  | "generation_renewable_with_storage_energy"
  | "renewable_proportion"
  | "renewable_with_storage_proportion"
  | "curtailment"
  | "curtailment_energy"
  | "curtailment_solar_utility"
  | "curtailment_solar_utility_energy"
  | "curtailment_wind"
  | "curtailment_wind_energy"
  | "flow_imports"
  | "flow_exports"
  | "flow_imports_energy"
  | "flow_exports_energy"
  | "solar_rooftop_forecast"
export type Metric = DataMetric | MarketMetric

// Facility Types
// commissioning is derived by the API: an operating unit whose max observed
// generation is <=90% of capacity. Not a stored status.
export type UnitStatusType = "committed" | "operating" | "commissioning" | "retired"

// Enum objects for easier usage with autocomplete
export const UnitStatus = {
  COMMITTED: "committed" as UnitStatusType,
  OPERATING: "operating" as UnitStatusType,
  COMMISSIONING: "commissioning" as UnitStatusType,
  RETIRED: "retired" as UnitStatusType,
} as const

export type UnitFueltechType =
  | "battery"
  | "battery_charging"
  | "battery_discharging"
  | "bioenergy_biogas"
  | "bioenergy_biomass"
  | "coal_black"
  | "coal_brown"
  | "distillate"
  | "gas_ccgt"
  | "gas_ocgt"
  | "gas_recip"
  | "gas_steam"
  | "gas_wcmg"
  | "hydro"
  | "hydro_and_storage"
  | "pumps"
  | "solar_rooftop"
  | "solar_thermal"
  | "solar_utility"
  | "nuclear"
  | "other"
  | "solar"
  | "wind"
  | "wind_offshore"
  | "imports"
  | "exports"
  | "interconnector"
  | "aggregator_vpp"
  | "aggregator_dr"

// Enum object for fuel technologies
export const FuelTech = {
  BATTERY: "battery" as UnitFueltechType,
  BATTERY_CHARGING: "battery_charging" as UnitFueltechType,
  BATTERY_DISCHARGING: "battery_discharging" as UnitFueltechType,
  BIOENERGY_BIOGAS: "bioenergy_biogas" as UnitFueltechType,
  BIOENERGY_BIOMASS: "bioenergy_biomass" as UnitFueltechType,
  COAL_BLACK: "coal_black" as UnitFueltechType,
  COAL_BROWN: "coal_brown" as UnitFueltechType,
  DISTILLATE: "distillate" as UnitFueltechType,
  GAS_CCGT: "gas_ccgt" as UnitFueltechType,
  GAS_OCGT: "gas_ocgt" as UnitFueltechType,
  GAS_RECIP: "gas_recip" as UnitFueltechType,
  GAS_STEAM: "gas_steam" as UnitFueltechType,
  GAS_WCMG: "gas_wcmg" as UnitFueltechType,
  HYDRO: "hydro" as UnitFueltechType,
  HYDRO_AND_STORAGE: "hydro_and_storage" as UnitFueltechType,
  PUMPS: "pumps" as UnitFueltechType,
  SOLAR_ROOFTOP: "solar_rooftop" as UnitFueltechType,
  SOLAR_THERMAL: "solar_thermal" as UnitFueltechType,
  SOLAR_UTILITY: "solar_utility" as UnitFueltechType,
  NUCLEAR: "nuclear" as UnitFueltechType,
  OTHER: "other" as UnitFueltechType,
  SOLAR: "solar" as UnitFueltechType,
  WIND: "wind" as UnitFueltechType,
  WIND_OFFSHORE: "wind_offshore" as UnitFueltechType,
  IMPORTS: "imports" as UnitFueltechType,
  EXPORTS: "exports" as UnitFueltechType,
  INTERCONNECTOR: "interconnector" as UnitFueltechType,
  AGGREGATOR_VPP: "aggregator_vpp" as UnitFueltechType,
  AGGREGATOR_DR: "aggregator_dr" as UnitFueltechType,
} as const

export type UnitFueltechGroupType =
  | "coal"
  | "gas"
  | "wind"
  | "solar"
  | "battery"
  | "battery_charging"
  | "battery_discharging"
  | "hydro"
  | "distillate"
  | "bioenergy"
  | "pumps"
  | "renewable"
  | "fossil"
  | "other"

export const FuelTechGroup = {
  COAL: "coal" as UnitFueltechGroupType,
  GAS: "gas" as UnitFueltechGroupType,
  WIND: "wind" as UnitFueltechGroupType,
  SOLAR: "solar" as UnitFueltechGroupType,
  BATTERY: "battery" as UnitFueltechGroupType,
  BATTERY_CHARGING: "battery_charging" as UnitFueltechGroupType,
  BATTERY_DISCHARGING: "battery_discharging" as UnitFueltechGroupType,
  HYDRO: "hydro" as UnitFueltechGroupType,
  DISTILLATE: "distillate" as UnitFueltechGroupType,
  BIOENERGY: "bioenergy" as UnitFueltechGroupType,
  PUMPS: "pumps" as UnitFueltechGroupType,
  RENEWABLE: "renewable" as UnitFueltechGroupType,
  FOSSIL: "fossil" as UnitFueltechGroupType,
  OTHER: "other" as UnitFueltechGroupType,
} as const

export type UnitDispatchType =
  | "GENERATOR"
  | "LOAD"
  | "BIDIRECTIONAL"
  | "INTERCONNECTOR"

export type UnitDateSpecificity = "year" | "month" | "quarter" | "day"

export interface IUnit {
  code: string
  fueltech_id: UnitFueltechType | null
  status_id: UnitStatusType | null
  capacity_registered: number | null
  capacity_maximum: number | null
  capacity_storage: number | null
  max_generation: number | null
  max_generation_interval: string | null
  emissions_factor_co2: number | null
  data_first_seen: string | null
  data_last_seen: string | null
  dispatch_type: UnitDispatchType
  commencement_date?: string | null
  commencement_date_specificity?: UnitDateSpecificity | null
  commencement_date_display?: string | null
  closure_date?: string | null
  closure_date_specificity?: UnitDateSpecificity | null
  closure_date_display?: string | null
  expected_operation_date?: string | null
  expected_operation_date_specificity?: UnitDateSpecificity | null
  expected_operation_date_display?: string | null
  expected_closure_date?: string | null
  expected_closure_date_specificity?: UnitDateSpecificity | null
  expected_closure_date_display?: string | null
  construction_start_date?: string | null
  construction_start_date_specificity?: UnitDateSpecificity | null
  construction_start_date_display?: string | null
  project_approval_date?: string | null
  project_approval_date_specificity?: UnitDateSpecificity | null
  project_approval_date_display?: string | null
  project_lodgement_date?: string | null
  created_at?: string | null
  updated_at?: string | null
}

export interface ILocation {
  lat: number
  lng: number
}

export interface IFacility {
  code: string
  name: string
  network_id: string
  network_region: string
  description: string | null
  npi_id: string | null
  location: ILocation | null
  units: IUnit[]
  created_at?: string | null
  updated_at?: string | null
}

// Base API Response
export interface IAPIErrorResponse {
  version: string
  response_status: "ERROR"
  error: string
  success: false
}

export interface IValidationErrorDetail {
  error?: string
  supported_metrics?: string[]
  requested_metrics?: string[]
  invalid_metrics?: string[]
  hint?: string
  [key: string]: unknown
}

export interface IMetricMetadata {
  name: string
  unit: string
  description: string
  default_aggregation: string
  precision: number
}

export interface IMetricsResponse {
  metrics: Record<string, IMetricMetadata>
  total: number
  endpoints: {
    market: string[]
    data: string[]
  }
}

export interface IAPIResponse<T> {
  version?: string
  created_at?: string
  success: boolean
  error: string | null
  data: T
  total_records?: number
}

// Time Series Types
export interface ITimeSeriesResult {
  name: string
  date_start: string
  date_end: string
  columns: Record<string, string | boolean>
  data: [string, number | null][]
}

export interface INetworkTimeSeries {
  network_code: string
  metric: Metric
  unit: string
  interval: DataInterval
  /** Start of the data range. The client sets it on every series it returns */
  date_start?: string
  /** End of the data range. The client sets it on every series it returns */
  date_end?: string
  /** @deprecated Use `date_start`, the key the API returns. The client fills this from it */
  start: string
  /** @deprecated Use `date_end`, the key the API returns. The client fills this from it */
  end: string
  groupings: DataPrimaryGrouping[] | DataSecondaryGrouping[]
  results: ITimeSeriesResult[]
  network_timezone_offset: string
  /** Issue time of the newest forecast run used (forecast metrics only), null when unknown */
  forecast_run_time?: string | null
}

// Facility Data Types
export interface IFacilityDataRow {
  time: string
  value: number
  facility_code: string
  facility_name: string
  facility_network: string
  facility_region: string
  unit_code: string
  unit_fueltech: UnitFueltechType | null
  unit_status: UnitStatusType | null
  unit_capacity: number | null
  unit_emissions_factor: number | null
  unit_first_seen: string | null
  unit_last_seen: string | null
  unit_dispatch_type: UnitDispatchType
}

export interface IFacilityDataSeries {
  name: string
  date_start: string
  date_end: string
  columns: Record<string, string>
  data: [string, number][]
}

// Request Parameters
export interface IFacilityTimeSeriesParams {
  interval?: DataInterval
  dateStart?: string
  dateEnd?: string
  unitCodes?: string | string[]
}

export interface IMarketTimeSeriesParams extends IFacilityTimeSeriesParams {
  primaryGrouping?: DataPrimaryGrouping
  network_region?: string
}

export interface INetworkTimeSeriesParams extends IMarketTimeSeriesParams {
  secondaryGrouping?: DataSecondaryGrouping[]
  fueltech?: UnitFueltechType[]
  fueltech_group?: UnitFueltechGroupType[]
}

export interface IFacilityParams {
  status_id?: (UnitStatusType | string)[]
  fueltech_id?: (UnitFueltechType | string)[]
  network_id?: NetworkCode | NetworkCode[]
  network_region?: string
}

export type PollutantCategory =
  | "air_pollutant"
  | "water_pollutant"
  | "heavy_metal"
  | "organic"

export type PollutantCode =
  // Air pollutants
  | "nox"
  | "so2"
  | "co"
  | "pm10"
  | "pm2_5"
  | "voc"
  | "ammonia"
  | "hcl"
  // Heavy metals
  | "as"
  | "cd"
  | "cr3"
  | "cr6"
  | "cu"
  | "hg"
  | "ni"
  | "pb"
  | "zn"
  // Organic compounds
  | "benzene"
  | "formaldehyde"
  | "pah"
  | "dioxins"
  // Other
  | "fluoride"

export interface IFacilityPollutionParams {
  facility_code?: string[]
  pollutant_code?: PollutantCode[]
  pollutant_category?: PollutantCategory[]
  dateStart?: string
  dateEnd?: string
}

// Response Types
export interface ITimeSeriesResponse {
  response: IAPIResponse<INetworkTimeSeries[]>
  datatable?: DataTable
}

export interface IEmptyFacilityResponse {
  response: {
    version: string
    created_at: string
    success: true
    error: null
    data: []
  }
  table: RecordTable<IFacilityRecord>
}

export interface IFacilityResponse {
  response: IAPIResponse<IFacility[]>
  table: RecordTable<IFacilityRecord>
}

export type FacilityResponse = IFacilityResponse | IEmptyFacilityResponse

// User Types
export type UserPlan = "COMMUNITY" | "BASIC" | "PRO" | "ENTERPRISE"

export type OpenNEMRolesType =
  | "admin"
  | "pro"
  | "academic"
  | "user"
  | "anonymous"

export const OpenNEMRoles = {
  ADMIN: "admin" as OpenNEMRolesType,
  PRO: "pro" as OpenNEMRolesType,
  ACADEMIC: "academic" as OpenNEMRolesType,
  USER: "user" as OpenNEMRolesType,
  ANONYMOUS: "anonymous" as OpenNEMRolesType,
} as const

export interface IUserMeta {
  remaining: number
}

export interface IUser {
  id: string
  full_name: string
  email: string
  owner_id: string
  plan: UserPlan
  meta: IUserMeta
  rate_limit?: number
  unkey_meta?: Record<string, unknown>
  roles?: OpenNEMRolesType[]
}
