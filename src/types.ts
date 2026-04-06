export interface VehicleInfo {
  id: number;
  name: string;
  brand: string;
  model: string;
  engine: string;
  fuel_type: string;
  odometer: number;
}

export interface FuelLog {
  id: number;
  date: string;
  fuel_type: string;
  liters: number;
  price_per_liter: number;
  total_amount: number;
  odometer: number;
}

export interface Expense {
  id: number;
  date: string;
  category: string;
  description: string;
  amount: number;
  due_date: string;
  status: string;
}

export interface Maintenance {
  id: number;
  date: string;
  service_type: string;
  mileage: number;
  cost: number;
  next_service_mileage: number;
}
