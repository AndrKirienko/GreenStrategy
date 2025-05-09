import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      localTitle: 'Local Meteorological Data',
      temperature: 'Temperature',
      temperatureUnit: '°C',
      windSpeed: 'Wind Speed',
      windSpeedUnit: 'km/h',
      windBearing: 'Wind bearing',
      windBearingUnit: '°',
      cloudCoverage: 'Cloud coverage',
      solarRadiation: 'Solar radiation',
      solarRadiationUnit: 'W/m2',
      dewPoint: 'Dew point',
      dewPointUnit: 'mm',
      pressure: 'Pressure',
      pressureUnit: 'hPa',
      lastUpdated: 'Last updated',
      fillInAllFields: 'Fill in all fields',
      newPoint: 'New Point',
      sensorType: 'Sensor type',
      street: 'Street name, house number',
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      sensorTitle: 'Sensor',
      streetTitle: 'Street',
    },
  },
  uk: {
    translation: {
      localTitle: 'Місцеві метеорологічні дані',
      temperature: 'Температура',
      temperatureUnit: '°C',
      windSpeed: 'Швидкість вітру',
      windSpeedUnit: 'км/год',
      windBearing: 'Напрям вітру',
      windBearingUnit: '°',
      cloudCoverage: 'Хмарність',
      solarRadiation: 'Сонячна радіація',
      solarRadiationUnit: 'Вт/м2',
      dewPoint: 'Точка роси',
      dewPointUnit: 'мм',
      pressure: 'Атмосферний тиск',
      pressureUnit: 'мм рт. ст.',
      lastUpdated: 'Останнє оновлення',
      fillInAllFields: 'Заповніть всі поля',
      newPoint: 'Нова точка',
      sensorType: 'Тип датчика',
      street: 'Назва вулиці, номер будинку',
      save: 'Зберегти',
      cancel: 'Скасувати',
      delete: 'Видалити',
      sensorTitle: 'Датчик',
      streetTitle: 'Вулиця',
    },
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
