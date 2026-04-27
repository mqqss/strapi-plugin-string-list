import type { StrapiApp } from '@strapi/admin/strapi-admin';
import { BulletList } from '@strapi/icons';
import { PLUGIN_ID } from './pluginId';

const FIELD_NAME = 'string-list';
const PLUGIN_NAME = 'String List';

export default {
  register(app: StrapiApp) {
    app.registerPlugin({
      id: PLUGIN_ID,
      name: PLUGIN_NAME,
    });

    app.customFields.register({
      name: FIELD_NAME,
      pluginId: PLUGIN_ID,
      type: 'json',
      intlLabel: {
        id: `${PLUGIN_ID}.field.label`,
        defaultMessage: PLUGIN_NAME,
      },
      intlDescription: {
        id: `${PLUGIN_ID}.field.description`,
        defaultMessage: 'Edit a list of text items.',
      },
      icon: BulletList,
      components: {
        Input: async () => import('./components/StringListInput'),
      },
    });
  },

  bootstrap() {},

  async registerTrads({ locales }: { locales: string[] }) {
    const translations = await Promise.all(
      locales.map(async (locale) => {
        try {
          const { default: data } = await import(`./translations/${locale}.json`);
          return { data, locale };
        } catch {
          return { data: {}, locale };
        }
      })
    );

    return translations;
  },
};

