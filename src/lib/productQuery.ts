/* Everything a product card needs and nothing more, so cached lists stay small */
export const PRODUCT_CARD_QUERY = {
  select: {
    title: true,
    slug: true,
    summary: true,
    price: true,
    images: true,
    availability: true,
    stock: true,
    condition: true,
  },
  // Payload builds the url from the file name
  populate: { media: { url: true, filename: true } },
  depth: 1,
} as const
