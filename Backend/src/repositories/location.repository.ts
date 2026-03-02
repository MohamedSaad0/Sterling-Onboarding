import { Location } from "../database/models/location.model.js";

export class LocationRepository {
  async findAll(): Promise<Location[]> {
    return await Location.findAll();
  }

  async findById(id: number): Promise<Location | null> {
    return await Location.findByPk(id);
  }

  async create(data: {
    externalLocationId: number;
    friendlyName: string;
    city: string;
    state: string;
    email: string;
    isActive: boolean;
  }): Promise<Location> {
    return await Location.create(data);
  }

  async update(
    id: number,
    data: Partial<{
      externalLocationId: number;
      friendlyName: string;
      city: string;
      state: string;
      email: string;
      isActive: boolean;
    }>
  ): Promise<[number]> {
    return await Location.update(data, { where: { id } });
  }

  async delete(id: number): Promise<number> {
    return await Location.destroy({ where: { id } });
  }
}
