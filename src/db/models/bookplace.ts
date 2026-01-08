import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { Book, BookId } from './book';
import type { Place, PlaceId } from './place';

export interface BookplaceAttributes {
  book_id: number;
  place_id: number;
}

export type BookplacePk = "book_id" | "place_id";
export type BookplaceId = Bookplace[BookplacePk];
export type BookplaceCreationAttributes = BookplaceAttributes;

export class Bookplace extends Model<BookplaceAttributes, BookplaceCreationAttributes> implements BookplaceAttributes {
  book_id!: number;
  place_id!: number;

  // Bookplace belongsTo Book via book_id
  book!: Book;
  getBook!: Sequelize.BelongsToGetAssociationMixin<Book>;
  setBook!: Sequelize.BelongsToSetAssociationMixin<Book, BookId>;
  createBook!: Sequelize.BelongsToCreateAssociationMixin<Book>;
  // Bookplace belongsTo Place via place_id
  place!: Place;
  getPlace!: Sequelize.BelongsToGetAssociationMixin<Place>;
  setPlace!: Sequelize.BelongsToSetAssociationMixin<Place, PlaceId>;
  createPlace!: Sequelize.BelongsToCreateAssociationMixin<Place>;

  static initModel(sequelize: Sequelize.Sequelize): typeof Bookplace {
    return sequelize.define('Bookplace', {
    book_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'books',
        key: 'id'
      }
    },
    place_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'places',
        key: 'id'
      }
    }
  }, {
    tableName: 'bookplaces',
    schema: 'public',
    timestamps: false,
    indexes: [
      {
        name: "bookplaces_pkey",
        unique: true,
        fields: [
          { name: "book_id" },
          { name: "place_id" },
        ]
      },
    ]
  }) as typeof Bookplace;
  }
}
