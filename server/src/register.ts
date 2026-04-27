import { PLUGIN_ID } from './pluginId';

type RegisterArgs = {
  strapi: {
    customFields: {
      register: (customField: {
        inputSize?: {
          default: 4 | 6 | 8 | 12;
          isResizable: boolean;
        };
        name: string;
        plugin: string;
        type: 'json';
      }) => void;
    };
  };
};

export default ({ strapi }: RegisterArgs) => {
  strapi.customFields.register({
    name: 'string-list',
    plugin: PLUGIN_ID,
    type: 'json',
    inputSize: {
      default: 12,
      isResizable: true,
    },
  });
};

