import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { Book, BookId } from './book';
import type { Character, CharacterId } from './character';

export interface BookcharacterAttributes {
  book_id: number;
  character_id: number;
}

export type BookcharacterPk = "book_id" | "character_id";
export type BookcharacterId = Bookcharacter[BookcharacterPk];
export type BookcharacterCreationAttributes = BookcharacterAttributes;

export class Bookcharacter extends Model<BookcharacterAttributes, BookcharacterCreationAttributes> implements BookcharacterAttributes {
  book_id!: number;
  character_id!: number;

  // Bookcharacter belongsTo Book via book_id
  book!: Book;
  getBook!: Sequelize.BelongsToGetAssociationMixin<Book>;
  setBook!: Sequelize.BelongsToSetAssociationMixin<Book, BookId>;
  createBook!: Sequelize.BelongsToCreateAssociationMixin<Book>;
  // Bookcharacter belongsTo Character via character_id
  character!: Character;
  getCharacter!: Sequelize.BelongsToGetAssociationMixin<Character>;
  setCharacter!: Sequelize.BelongsToSetAssociationMixin<Character, CharacterId>;
  createCharacter!: Sequelize.BelongsToCreateAssociationMixin<Character>;

  static initModel(sequelize: Sequelize.Sequelize): typeof Bookcharacter {
    return sequelize.define('Bookcharacter', {
    book_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'books',
        key: 'id'
      }
    },
    character_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'characters',
        key: 'id'
      }
    }
  }, {
    tableName: 'bookcharacters',
    schema: 'public',
    timestamps: false,
    indexes: [
      {
        name: "bookcharacters_pkey",
        unique: true,
        fields: [
          { name: "book_id" },
          { name: "character_id" },
        ]
      },
    ]
  }) as typeof Bookcharacter;
  }
}
