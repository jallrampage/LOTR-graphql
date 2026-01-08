import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { Characteraffiliation, CharacteraffiliationId } from './characteraffiliation';
import type { Character, CharacterId } from './character';

export interface AffiliationAttributes {
  id: number;
  name: string;
  description?: string;
}

export type AffiliationPk = "id";
export type AffiliationId = Affiliation[AffiliationPk];
export type AffiliationOptionalAttributes = "description";
export type AffiliationCreationAttributes = Optional<AffiliationAttributes, AffiliationOptionalAttributes>;

export class Affiliation extends Model<AffiliationAttributes, AffiliationCreationAttributes> implements AffiliationAttributes {
  id!: number;
  name!: string;
  description?: string;

  // Affiliation hasMany Characteraffiliation via affiliation_id
  characteraffiliations!: Characteraffiliation[];
  getCharacteraffiliations!: Sequelize.HasManyGetAssociationsMixin<Characteraffiliation>;
  setCharacteraffiliations!: Sequelize.HasManySetAssociationsMixin<Characteraffiliation, CharacteraffiliationId>;
  addCharacteraffiliation!: Sequelize.HasManyAddAssociationMixin<Characteraffiliation, CharacteraffiliationId>;
  addCharacteraffiliations!: Sequelize.HasManyAddAssociationsMixin<Characteraffiliation, CharacteraffiliationId>;
  createCharacteraffiliation!: Sequelize.HasManyCreateAssociationMixin<Characteraffiliation>;
  removeCharacteraffiliation!: Sequelize.HasManyRemoveAssociationMixin<Characteraffiliation, CharacteraffiliationId>;
  removeCharacteraffiliations!: Sequelize.HasManyRemoveAssociationsMixin<Characteraffiliation, CharacteraffiliationId>;
  hasCharacteraffiliation!: Sequelize.HasManyHasAssociationMixin<Characteraffiliation, CharacteraffiliationId>;
  hasCharacteraffiliations!: Sequelize.HasManyHasAssociationsMixin<Characteraffiliation, CharacteraffiliationId>;
  countCharacteraffiliations!: Sequelize.HasManyCountAssociationsMixin;
  // Affiliation belongsToMany Character via affiliation_id and character_id
  character_id_characters_characteraffiliations!: Character[];
  getCharacter_id_characters_characteraffiliations!: Sequelize.BelongsToManyGetAssociationsMixin<Character>;
  setCharacter_id_characters_characteraffiliations!: Sequelize.BelongsToManySetAssociationsMixin<Character, CharacterId>;
  addCharacter_id_characters_characteraffiliation!: Sequelize.BelongsToManyAddAssociationMixin<Character, CharacterId>;
  addCharacter_id_characters_characteraffiliations!: Sequelize.BelongsToManyAddAssociationsMixin<Character, CharacterId>;
  createCharacter_id_characters_characteraffiliation!: Sequelize.BelongsToManyCreateAssociationMixin<Character>;
  removeCharacter_id_characters_characteraffiliation!: Sequelize.BelongsToManyRemoveAssociationMixin<Character, CharacterId>;
  removeCharacter_id_characters_characteraffiliations!: Sequelize.BelongsToManyRemoveAssociationsMixin<Character, CharacterId>;
  hasCharacter_id_characters_characteraffiliation!: Sequelize.BelongsToManyHasAssociationMixin<Character, CharacterId>;
  hasCharacter_id_characters_characteraffiliations!: Sequelize.BelongsToManyHasAssociationsMixin<Character, CharacterId>;
  countCharacter_id_characters_characteraffiliations!: Sequelize.BelongsToManyCountAssociationsMixin;

  static initModel(sequelize: Sequelize.Sequelize): typeof Affiliation {
    return sequelize.define('Affiliation', {
    id: {
      autoIncrement: true,
      autoIncrementIdentity: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true
    }
  }, {
    tableName: 'affiliations',
    schema: 'public',
    timestamps: false,
    indexes: [
      {
        name: "affiliations_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  }) as typeof Affiliation;
  }
}
