import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { type Loader } from "astro/loaders";

const blog = defineCollection({
  loader: myLoader(),
});

export const collections = { blog };

function myLoader() {
  return {
    name: "my-loader",
    load: async () => {
      // ...
    },
    schema: z.object({
      test: z.string(),
    }),
  } satisfies Loader;
}
