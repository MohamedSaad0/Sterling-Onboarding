import type { Request, Response } from "express";
import type { Location } from "../types/location.types";

const locations: Location[] = [
  {
    id: 1,
    externalLocationId: 101,
    friendlyName: "Downtown Hub",
    city: "New York",
    state: "NY",
    email: "downtown@example.com",
    isActive: true,
  },
  {
    id: 2,
    externalLocationId: 102,
    friendlyName: "West Coast Branch",
    city: "Los Angeles",
    state: "CA",
    email: "westcoast@example.com",
    isActive: true,
  },
  {
    id: 3,
    externalLocationId: 105,
    friendlyName: "Midwest Logistics",
    city: "Chicago",
    state: "IL",
    email: "midwest@example.com",
    isActive: false,
  },
  {
    id: 4,
    externalLocationId: 108,
    friendlyName: "Southern Star Office",
    city: "Austin",
    state: "TX",
    email: "austin@example.com",
    isActive: true,
  },
  {
    id: 5,
    externalLocationId: 110,
    friendlyName: "Pacific Northwest Center",
    city: "Seattle",
    state: "WA",
    email: "pnw@example.com",
    isActive: true,
  },
];

export function getLocations(req: Request, res: Response): void {
  throw new Error("Test error");
  res.status(200).json(locations);
}
