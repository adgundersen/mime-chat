declare module "*.vue" {
  import { defineComponent } from "vue";
  const component: ReturnType<typeof defineComponent>;
  export default component;
}

declare module "anime-js" {
  namespace anime {
    import * as anime from "animejs/lib/anime.es.js";
    function anime(): void;
    export = anime;
  }
}
