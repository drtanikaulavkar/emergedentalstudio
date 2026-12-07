import {defineField, defineType} from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({name: "title", title: "Default SEO Title", type: "string"}),
    defineField({name: "description", title: "Default Meta Description", type: "text", rows: 3}),
    defineField({name: "siteUrl", title: "Site URL", type: "url"}),
    defineField({name: "clinicName", title: "Clinic Name", type: "string"}),
    defineField({name: "logo", title: "Logo", type: "image", options: {hotspot: true}}),
    defineField({name: "phone", title: "Phone", type: "string"}),
    defineField({name: "whatsappNumber", title: "WhatsApp Number", type: "string"}),
    defineField({name: "email", title: "Email", type: "string"}),
    defineField({name: "bookingUrl", title: "Booking URL", type: "url"}),
    defineField({
      name: "address",
      title: "Address",
      type: "object",
      fields: [
        defineField({name: "street", title: "Street", type: "string"}),
        defineField({name: "locality", title: "Locality", type: "string"}),
        defineField({name: "city", title: "City", type: "string"}),
        defineField({name: "region", title: "Region", type: "string"}),
        defineField({name: "postalCode", title: "Postal Code", type: "string"}),
        defineField({name: "country", title: "Country Code", type: "string"})
      ]
    }),
    defineField({
      name: "hours",
      title: "Opening Hours",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({name: "days", title: "Days", type: "string"}),
            defineField({name: "opens", title: "Opens", type: "string"}),
            defineField({name: "closes", title: "Closes", type: "string"}),
            defineField({name: "label", title: "Display Label", type: "string"})
          ]
        }
      ]
    }),
    defineField({name: "closedDays", title: "Closed Days", type: "array", of: [{type: "string"}]}),
    defineField({name: "serviceAreas", title: "Service Areas", type: "array", of: [{type: "string"}]}),
    defineField({
      name: "testimonials",
      title: "Featured Google Reviews",
      description: "Real patient reviews copied from the clinic's Google listing, shown on the homepage. Keep the reviewer's name as it appears on Google.",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({name: "name", title: "Reviewer Name", type: "string", validation: (rule) => rule.required()}),
            defineField({
              name: "rating",
              title: "Rating",
              type: "number",
              initialValue: 5,
              validation: (rule) => rule.required().min(1).max(5).integer()
            }),
            defineField({name: "quote", title: "Review Text", type: "text", rows: 3, validation: (rule) => rule.required()})
          ]
        }
      ]
    }),
    defineField({
      name: "googleReviews",
      title: "Google Reviews Links",
      type: "object",
      fields: [
        defineField({
          name: "url",
          title: "All Reviews URL",
          description: "Link to the clinic's Google listing where visitors can read every review.",
          type: "url"
        }),
        defineField({
          name: "writeReviewUrl",
          title: "Write a Review URL",
          description: "The \"Ask for reviews\" link from Google Business Profile. Leave blank to hide the button.",
          type: "url"
        }),
        defineField({
          name: "rating",
          title: "Average Rating",
          description: "Optional. Shown with the review count; update it when the Google rating changes.",
          type: "number",
          validation: (rule) => rule.min(1).max(5)
        }),
        defineField({
          name: "reviewCount",
          title: "Review Count",
          description: "Optional. Shown with the average rating.",
          type: "number",
          validation: (rule) => rule.min(0).integer()
        })
      ]
    })
  ],
  preview: {
    select: {title: "clinicName", subtitle: "phone"}
  }
});
