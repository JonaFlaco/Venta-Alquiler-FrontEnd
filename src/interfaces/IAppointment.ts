export interface IAppointment {
  id: string;
  appointment_date: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  notes?: string;
  client_name: string;
  client_email: string;
  client_phone: string;
  service: IService;
  user: IUser;
  created_at: string;
  updated_at: string;
}

export interface IService {
  id: string;
  name: string;
  description: string;
  price: number;
  duration_minutes: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface IUser {
  id: string;
  names: string;
  last_names: string;
  identification: string;
  email: string;
  role: any;
  status: any;
}
