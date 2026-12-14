import { Audio } from "@remotion/media";
import { AbsoluteFill, staticFile } from "remotion";
import { AegisPQFilmBody } from "./Film";

/** aegis.pq 20 s launch film (1920x1080 @ 120 fps) + generated score/UI sound. */
export const AEGISPQ_FILM_FPS = 120;
export const AEGISPQ_FILM_FRAMES = 20 * AEGISPQ_FILM_FPS;

export const AegisPQFilm: React.FC = () => (
  <AbsoluteFill>
    <AegisPQFilmBody />
    <Audio src={staticFile("aegispq/audio/mix.wav")} />
  </AbsoluteFill>
);
