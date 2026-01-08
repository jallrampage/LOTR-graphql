import type { Sequelize } from 'sequelize';
import { Affiliation as _Affiliation } from './affiliation';
import type {
  AffiliationAttributes,
  AffiliationCreationAttributes,
} from './affiliation';
import { Bookcharacter as _Bookcharacter } from './bookcharacter';
import type {
  BookcharacterAttributes,
  BookcharacterCreationAttributes,
} from './bookcharacter';
import { Bookplace as _Bookplace } from './bookplace';
import type {
  BookplaceAttributes,
  BookplaceCreationAttributes,
} from './bookplace';
import { Book as _Book } from './book';
import type { BookAttributes, BookCreationAttributes } from './book';
import { Characteraffiliation as _Characteraffiliation } from './characteraffiliation';
import type {
  CharacteraffiliationAttributes,
  CharacteraffiliationCreationAttributes,
} from './characteraffiliation';
import { Character as _Character } from './character';
import type {
  CharacterAttributes,
  CharacterCreationAttributes,
} from './character';
import { Place as _Place } from './place';
import type { PlaceAttributes, PlaceCreationAttributes } from './place';
import { Species as _Species } from './species';
import type { SpeciesAttributes, SpeciesCreationAttributes } from './species';

export {
  _Affiliation as Affiliation,
  _Bookcharacter as Bookcharacter,
  _Bookplace as Bookplace,
  _Book as Book,
  _Characteraffiliation as Characteraffiliation,
  _Character as Character,
  _Place as Place,
  _Species as Species,
};

export type {
  AffiliationAttributes,
  AffiliationCreationAttributes,
  BookcharacterAttributes,
  BookcharacterCreationAttributes,
  BookplaceAttributes,
  BookplaceCreationAttributes,
  BookAttributes,
  BookCreationAttributes,
  CharacteraffiliationAttributes,
  CharacteraffiliationCreationAttributes,
  CharacterAttributes,
  CharacterCreationAttributes,
  PlaceAttributes,
  PlaceCreationAttributes,
  SpeciesAttributes,
  SpeciesCreationAttributes,
};

export function initModels(sequelize: Sequelize) {
  const Affiliation = _Affiliation.initModel(sequelize);
  const Bookcharacter = _Bookcharacter.initModel(sequelize);
  const Bookplace = _Bookplace.initModel(sequelize);
  const Book = _Book.initModel(sequelize);
  const Characteraffiliation = _Characteraffiliation.initModel(sequelize);
  const Character = _Character.initModel(sequelize);
  const Place = _Place.initModel(sequelize);
  const Species = _Species.initModel(sequelize);

  Affiliation.belongsToMany(Character, {
    as: 'character_id_characters_characteraffiliations',
    through: Characteraffiliation,
    foreignKey: 'affiliation_id',
    otherKey: 'character_id',
  });
  Book.belongsToMany(Character, {
    as: 'character_id_characters',
    through: Bookcharacter,
    foreignKey: 'book_id',
    otherKey: 'character_id',
  });
  Book.belongsToMany(Place, {
    as: 'place_id_places',
    through: Bookplace,
    foreignKey: 'book_id',
    otherKey: 'place_id',
  });
  Character.belongsToMany(Affiliation, {
    as: 'affiliation_id_affiliations',
    through: Characteraffiliation,
    foreignKey: 'character_id',
    otherKey: 'affiliation_id',
  });
  Character.belongsToMany(Book, {
    as: 'book_id_books',
    through: Bookcharacter,
    foreignKey: 'character_id',
    otherKey: 'book_id',
  });
  Place.belongsToMany(Book, {
    as: 'book_id_books_bookplaces',
    through: Bookplace,
    foreignKey: 'place_id',
    otherKey: 'book_id',
  });
  Characteraffiliation.belongsTo(Affiliation, {
    as: 'affiliation',
    foreignKey: 'affiliation_id',
  });
  Affiliation.hasMany(Characteraffiliation, {
    as: 'characteraffiliations',
    foreignKey: 'affiliation_id',
  });
  Bookcharacter.belongsTo(Book, { as: 'book', foreignKey: 'book_id' });
  Book.hasMany(Bookcharacter, { as: 'bookcharacters', foreignKey: 'book_id' });
  Bookplace.belongsTo(Book, { as: 'book', foreignKey: 'book_id' });
  Book.hasMany(Bookplace, { as: 'bookplaces', foreignKey: 'book_id' });
  Bookcharacter.belongsTo(Character, {
    as: 'character',
    foreignKey: 'character_id',
  });
  Character.hasMany(Bookcharacter, {
    as: 'bookcharacters',
    foreignKey: 'character_id',
  });
  Characteraffiliation.belongsTo(Character, {
    as: 'character',
    foreignKey: 'character_id',
  });
  Character.hasMany(Characteraffiliation, {
    as: 'characteraffiliations',
    foreignKey: 'character_id',
  });
  Bookplace.belongsTo(Place, { as: 'place', foreignKey: 'place_id' });
  Place.hasMany(Bookplace, { as: 'bookplaces', foreignKey: 'place_id' });
  Character.belongsTo(Place, {
    as: 'birth_place',
    foreignKey: 'birth_place_id',
  });
  Place.hasMany(Character, { as: 'characters', foreignKey: 'birth_place_id' });
  Place.belongsTo(Place, { as: 'parent_place', foreignKey: 'parent_place_id' });
  Place.hasMany(Place, { as: 'places', foreignKey: 'parent_place_id' });
  Character.belongsTo(Species, { as: 'species', foreignKey: 'species_id' });
  Species.hasMany(Character, { as: 'characters', foreignKey: 'species_id' });

  return {
    Affiliation: Affiliation,
    Bookcharacter: Bookcharacter,
    Bookplace: Bookplace,
    Book: Book,
    Characteraffiliation: Characteraffiliation,
    Character: Character,
    Place: Place,
    Species: Species,
  };
}
