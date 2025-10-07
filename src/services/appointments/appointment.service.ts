import api from '../../api/axios';
import { IAppointment } from '../../interfaces/IAppointment';

export class AppointmentService {
  static async createAppointment(appointmentData: Partial<IAppointment>): Promise<IAppointment> {
    const response = await api.post('/appointments', appointmentData);
    return response.data;
  }

  static async getAppointments(): Promise<IAppointment[]> {
    const response = await api.get('/appointments');
    return response.data;
  }

  static async getAppointmentById(id: string): Promise<IAppointment> {
    const response = await api.get(`/appointments/${id}`);
    return response.data;
  }

  static async updateAppointment(id: string, appointmentData: Partial<IAppointment>): Promise<IAppointment> {
    const response = await api.patch(`/appointments/${id}`, appointmentData);
    return response.data;
  }

  static async deleteAppointment(id: string): Promise<void> {
    await api.delete(`/appointments/${id}`);
  }
}
