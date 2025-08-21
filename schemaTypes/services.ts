export default {
  name: 'services',
  title: 'Page Services',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Titre Principal',
      type: 'object',
      fields: [
        {
          name: 'fr',
          title: 'Français',
          type: 'string',
          description: 'Titre en français',
          validation: (Rule: any) => Rule.required().max(100)
        },
        {
          name: 'en',
          title: 'English',
          type: 'string',
          description: 'Title in English',
          validation: (Rule: any) => Rule.required().max(100)
        },
        {
          name: 'pt',
          title: 'Português',
          type: 'string',
          description: 'Título em português',
          validation: (Rule: any) => Rule.required().max(100)
        }
      ]
    },
    {
      name: 'subtitle',
      title: 'Sous-titre',
      type: 'object',
      fields: [
        {
          name: 'fr',
          title: 'Français',
          type: 'text',
          description: 'Sous-titre en français',
          rows: 3,
          validation: (Rule: any) => Rule.required().max(300)
        },
        {
          name: 'en',
          title: 'English',
          type: 'text',
          description: 'Subtitle in English',
          rows: 3,
          validation: (Rule: any) => Rule.required().max(300)
        },
        {
          name: 'pt',
          title: 'Português',
          type: 'text',
          description: 'Subtítulo em português',
          rows: 3,
          validation: (Rule: any) => Rule.required().max(300)
        }
      ]
    },
    {
      name: 'bannerImage',
      title: 'Image de Bannière',
      type: 'image',
      description: 'L\'image de bannière en arrière-plan (recommandé: 1200x400px minimum)',
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: 'alt',
          title: 'Texte alternatif',
          type: 'string',
          description: 'Description de l\'image pour l\'accessibilité',
          validation: (Rule: any) => Rule.required()
        }
      ]
    }
  ],
  preview: {
    select: {
      title: 'title.fr',
      media: 'bannerImage'
    },
    prepare(selection: any) {
      return {
        title: selection.title || 'Page Services',
        media: selection.bannerImage
      }
    }
  }
}
