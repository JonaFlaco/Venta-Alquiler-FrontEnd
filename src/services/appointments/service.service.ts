import api from '../../api/axios';
import { IService } from '../../interfaces/IAppointment';

export class ServiceService {
  static async createService(serviceData: Partial<IService>): Promise<IService> {
    const response = await api.post('/services', serviceData);
    return response.data;
  }

  static async getServices(): Promise<IService[]> {
    const response = await api.get('/services');
    return response.data;
  }

  static async getServiceById(id: string): Promise<IService> {
    const response = await api.get(`/services/${id}`);
    return response.data;
  }

  static async updateService(id: string, serviceData: Partial<IService>): Promise<IService> {
    const response = await api.patch(`/services/${id}`, serviceData);
    return response.data;
  }

  static async deleteService(id: string): Promise<void> {
    await api.delete(`/services/${id}`);
  }
}
