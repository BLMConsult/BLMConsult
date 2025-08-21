export default {
  name: 'about',
  title: 'Page À Propos',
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
      name: 'description',
      title: 'Description',
      type: 'object',
      fields: [
        {
          name: 'fr',
          title: 'Français',
          type: 'text',
          description: 'Description en français',
          rows: 3,
          validation: (Rule: any) => Rule.required().max(200)
        },
        {
          name: 'en',
          title: 'English',
          type: 'text',
          description: 'Description in English',
          rows: 3,
          validation: (Rule: any) => Rule.required().max(200)
        },
        {
          name: 'pt',
          title: 'Português',
          type: 'text',
          description: 'Descrição em português',
          rows: 3,
          validation: (Rule: any) => Rule.required().max(200)
        }
      ]
    },
    {
      name: 'keyFigures',
      title: 'Chiffres Clés',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
                    {
          name: 'number',
          title: 'Chiffre',
          type: 'string',
          description: 'Ex: "15+", "100%", "95,6%"',
          validation: (Rule: any) => Rule.required()
        },
        {
          name: 'label',
          title: 'Label',
          type: 'object',
          fields: [
            {
              name: 'fr',
              title: 'Français',
              type: 'string',
              description: 'Label en français',
              validation: (Rule: any) => Rule.required()
            },
            {
              name: 'en',
              title: 'English',
              type: 'string',
              description: 'Label in English',
              validation: (Rule: any) => Rule.required()
            },
            {
              name: 'pt',
              title: 'Português',
              type: 'string',
              description: 'Rótulo em português',
              validation: (Rule: any) => Rule.required()
            }
          ]
        }
          ]
        }
      ],
      validation: (Rule: any) => Rule.required().min(3).max(3)
    },
    {
      name: 'image',
      title: 'Image',
      type: 'image',
      description: 'L\'image à côté du texte (recommandé: 800x600px minimum)',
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
      media: 'image'
    },
    prepare(selection: any) {
      return {
        title: selection.title || 'Page À Propos',
        media: selection.image
      }
    }
  }
}
