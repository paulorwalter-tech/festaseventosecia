import * as migration_20261220_140055_inicial from './20261220_140055_inicial';

export const migrations = [
  {
    up: migration_20261220_140055_inicial.up,
    down: migration_20261220_140055_inicial.down,
    name: '20261220_140055_inicial'
  },
];
