import * as migration_20261220_140055_inicial from './20261220_140055_inicial';
import * as migration_20261221_105008_sorteios from './20261221_105008_sorteios';

export const migrations = [
  {
    up: migration_20261220_140055_inicial.up,
    down: migration_20261220_140055_inicial.down,
    name: '20261220_140055_inicial',
  },
  {
    up: migration_20261221_105008_sorteios.up,
    down: migration_20261221_105008_sorteios.down,
    name: '20261221_105008_sorteios'
  },
];
