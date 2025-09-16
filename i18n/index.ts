import I18n from 'react-native-i18n';
import English from './locale/en.json';
import Russian from './locale/ru.json';


I18n.fallbacks = true;
I18n.translations = {
  English,
  Russian,
};


I18n.defaultLocale = 'English';

I18n.locale = 'English';

export const t = (key, withKeys = {}) => {
  return I18n.t(key, withKeys);
};

export default I18n;
