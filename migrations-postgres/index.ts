import * as migration_20261022_202510_initial from './20261022_202510_initial';
import * as migration_20261022_213832_blob_prefix from './20261022_213832_blob_prefix';
import * as migration_20261204_105012_localization from './20261204_105012_localization';
import * as migration_20261204_150000_content_translations from './20261204_150000_content_translations';

export const migrations = [
  {
    up: migration_20261022_202510_initial.up,
    down: migration_20261022_202510_initial.down,
    name: '20261022_202510_initial',
  },
  {
    up: migration_20261022_213832_blob_prefix.up,
    down: migration_20261022_213832_blob_prefix.down,
    name: '20261022_213832_blob_prefix',
  },
  {
    up: migration_20261204_105012_localization.up,
    down: migration_20261204_105012_localization.down,
    name: '20261204_105012_localization'
  },
  {
    up: migration_20261204_150000_content_translations.up,
    down: migration_20261204_150000_content_translations.down,
    name: '20261204_150000_content_translations',
  },
];
