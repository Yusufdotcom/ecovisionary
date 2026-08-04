import { defineField, defineType } from "sanity";

export const sponsorshipTier = defineType({
  name: "sponsorshipTier",
  title: "Sponsorship tier",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "name", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "amount",
      title: "Amount",
      type: "number",
      description: "One-time contribution amount.",
      validation: (rule) => rule.required().positive(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 4,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "recurring",
      title: "Recurring",
      type: "boolean",
      description:
        "Whether this tier is presented as recurring. Payments remain one-time via WaafiPay HPP; email reminders handle renewals.",
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      title: "name",
      amount: "amount",
      recurring: "recurring",
    },
    prepare({ title, amount, recurring }) {
      return {
        title,
        subtitle: `$${amount}${recurring ? " · recurring reminder" : " · one-time"}`,
      };
    },
  },
});
