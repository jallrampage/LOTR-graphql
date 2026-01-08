import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { Character, CharacterId } from './character';

export interface SpeciesAttributes {
  id: number;
  name: string;
  description?: string;
}

export type SpeciesPk = "id";
export type SpeciesId = Species[SpeciesPk];
export type SpeciesOptionalAttributes = "description";
export type SpeciesCreationAttributes = Optional<SpeciesAttributes, SpeciesOptionalAttributes>;

export class Species extends Model<SpeciesAttributes, SpeciesCreationAttributes> implements SpeciesAttributes {
  id!: number;
  name!: string;
  description?: string;

  // Species hasMany Character via species_id
  characters!: Character[];
  getCharacters!: Sequelize.HasManyGetAssociationsMixin<Character>;
  setCharacters!: Sequelize.HasManySetAssociationsMixin<Character, CharacterId>;
  addCharacter!: Sequelize.HasManyAddAssociationMixin<Character, CharacterId>;
  addCharacters!: Sequelize.HasManyAddAssociationsMixin<Character, CharacterId>;
  createCharacter!: Sequelize.HasManyCreateAssociationMixin<Character>;
  removeCharacter!: Sequelize.HasManyRemoveAssociationMixin<Character, CharacterId>;
  removeCharacters!: Sequelize.HasManyRemoveAssociationsMixin<Character, CharacterId>;
  hasCharacter!: Sequelize.HasManyHasAssociationMixin<Character, CharacterId>;
  hasCharacters!: Sequelize.HasManyHasAssociationsMixin<Character, CharacterId>;
  countCharacters!: Sequelize.HasManyCountAssociationsMixin;

  static initModel(sequelize: Sequelize.Sequelize): typeof Species {
    return sequelize.define('Species', {
    id: {
      autoIncrement: true,
      autoIncrementIdentity: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: "species_name_key"
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true
    }
  }, {
    tableName: 'species',
    schema: 'public',
    timestamps: false,
    indexes: [
      {
        name: "species_name_key",
        unique: true,
        fields: [
          { name: "name" },
        ]
      },
      {
        name: "species_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  }) as typeof Species;
  }
}
