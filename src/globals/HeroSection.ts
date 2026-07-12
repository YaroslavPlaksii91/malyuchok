import type { GlobalConfig } from 'payload'

export const HeroSection: GlobalConfig = {
  slug: 'hero-section',
  label: 'Головна — Hero',
  fields: [
    {
      name: 'heading',
      type: 'text',
      label: 'Заголовок',
      required: true,
      defaultValue: 'Все для вашої дитини',
    },
    {
      name: 'subheading',
      type: 'textarea',
      label: 'Підзаголовок',
      defaultValue:
        'Преміальні коляски, автокрісла, велосипеди, самокати та електромобілі — безпека і якість для кожного віку.',
    },
    {
      name: 'ctaText',
      type: 'text',
      label: 'Текст кнопки',
      defaultValue: 'Дивитись каталог',
    },
    {
      name: 'ctaHref',
      type: 'text',
      label: 'Посилання кнопки',
      defaultValue: '/catalog',
    },
    {
      name: 'backgroundImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Фонове зображення',
    },
  ],
}
