import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { Affiliation, AffiliationId } from './affiliation';
import type { Character, CharacterId } from './character';

export interface CharacteraffiliationAttributes {
  character_id: number;
  affiliation_id: number;
}

export type CharacteraffiliationPk = "character_id" | "affiliation_id";
export type CharacteraffiliationId = Characteraffiliation[CharacteraffiliationPk];
export type CharacteraffiliationCreationAttributes = CharacteraffiliationAttributes;

export class Characteraffiliation extends Model<CharacteraffiliationAttributes, CharacteraffiliationCreationAttributes> implements CharacteraffiliationAttributes {
  character_id!: number;
  affiliation_id!: number;

  // Characteraffiliation belongsTo Affiliation via affiliation_id
  affiliation!: Affiliation;
  getAffiliation!: Sequelize.BelongsToGetAssociationMixin<Affiliation>;
  setAffiliation!: Sequelize.BelongsToSetAssociationMixin<Affiliation, AffiliationId>;
  createAffiliation!: Sequelize.BelongsToCreateAssociationMixin<Affiliation>;
  // Characteraffiliation belongsTo Character via character_id
  character!: Character;
  getCharacter!: Sequelize.BelongsToGetAssociationMixin<Character>;
  setCharacter!: Sequelize.BelongsToSetAssociationMixin<Character, CharacterId>;
  createCharacter!: Sequelize.BelongsToCreateAssociationMixin<Character>;

  static initModel(sequelize: Sequelize.Sequelize): typeof Characteraffiliation {
    return sequelize.define('Characteraffiliation', {
    character_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'characters',
        key: 'id'
      }
    },
    affiliation_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'affiliations',
        key: 'id'
      }
    }
  }, {
    tableName: 'characteraffiliations',
    schema: 'public',
    timestamps: false,
    indexes: [
      {
        name: "characteraffiliations_pkey",
        unique: true,
        fields: [
          { name: "character_id" },
          { name: "affiliation_id" },
        ]
      },
    ]
  }) as typeof Characteraffiliation;
  }
}
