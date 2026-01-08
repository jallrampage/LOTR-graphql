import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { Bookplace, BookplaceId } from './bookplace';
import type { Book, BookId } from './book';
import type { Character, CharacterId } from './character';

export interface PlaceAttributes {
  id: number;
  name: string;
  type?: string;
  description?: string;
  parent_place_id?: number;
}

export type PlacePk = "id";
export type PlaceId = Place[PlacePk];
export type PlaceOptionalAttributes = "type" | "description" | "parent_place_id";
export type PlaceCreationAttributes = Optional<PlaceAttributes, PlaceOptionalAttributes>;

export class Place extends Model<PlaceAttributes, PlaceCreationAttributes> implements PlaceAttributes {
  id!: number;
  name!: string;
  type?: string;
  description?: string;
  parent_place_id?: number;

  // Place hasMany Bookplace via place_id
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
  // Place belongsToMany Book via place_id and book_id
  book_id_books_bookplaces!: Book[];
  getBook_id_books_bookplaces!: Sequelize.BelongsToManyGetAssociationsMixin<Book>;
  setBook_id_books_bookplaces!: Sequelize.BelongsToManySetAssociationsMixin<Book, BookId>;
  addBook_id_books_bookplace!: Sequelize.BelongsToManyAddAssociationMixin<Book, BookId>;
  addBook_id_books_bookplaces!: Sequelize.BelongsToManyAddAssociationsMixin<Book, BookId>;
  createBook_id_books_bookplace!: Sequelize.BelongsToManyCreateAssociationMixin<Book>;
  removeBook_id_books_bookplace!: Sequelize.BelongsToManyRemoveAssociationMixin<Book, BookId>;
  removeBook_id_books_bookplaces!: Sequelize.BelongsToManyRemoveAssociationsMixin<Book, BookId>;
  hasBook_id_books_bookplace!: Sequelize.BelongsToManyHasAssociationMixin<Book, BookId>;
  hasBook_id_books_bookplaces!: Sequelize.BelongsToManyHasAssociationsMixin<Book, BookId>;
  countBook_id_books_bookplaces!: Sequelize.BelongsToManyCountAssociationsMixin;
  // Place hasMany Character via birth_place_id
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
  // Place belongsTo Place via parent_place_id
  parent_place!: Place;
  getParent_place!: Sequelize.BelongsToGetAssociationMixin<Place>;
  setParent_place!: Sequelize.BelongsToSetAssociationMixin<Place, PlaceId>;
  createParent_place!: Sequelize.BelongsToCreateAssociationMixin<Place>;

  static initModel(sequelize: Sequelize.Sequelize): typeof Place {
    return sequelize.define('Place', {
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
    type: {
      type: DataTypes.STRING(50),
      allowNull: true
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    parent_place_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'places',
        key: 'id'
      }
    }
  }, {
    tableName: 'places',
    schema: 'public',
    timestamps: false,
    indexes: [
      {
        name: "places_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  }) as typeof Place;
  }
}
