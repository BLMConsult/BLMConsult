// Champs multilingues réutilisables
export const multilingualString = {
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

export const multilingualText = {
  type: 'object',
  fields: [
    {
      name: 'fr',
      title: 'Français',
      type: 'text',
      rows: 3,
      validation: (Rule: any) => Rule.required()
    },
    {
      name: 'en',
      title: 'English',
      type: 'text',
      rows: 3,
      validation: (Rule: any) => Rule.required()
    },
    {
      name: 'pt',
      title: 'Português',
      type: 'text',
      rows: 3,
      validation: (Rule: any) => Rule.required()
    }
  ]
}

export const multilingualTextShort = {
  type: 'object',
  fields: [
    {
      name: 'fr',
      title: 'Français',
      type: 'text',
      rows: 2,
      validation: (Rule: any) => Rule.required()
    },
    {
      name: 'en',
      title: 'English',
      type: 'text',
      rows: 2,
      validation: (Rule: any) => Rule.required()
    },
    {
      name: 'pt',
      title: 'Português',
      type: 'text',
      rows: 2,
      validation: (Rule: any) => Rule.required()
    }
  ]
}
