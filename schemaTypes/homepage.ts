export default {
  name: 'homepage',
  title: 'Page d\'Accueil',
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
      title: 'Sous-titre/Description',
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
      name: 'quote',
      title: 'Citation',
      type: 'object',
      fields: [
        {
          name: 'fr',
          title: 'Français',
          type: 'text',
          description: 'Citation en français',
          rows: 2,
          validation: (Rule: any) => Rule.required().max(300)
        },
        {
          name: 'en',
          title: 'English',
          type: 'text',
          description: 'Quote in English',
          rows: 2,
          validation: (Rule: any) => Rule.required().max(300)
        },
        {
          name: 'pt',
          title: 'Português',
          type: 'text',
          description: 'Citação em português',
          rows: 2,
          validation: (Rule: any) => Rule.required().max(300)
        }
      ]
    },
    {
      name: 'quoteAuthor',
      title: 'Auteur de la citation',
      type: 'object',
      fields: [
        {
          name: 'fr',
          title: 'Français',
          type: 'string',
          description: 'Auteur en français',
          validation: (Rule: any) => Rule.required().max(100)
        },
        {
          name: 'en',
          title: 'English',
          type: 'string',
          description: 'Author in English',
          validation: (Rule: any) => Rule.required().max(100)
        },
        {
          name: 'pt',
          title: 'Português',
          type: 'string',
          description: 'Autor em português',
          validation: (Rule: any) => Rule.required().max(100)
        }
      ]
    },
    {
      name: 'heroImage',
      title: 'Image du Hero',
      type: 'image',
      description: 'L\'image principale à côté du texte (recommandé: 800x600px minimum)',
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
      media: 'heroImage'
    },
    prepare(selection: any) {
      return {
        title: selection.title || 'Page d\'Accueil',
        media: selection.media
      }
    }
  }
}
