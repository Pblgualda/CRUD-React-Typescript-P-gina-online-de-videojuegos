export interface Videojuego {
  id: number; // lo asigna la base de datos (json-server)
  nombre: string;
  anioLanzamiento: number;
  generos: string[];
  numeroJugadores: number;
  desarrolladora: string;
  precio: number;
  idiomas: string[];
  plataformas: string;
  descatalogado: boolean;
}

export type NuevoVideojuego = Omit<Videojuego, "id">;
