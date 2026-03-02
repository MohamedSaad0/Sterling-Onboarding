import type { Request, Response } from "express";
import type { Location } from "../types/location.types";
import { LocationRepository } from "../repositories/location.repository.js";

const locationRepository = new LocationRepository();

export async function getLocations(req: Request, res: Response): Promise<void> {
    const locations = await locationRepository.findAll();

    res.status(200).json({
        success: true,
        data: locations,
    })
}
