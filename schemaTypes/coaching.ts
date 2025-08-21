export default {
  name: 'coaching',
  title: 'Page Coaching',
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
      name: 'coachingIndividuel',
      title: 'Frame Coaching Individuel',
      type: 'object',
      description: 'Tous les détails de la frame Coaching Individuel',
      fields: [
        {
          name: 'image',
          title: 'Photo de la Frame',
          type: 'image',
          description: 'L\'image de la frame Coaching Individuel',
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
                  name: 'title',
                  title: 'Titre de la Frame',
                  type: 'object',
                  fields: [
                    {
                      name: 'fr',
                      title: 'Français',
                      type: 'string',
                      description: 'Titre en français',
                      validation: (Rule: any) => Rule.required()
                    },
                    {
                      name: 'en',
                      title: 'English',
                      type: 'string',
                      description: 'Title in English',
                      validation: (Rule: any) => Rule.required()
                    },
                    {
                      name: 'pt',
                      title: 'Português',
                      type: 'string',
                      description: 'Título em português',
                      validation: (Rule: any) => Rule.required()
                    }
                  ]
                },
                {
                  name: 'audience',
                  title: 'À qui cela s\'adresse',
                  type: 'object',
                  fields: [
                    {
                      name: 'fr',
                      title: 'Français',
                      type: 'string',
                      description: 'Audience en français',
                      validation: (Rule: any) => Rule.required()
                    },
                    {
                      name: 'en',
                      title: 'English',
                      type: 'string',
                      description: 'Audience in English',
                      validation: (Rule: any) => Rule.required()
                    },
                    {
                      name: 'pt',
                      title: 'Português',
                      type: 'string',
                      description: 'Audiência em português',
                      validation: (Rule: any) => Rule.required()
                    }
                  ]
                },
                {
                  name: 'description',
                  title: 'Description du Service',
                  type: 'object',
                  fields: [
                    {
                      name: 'fr',
                      title: 'Français',
                      type: 'text',
                      description: 'Description en français',
                      rows: 3,
                      validation: (Rule: any) => Rule.required()
                    },
                    {
                      name: 'en',
                      title: 'English',
                      type: 'text',
                      description: 'Description in English',
                      rows: 3,
                      validation: (Rule: any) => Rule.required()
                    },
                    {
                      name: 'pt',
                      title: 'Português',
                      type: 'text',
                      description: 'Descrição em português',
                      rows: 3,
                      validation: (Rule: any) => Rule.required()
                    }
                  ]
                },
                        {
                  name: 'problematiques',
                  title: 'Problématiques Traitées',
                  type: 'array',
                  of: [
                    {
                      type: 'object',
                      fields: [
                        {
                          name: 'fr',
                          title: 'Français',
                          type: 'string',
                          validation: (Rule: any) => Rule.required()
                        },
                        {
                          name: 'en',
                          title: 'English',
                          type: 'string',
                          validation: (Rule: any) => Rule.required()
                        },
                        {
                          name: 'pt',
                          title: 'Português',
                          type: 'string',
                          validation: (Rule: any) => Rule.required()
                        }
                      ]
                    }
                  ],
                  description: 'Liste des problématiques traitées',
                  validation: (Rule: any) => Rule.required().min(1)
                },
                {
                  name: 'benefices',
                  title: 'Bénéfices',
                  type: 'array',
                  of: [
                    {
                      type: 'object',
                      fields: [
                        {
                          name: 'fr',
                          title: 'Français',
                          type: 'string',
                          validation: (Rule: any) => Rule.required()
                        },
                        {
                          name: 'en',
                          title: 'English',
                          type: 'string',
                          validation: (Rule: any) => Rule.required()
                        },
                        {
                          name: 'pt',
                          title: 'Português',
                          type: 'string',
                          validation: (Rule: any) => Rule.required()
                        }
                      ]
                    }
                  ],
                  description: 'Liste des bénéfices du coaching',
                  validation: (Rule: any) => Rule.required().min(1)
                },
                        {
                  name: 'duree',
                  title: 'Durée',
                  type: 'object',
                  fields: [
                    {
                      name: 'fr',
                      title: 'Français',
                      type: 'string',
                      description: 'Durée en français',
                      validation: (Rule: any) => Rule.required()
                    },
                    {
                      name: 'en',
                      title: 'English',
                      type: 'string',
                      description: 'Duration in English',
                      validation: (Rule: any) => Rule.required()
                    },
                    {
                      name: 'pt',
                      title: 'Português',
                      type: 'string',
                      description: 'Duração em português',
                      validation: (Rule: any) => Rule.required()
                    }
                  ]
                },
                {
                  name: 'tarif',
                  title: 'Tarif',
                  type: 'object',
                  fields: [
                    {
                      name: 'fr',
                      title: 'Français',
                      type: 'string',
                      description: 'Tarif en français',
                      validation: (Rule: any) => Rule.required()
                    },
                    {
                      name: 'en',
                      title: 'English',
                      type: 'string',
                      description: 'Price in English',
                      validation: (Rule: any) => Rule.required()
                    },
                    {
                      name: 'pt',
                      title: 'Português',
                      type: 'string',
                      description: 'Preço em português',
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
        title: selection.title || 'Page Coaching',
        media: selection.bannerImage
      }
    }
  }
}
