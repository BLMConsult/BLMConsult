export default {
  name: 'contact',
  title: 'Page Contact',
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
          validation: (Rule: any) => Rule.required().max(400)
        },
        {
          name: 'en',
          title: 'English',
          type: 'text',
          description: 'Subtitle in English',
          rows: 3,
          validation: (Rule: any) => Rule.required().max(400)
        },
        {
          name: 'pt',
          title: 'Português',
          type: 'text',
          description: 'Subtítulo em português',
          rows: 3,
          validation: (Rule: any) => Rule.required().max(400)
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
    },
    {
      name: 'contactInfo',
      title: 'Informations de Contact',
      type: 'object',
      description: 'Les informations de contact principales',
      fields: [
        {
          name: 'email',
          title: 'Email',
          type: 'string',
          description: 'Ex: "contact@blmconsult.fr"',
          validation: (Rule: any) => Rule.required().email()
        },
        {
          name: 'emailNote',
          title: 'Annotation Email',
          type: 'object',
          fields: [
            {
              name: 'fr',
              title: 'Français',
              type: 'string',
              description: 'Note en français',
              validation: (Rule: any) => Rule.required()
            },
            {
              name: 'en',
              title: 'English',
              type: 'string',
              description: 'Note in English',
              validation: (Rule: any) => Rule.required()
            },
            {
              name: 'pt',
              title: 'Português',
              type: 'string',
              description: 'Nota em português',
              validation: (Rule: any) => Rule.required()
            }
          ]
        },
        {
          name: 'telephone',
          title: 'Numéro de Téléphone',
          type: 'string',
          description: 'Ex: "+33 1 23 45 67 89"',
          validation: (Rule: any) => Rule.required()
        },
        {
          name: 'telephoneNote',
          title: 'Annotation Téléphone',
          type: 'object',
          fields: [
            {
              name: 'fr',
              title: 'Français',
              type: 'string',
              description: 'Note en français',
              validation: (Rule: any) => Rule.required()
            },
            {
              name: 'en',
              title: 'English',
              type: 'string',
              description: 'Note in English',
              validation: (Rule: any) => Rule.required()
            },
            {
              name: 'pt',
              title: 'Português',
              type: 'string',
              description: 'Nota em português',
              validation: (Rule: any) => Rule.required()
            }
          ]
        },
        {
          name: 'localisation',
          title: 'Localisation',
          type: 'object',
          fields: [
            {
              name: 'fr',
              title: 'Français',
              type: 'string',
              description: 'Localisation en français',
              validation: (Rule: any) => Rule.required()
            },
            {
              name: 'en',
              title: 'English',
              type: 'string',
              description: 'Location in English',
              validation: (Rule: any) => Rule.required()
            },
            {
              name: 'pt',
              title: 'Português',
              type: 'string',
              description: 'Localização em português',
              validation: (Rule: any) => Rule.required()
            }
          ]
        },
        {
          name: 'localisationNote',
          title: 'Annotation Localisation',
          type: 'object',
          fields: [
            {
              name: 'fr',
              title: 'Français',
              type: 'string',
              description: 'Note en français',
              validation: (Rule: any) => Rule.required()
            },
            {
              name: 'en',
              title: 'English',
              type: 'string',
              description: 'Note in English',
              validation: (Rule: any) => Rule.required()
            },
            {
              name: 'pt',
              title: 'Português',
              type: 'string',
              description: 'Nota em português',
              validation: (Rule: any) => Rule.required()
            }
          ]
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
        title: selection.title || 'Page Contact',
        media: selection.bannerImage
      }
    }
  }
}
