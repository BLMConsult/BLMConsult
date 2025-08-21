export default {
  name: 'formations',
  title: 'Page Formations',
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
          rows: 4,
          validation: (Rule: any) => Rule.required().max(500)
        },
        {
          name: 'en',
          title: 'English',
          type: 'text',
          description: 'Description in English',
          rows: 4,
          validation: (Rule: any) => Rule.required().max(500)
        },
        {
          name: 'pt',
          title: 'Português',
          type: 'text',
          description: 'Descrição em português',
          rows: 4,
          validation: (Rule: any) => Rule.required().max(500)
        }
      ]
    },
    {
      name: 'heroImage',
      title: 'Photo à côté du texte',
      type: 'image',
      description: 'L\'image à côté du texte principal',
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
      name: 'efficaciteProfessionnelle',
      title: 'Section 1. Efficacité professionnelle',
      type: 'object',
      description: 'Les 2 frames de la section Efficacité professionnelle',
      fields: [
        {
          name: 'frames',
          title: 'Frames',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                {
                  name: 'image',
                  title: 'Photo de la Frame',
                  type: 'image',
                  description: 'L\'image de la frame',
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
                  name: 'description',
                  title: 'Description de la Frame',
                  type: 'object',
                  fields: [
                    {
                      name: 'fr',
                      title: 'Français',
                      type: 'text',
                      description: 'Description en français',
                      rows: 2,
                      validation: (Rule: any) => Rule.required()
                    },
                    {
                      name: 'en',
                      title: 'English',
                      type: 'text',
                      description: 'Description in English',
                      rows: 2,
                      validation: (Rule: any) => Rule.required()
                    },
                    {
                      name: 'pt',
                      title: 'Português',
                      type: 'text',
                      description: 'Descrição em português',
                      rows: 2,
                      validation: (Rule: any) => Rule.required()
                    }
                  ]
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
                  name: 'participants',
                  title: 'Nombre de participants',
                  type: 'object',
                  fields: [
                    {
                      name: 'fr',
                      title: 'Français',
                      type: 'string',
                      description: 'Participants en français',
                      validation: (Rule: any) => Rule.required()
                    },
                    {
                      name: 'en',
                      title: 'English',
                      type: 'string',
                      description: 'Participants in English',
                      validation: (Rule: any) => Rule.required()
                    },
                    {
                      name: 'pt',
                      title: 'Português',
                      type: 'string',
                      description: 'Participantes em português',
                      validation: (Rule: any) => Rule.required()
                    }
                  ]
                },
                {
                  name: 'fichePDF',
                  title: 'Fiche PDF téléchargeable',
                  type: 'file',
                  description: 'Le fichier PDF à télécharger',
                  options: {
                    accept: '.pdf'
                  }
                }
              ]
            }
          ],
          validation: (Rule: any) => Rule.required().min(2).max(2)
        }
      ]
    },
    {
      name: 'santeAuTravail',
      title: 'Section Santé au travail',
      type: 'object',
      description: 'Les 3 frames de la section Santé au travail',
      fields: [
        {
          name: 'frames',
          title: 'Frames',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                {
                  name: 'image',
                  title: 'Photo de la Frame',
                  type: 'image',
                  description: 'L\'image de la frame',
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
                  type: 'string',
                  description: 'Ex: "Mieux comprendre les conflits pour mieux les prévenir"',
                  validation: (Rule: any) => Rule.required()
                },
                {
                  name: 'description',
                  title: 'Description de la Frame',
                  type: 'text',
                  description: 'Ex: "Développer les compétences de prévention et gestion des tensions"',
                  rows: 2,
                  validation: (Rule: any) => Rule.required()
                },
                {
                  name: 'duree',
                  title: 'Durée',
                  type: 'string',
                  description: 'Ex: "2 jours"',
                  validation: (Rule: any) => Rule.required()
                },
                {
                  name: 'participants',
                  title: 'Nombre de participants',
                  type: 'string',
                  description: 'Ex: "8-10 personnes"',
                  validation: (Rule: any) => Rule.required()
                },
                {
                  name: 'fichePDF',
                  title: 'Fiche PDF téléchargeable',
                  type: 'file',
                  description: 'Le fichier PDF à télécharger',
                  options: {
                    accept: '.pdf'
                  }
                }
              ]
            }
          ],
          validation: (Rule: any) => Rule.required().min(3).max(3)
        }
      ]
    }
  ],
  preview: {
    select: {
      title: 'title.fr',
      media: 'heroImage'
    },
    prepare(selection: any) {
      return {
        title: selection.title || 'Page Formations',
        media: selection.heroImage
      }
    }
  }
}
