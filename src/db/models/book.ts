import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { Bookcharacter, BookcharacterId } from './bookcharacter';
import type { Bookplace, BookplaceId } from './bookplace';
import type { Character, CharacterId } from './character';
import type { Place, PlaceId } from './place';

export interface BookAttributes {
  id: number;
  title: string;
  publication_year?: number;
}

export type BookPk = "id";
export type BookId = Book[BookPk];
export type BookOptionalAttributes = "publication_year";
export type BookCreationAttributes = Optional<BookAttributes, BookOptionalAttributes>;

export class Book extends Model<BookAttributes, BookCreationAttributes> implements BookAttributes {
  id!: number;
  title!: string;
  publication_year?: number;

  // Book hasMany Bookcharacter via book_id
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
  // Book hasMany Bookplace via book_id
  bookplaces!: Bookplace[];
  getBookplaces!: Sequelize.HasManyGetAssociationsMixin<Bookplace>;
  setBookplaces!: Sequelize.HasManySetAssociationsMixin<Bookplace, BookplaceId>;
  addBookplace!: Sequelize.HasManyAddAssociationMixin<Bookplace, BookplaceId>;
  addBookplaces!: Sequelize.HasManyAddAssociationsMixin<Bookplace, BookplaceId>;
  createBookplace!: Sequelize.HasManyCreateAssociationMixin<Bookplace>;
  removeBookplace!: Sequelize.HasManyRemoveAssociationMixin<Bookplace, BookplaceId>;
  removeBookplaces!: Sequelize.HasManyRemoveAssociationsMixin<Bookplace, BookplaceId>;
  hasBookplace!: Sequelize.HasManyHasAssociationMixin<Bookplace, BookplaceId>;
  hasBookplaces!: Sequelize.HasManyHasAssociationsMixin<Bookplace, BookplaceId>;
  countBookplaces!: Sequelize.HasManyCountAssociationsMixin;
  // Book belongsToMany Character via book_id and character_id
  character_id_characters!: Character[];
  getCharacter_id_characters!: Sequelize.BelongsToManyGetAssociationsMixin<Character>;
  setCharacter_id_characters!: Sequelize.BelongsToManySetAssociationsMixin<Character, CharacterId>;
  addCharacter_id_character!: Sequelize.BelongsToManyAddAssociationMixin<Character, CharacterId>;
  addCharacter_id_characters!: Sequelize.BelongsToManyAddAssociationsMixin<Character, CharacterId>;
  createCharacter_id_character!: Sequelize.BelongsToManyCreateAssociationMixin<Character>;
  removeCharacter_id_character!: Sequelize.BelongsToManyRemoveAssociationMixin<Character, CharacterId>;
  removeCharacter_id_characters!: Sequelize.BelongsToManyRemoveAssociationsMixin<Character, CharacterId>;
  hasCharacter_id_character!: Sequelize.BelongsToManyHasAssociationMixin<Character, CharacterId>;
  hasCharacter_id_characters!: Sequelize.BelongsToManyHasAssociationsMixin<Character, CharacterId>;
  countCharacter_id_characters!: Sequelize.BelongsToManyCountAssociationsMixin;
  // Book belongsToMany Place via book_id and place_id
  place_id_places!: Place[];
  getPlace_id_places!: Sequelize.BelongsToManyGetAssociationsMixin<Place>;
  setPlace_id_places!: Sequelize.BelongsToManySetAssociationsMixin<Place, PlaceId>;
  addPlace_id_place!: Sequelize.BelongsToManyAddAssociationMixin<Place, PlaceId>;
  addPlace_id_places!: Sequelize.BelongsToManyAddAssociationsMixin<Place, PlaceId>;
  createPlace_id_place!: Sequelize.BelongsToManyCreateAssociationMixin<Place>;
  removePlace_id_place!: Sequelize.BelongsToManyRemoveAssociationMixin<Place, PlaceId>;
  removePlace_id_places!: Sequelize.BelongsToManyRemoveAssociationsMixin<Place, PlaceId>;
  hasPlace_id_place!: Sequelize.BelongsToManyHasAssociationMixin<Place, PlaceId>;
  hasPlace_id_places!: Sequelize.BelongsToManyHasAssociationsMixin<Place, PlaceId>;
  countPlace_id_places!: Sequelize.BelongsToManyCountAssociationsMixin;

  static initModel(sequelize: Sequelize.Sequelize): typeof Book {
    return sequelize.define('Book', {
    id: {
      autoIncrement: true,
      autoIncrementIdentity: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    title: {
      type: DataTypes.STRING(150),
      allowNull: false
    },
    publication_year: {
      type: DataTypes.INTEGER,
      allowNull: true
    }
  }, {
    tableName: 'books',
    schema: 'public',
    timestamps: false,
    indexes: [
      {
        name: "books_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  }) as typeof Book;
  }
}
