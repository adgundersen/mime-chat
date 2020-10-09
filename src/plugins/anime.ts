import { provide, inject } from "vue";

const animeSymbol = Symbol();

export function provideAnime(anime: any) {
  provide(animeSymbol, anime);
}

export function useAnime() {
  const anime = inject(animeSymbol);
  if (!anime) {
    console.log("Error! Failed to provide AnimeJS");
    // throw error, no store provided
  }
  return anime;
}
