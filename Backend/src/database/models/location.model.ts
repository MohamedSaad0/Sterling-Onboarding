import { Model, DataTypes, Optional, Sequelize } from "sequelize";

export interface LocationAttributes {
  id: number;
  externalLocationId: number;
  friendlyName: string;
  city: string;
  state: string;
  email: string;
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

// Optional attributes when creating a record
export interface LocationCreationAttributes
  extends Optional<LocationAttributes, "id" | "createdAt" | "updatedAt"> {}

export class Location
  extends Model<LocationAttributes, LocationCreationAttributes>
  implements LocationAttributes
{
  public id!: number;
  public externalLocationId!: number;
  public friendlyName!: string;
  public city!: string;
  public state!: string;
  public email!: string;
  public isActive!: boolean;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;

  static initModel(sequelize: Sequelize): typeof Location {
    Location.init(
      {
        id: {
          type: DataTypes.INTEGER,
          autoIncrement: true,
          primaryKey: true,
        },
        externalLocationId: {
          type: DataTypes.INTEGER,
          allowNull: false,
        },
        friendlyName: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        city: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        state: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        email: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        isActive: {
          type: DataTypes.BOOLEAN,
          allowNull: false,
          defaultValue: true,
        },
      },
      {
        sequelize,
        tableName: "Locations",
        modelName: "Location",
      }
    );

    return Location;
  }
}
