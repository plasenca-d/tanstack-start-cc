import { createServerFn } from "@tanstack/react-start";

export const getPokemonFn = createServerFn({ method: "GET" }).handler(
  async () => {
    console.log("Executing a secure database/API call on the server...");
    const response = await fetch("https://pokeapi.co/api/v2/pokemon");
    const data = await response.json();

    // throw new Error("API is down");
    console.log("Successful");

    console.log("Loader data:", data);

    return data;
  },
);

export const saveFavoritePokemonFn = createServerFn({ method: "POST" })
  .validator((name: string) => name)
  .handler(async ({ data }) => {
    console.log("Saving data to a secure database/API call on the server...");

    await new Promise((resolve) => setTimeout(resolve, 1000));

    return {
      success: true,
      saved: data,
    };
  });
