import * as migration_20261230_120715_init from './20261230_120715_init';
import * as migration_20261230_162529_media_object_key from './20261230_162529_media_object_key';
import * as migration_20261231_104851_drop_reviews_and_brands from './20261231_104851_drop_reviews_and_brands';
import * as migration_20261231_110618_product_fields from './20261231_110618_product_fields';
import * as migration_20270101_091758_drop_age_range from './20270101_091758_drop_age_range';
import * as migration_20270101_092351_order_details from './20270101_092351_order_details';
import * as migration_20270101_114711_drop_old_home_content from './20270101_114711_drop_old_home_content';
import * as migration_20270101_115949_drop_contact_form_and_faq from './20270101_115949_drop_contact_form_and_faq';
import * as migration_20270102_102313_shop_photo from './20270102_102313_shop_photo';

export const migrations = [
  {
    up: migration_20261230_120715_init.up,
    down: migration_20261230_120715_init.down,
    name: '20261230_120715_init',
  },
  {
    up: migration_20261230_162529_media_object_key.up,
    down: migration_20261230_162529_media_object_key.down,
    name: '20261230_162529_media_object_key',
  },
  {
    up: migration_20261231_104851_drop_reviews_and_brands.up,
    down: migration_20261231_104851_drop_reviews_and_brands.down,
    name: '20261231_104851_drop_reviews_and_brands',
  },
  {
    up: migration_20261231_110618_product_fields.up,
    down: migration_20261231_110618_product_fields.down,
    name: '20261231_110618_product_fields',
  },
  {
    up: migration_20270101_091758_drop_age_range.up,
    down: migration_20270101_091758_drop_age_range.down,
    name: '20270101_091758_drop_age_range',
  },
  {
    up: migration_20270101_092351_order_details.up,
    down: migration_20270101_092351_order_details.down,
    name: '20270101_092351_order_details',
  },
  {
    up: migration_20270101_114711_drop_old_home_content.up,
    down: migration_20270101_114711_drop_old_home_content.down,
    name: '20270101_114711_drop_old_home_content',
  },
  {
    up: migration_20270101_115949_drop_contact_form_and_faq.up,
    down: migration_20270101_115949_drop_contact_form_and_faq.down,
    name: '20270101_115949_drop_contact_form_and_faq',
  },
  {
    up: migration_20270102_102313_shop_photo.up,
    down: migration_20270102_102313_shop_photo.down,
    name: '20270102_102313_shop_photo'
  },
];
