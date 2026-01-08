import { models } from '../../db/db';

export class AffiliationResolver {
  constructor() {}

  async getAffiliationsByCharacterId(characterId: number) {
    const characterAffiliations =
      await this.getCharacterAffiliationsById(characterId);

    return characterAffiliations.map((affiliation) => {
      return {
        name: affiliation.affiliation.name,
        description: affiliation.affiliation.description,
      };
    });
  }

  async getCharacterAffiliationsById(characterId: number) {
    try {
      return await models.Characteraffiliation.findAll({
        where: {
          character_id: characterId,
        },
        include: {
          model: models.Affiliation,
          as: 'affiliation',
        },
      });
    } catch (error) {
      console.error(
        'Something went wrong fetching character affiliation with  character id ' +
          characterId,
      );
      throw new Error(String(error));
    }
  }
}
