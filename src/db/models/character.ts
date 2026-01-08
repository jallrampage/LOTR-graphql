import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { Affiliation, AffiliationId } from './affiliation';
import type { Bookcharacter, BookcharacterId } from './bookcharacter';
import type { Book, BookId } from './book';
import type { Characteraffiliation, CharacteraffiliationId } from './characteraffiliation';
import type { Place, PlaceId } from './place';
import type { Species, SpeciesId } from './species';

export interface CharacterAttributes {
  id: number;
  name: string;
  species_id?: number;
  birth_place_id?: number;
  description?: string;
}

export type CharacterPk = "id";
export type CharacterId = Character[CharacterPk];
export type CharacterOptionalAttributes = "species_id" | "birth_place_id" | "description";
export type CharacterCreationAttributes = Optional<CharacterAttributes, CharacterOptionalAttributes>;

export class Character extends Model<CharacterAttributes, CharacterCreationAttributes> implements CharacterAttributes {
  id!: number;
  name!: string;
  species_id?: number;
  birth_place_id?: number;
  description?: string;

  // Character belongsToMany Affiliation via character_id and affiliation_id
  affiliation_id_affiliations!: Affiliation[];
  getAffiliation_id_affiliations!: Sequelize.BelongsToManyGetAssociationsMixin<Affiliation>;
  setAffiliation_id_affiliations!: Sequelize.BelongsToManySetAssociationsMixin<Affiliation, AffiliationId>;
  addAffiliation_id_affiliation!: Sequelize.BelongsToManyAddAssociationMixin<Affiliation, AffiliationId>;
  addAffiliation_id_affiliations!: Sequelize.BelongsToManyAddAssociationsMixin<Affiliation, AffiliationId>;
  createAffiliation_id_affiliation!: Sequelize.BelongsToManyCreateAssociationMixin<Affiliation>;
  removeAffiliation_id_affiliation!: Sequelize.BelongsToManyRemoveAssociationMixin<Affiliation, AffiliationId>;
  removeAffiliation_id_affiliations!: Sequelize.BelongsToManyRemoveAssociationsMixin<Affiliation, AffiliationId>;
  hasAffiliation_id_affiliation!: Sequelize.BelongsToManyHasAssociationMixin<Affiliation, AffiliationId>;
  hasAffiliation_id_affiliations!: Sequelize.BelongsToManyHasAssociationsMixin<Affiliation, AffiliationId>;
  countAffiliation_id_affiliations!: Sequelize.BelongsToManyCountAssociationsMixin;
  // Character hasMany Bookcharacter via character_id
  bookcharacters!: Bookcharacter[];
  getBookcharacters!: Sequelize.HasManyGetAssociationsMixin<Bookcharacter>;
  setBookcharacters!: Sequelize.HasManySetAssociationsMixin<Bookcharacter, BookcharacterId>;
  addBookcharacter!: Sequelize.HasManyAddAssociationMixin<Bookcharacter, BookcharacterId>;
  addBookcharacters!: Sequelize.HasManyAddAssociationsMixin<Bookcharacter, BookcharacterId>;
  createBookcharacter!: Sequelize.HasManyCreateAssociationMixin<Bookcharacter>;
  removeBookcharacter!: Sequelize.HasManyRemoveAssociationMixin<Bookcharacter, BookcharacterId>;
  removeBookcharacters!: Sequelize.HasManyRemoveAssociationsMixin<Bookcharacter, BookcharacterId>;
  hasBookcharacter!: Sequelize.HasManyHasAssociationMixin<Bookcharacter, BookcharacterId>;
  hasBookcharacters!: Sequelize.HasManyHasAssociationsMixin<Bookcharacter, BookcharacterId>;
  countBookcharacters!: Sequelize.HasManyCountAssociationsMixin;
  // Character belongsToMany Book via character_id and book_id
  book_id_books!: Book[];
  getBook_id_books!: Sequelize.BelongsToManyGetAssociationsMixin<Book>;
  setBook_id_books!: Sequelize.BelongsToManySetAssociationsMixin<Book, BookId>;
  addBook_id_book!: Sequelize.BelongsToManyAddAssociationMixin<Book, BookId>;
  addBook_id_books!: Sequelize.BelongsToManyAddAssociationsMixin<Book, BookId>;
  createBook_id_book!: Sequelize.BelongsToManyCreateAssociationMixin<Book>;
  removeBook_id_book!: Sequelize.BelongsToManyRemoveAssociationMixin<Book, BookId>;
  removeBook_id_books!: Sequelize.BelongsToManyRemoveAssociationsMixin<Book, BookId>;
  hasBook_id_book!: Sequelize.BelongsToManyHasAssociationMixin<Book, BookId>;
  hasBook_id_books!: Sequelize.BelongsToManyHasAssociationsMixin<Book, BookId>;
  countBook_id_books!: Sequelize.BelongsToManyCountAssociationsMixin;
  // Character hasMany Characteraffiliation via character_id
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
  // Character belongsTo Place via birth_place_id
  birth_place!: Place;
  getBirth_place!: Sequelize.BelongsToGetAssociationMixin<Place>;
  setBirth_place!: Sequelize.BelongsToSetAssociationMixin<Place, PlaceId>;
  createBirth_place!: Sequelize.BelongsToCreateAssociationMixin<Place>;
  // Character belongsTo Species via species_id
  species!: Species;
  getSpecies!: Sequelize.BelongsToGetAssociationMixin<Species>;
  setSpecies!: Sequelize.BelongsToSetAssociationMixin<Species, SpeciesId>;
  createSpecies!: Sequelize.BelongsToCreateAssociationMixin<Species>;

  static initModel(sequelize: Sequelize.Sequelize): typeof Character {
    return sequelize.define('Character', {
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
    species_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'species',
        key: 'id'
      }
    },
    birth_place_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'places',
        key: 'id'
      }
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true
    }
  }, {
    tableName: 'characters',
    schema: 'public',
    timestamps: false,
    indexes: [
      {
        name: "characters_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  }) as typeof Character;
  }
}
