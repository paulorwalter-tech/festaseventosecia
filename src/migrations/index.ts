import * as migration_20261220_140055_inicial from './20261220_140055_inicial';
import * as migration_20261221_105008_sorteios from './20261221_105008_sorteios';
import * as migration_20261224_120000_dados_base from './20261224_120000_dados_base';
import * as migration_20261224_204950_visitas from './20261224_204950_visitas';
import * as migration_20261225_210000_guias_lote_2 from './20261225_210000_guias_lote_2';

export const migrations = [
  {
    up: migration_20261220_140055_inicial.up,
    down: migration_20261220_140055_inicial.down,
    name: '20261220_140055_inicial',
  },
  {
    up: migration_20261221_105008_sorteios.up,
    down: migration_20261221_105008_sorteios.down,
    name: '20261221_105008_sorteios',
  },
  {
    up: migration_20261224_120000_dados_base.up,
    down: migration_20261224_120000_dados_base.down,
    name: '20261224_120000_dados_base',
  },
  {
    up: migration_20261224_204950_visitas.up,
    down: migration_20261224_204950_visitas.down,
    name: '20261224_204950_visitas'
  },
  {
    up: migration_20261225_210000_guias_lote_2.up,
    down: migration_20261225_210000_guias_lote_2.down,
    name: '20261225_210000_guias_lote_2',
  },
];
