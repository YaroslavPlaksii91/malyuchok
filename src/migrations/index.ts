import * as migration_20261230_120715_init from './20261230_120715_init';

export const migrations = [
  {
    up: migration_20261230_120715_init.up,
    down: migration_20261230_120715_init.down,
    name: '20261230_120715_init'
  },
];
