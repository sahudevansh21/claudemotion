import { Composition, Folder } from "remotion";
import { VIDEO } from "./config/video";
import { seconds } from "./lib/timing";
import {
  calculateShowcaseMetadata,
  Showcase,
} from "./compositions/Showcase/Showcase";
import { showcaseSchema } from "./compositions/Showcase/schema";
import { showcaseDurationInFrames } from "./compositions/Showcase/timing";
import { Template, TEMPLATE_SECONDS } from "./compositions/_Template/Template";
import { Polymate } from "./compositions/Polymate/Polymate";
import { TerraNode } from "./compositions/TerraNode/TerraNode";
import { Collatera } from "./compositions/Collatera/Collatera";
import { Allocra } from "./compositions/Allocra/Allocra";
import { Nightshift } from "./compositions/Nightshift/Nightshift";
import { NightshiftLive } from "./compositions/Nightshift/NightshiftLive";
import { PolymateMinimal } from "./compositions/Polymate/PolymateMinimal";
import { PolymateForum } from "./compositions/Polymate/PolymateForum";
import { PolymateGoldenHour } from "./compositions/Polymate/PolymateGoldenHour";
import { PolymateQuick20 } from "./compositions/Polymate/PolymateQuick20";
import { WachAIFilm } from "./compositions/WachAI/WachAIFilm";
import { WachAILowerThird } from "./compositions/WachAI/WachAILowerThird";
import { BCMPromo } from "./compositions/BCM/BCMPromo";
import { NightshiftNyx, NightshiftNyx20 } from "./compositions/Nightshift/NightshiftNyx";
// @new-composition-imports (scripts/new-composition.mjs inserts above this line)

/**
 * Every <Composition> registered here shows up in Remotion Studio and can be
 * rendered by id:  npx remotion render <id> out/<id>.mp4
 */
export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Showcase"
        component={Showcase}
        schema={showcaseSchema}
        // Keep defaultProps an inline literal: Studio can then save edits made
        // in its sidebar back into this file. width/height/fps here control
        // the output format (see calculateShowcaseMetadata).
        defaultProps={{
          title: "Claudemotion",
          subtitle: "Programmatic motion graphics, written by AI agents",
          accentColor: "#7c5cff",
          bpm: 120,
          musicVolume: 0.8,
          width: 1920,
          height: 1080,
          fps: 30,
        }}
        calculateMetadata={calculateShowcaseMetadata}
        width={VIDEO.width}
        height={VIDEO.height}
        fps={VIDEO.fps}
        durationInFrames={showcaseDurationInFrames(VIDEO.fps)}
      />

      {/* Polymate brand film: format is fixed by the brief (1920x1080, 30 fps,
          exactly 20 s = 600 frames) and must match timeline.json + the audio. */}
      <Composition
        id="Polymate"
        component={Polymate}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={600}
      />

      {/* TerraNode brand film: fixed by the brief (1920x1080, 30 fps, exactly
          20 s = 600 frames); must match its timeline.json + generated audio. */}
      <Composition
        id="TerraNode"
        component={TerraNode}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={600}
      />

      {/* COLLATERA brand film: fixed by the brief (1920x1080, 60 fps, exactly
          30 s = 1,800 frames); must match its timeline.json + generated audio. */}
      <Composition
        id="Collatera"
        component={Collatera}
        width={1920}
        height={1080}
        fps={60}
        durationInFrames={1800}
      />

      {/* ALLOCRA short film: 2K (2560x1440) @ 60 fps, exactly 30 s = 1,800
          frames; must match its timeline.json, vo.json and generated mix. */}
      <Composition
        id="Allocra"
        component={Allocra}
        width={2560}
        height={1440}
        fps={60}
        durationInFrames={1800}
      />

      {/* NIGHTSHIFT motion-graphics teaser: 1920x1080 @ 30 fps, exactly 30 s
          = 900 frames; must match its timeline.json and generated mix. */}
      <Composition
        id="Nightshift"
        component={Nightshift}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={900}
      />

      {/* NIGHTSHIFT "Now live on" announcement: 1920x1080 @ 30 fps, 15 s =
          450 frames; must match live.json and its generated mix. */}
      <Composition
        id="NightshiftLive"
        component={NightshiftLive}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={450}
      />

      {/* POLYMATE minimal product film: 4K (3840x2160) @ 60 fps, exactly
          10 s = 600 frames; must match minimal/minimal.json and its mix. */}
      <Composition
        id="PolymateMinimal"
        component={PolymateMinimal}
        width={3840}
        height={2160}
        fps={60}
        durationInFrames={600}
      />

      {/* POLYMATE "The Forum": one seamless take, 4K (3840x2160) @ 60 fps,
          exactly 30 s = 1,800 frames; must match forum/forum.json. */}
      <Composition
        id="PolymateForum"
        component={PolymateForum}
        width={3840}
        height={2160}
        fps={60}
        durationInFrames={1800}
      />

      {/* POLYMATE "The Golden Hour": one painterly take, 4K (3840x2160) @ 60 fps,
          exactly 30 s = 1,800 frames; must match golden/golden.json. */}
      <Composition
        id="PolymateGoldenHour"
        component={PolymateGoldenHour}
        width={3840}
        height={2160}
        fps={60}
        durationInFrames={1800}
      />

      {/* BCM super-fast promo: 1920x1080 @ 30 fps, exactly 10 s = 300 frames;
          must match BCM/bcm.json + its generated audio. */}
      <Composition
        id="BCMPromo"
        component={BCMPromo}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={300}
      />

      {/* NIGHTSHIFT × Nyx text interstitial: 1920x1080 @ 30 fps, 10 s, silent
          (cut between screen-recording segments). */}
      <Composition
        id="NightshiftNyx"
        component={NightshiftNyx}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={300}
      />

      {/* NIGHTSHIFT × Nyx, 20 s cut (adds chat demo + controls): 1920x1080 @ 30 fps, silent. */}
      <Composition
        id="NightshiftNyx20"
        component={NightshiftNyx20}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={600}
      />

      {/* POLYMATE 20 s quick edit: 1920x1080 @ 30 fps, silent. */}
      <Composition
        id="PolymateQuick20"
        component={PolymateQuick20}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={600}
      />

      {/* WACHAI motion film: 1920x1080 @ 120 fps, 30 s = 3,600 frames, silent. */}
      <Composition
        id="WachAI"
        component={WachAIFilm}
        width={1920}
        height={1080}
        fps={120}
        durationInFrames={3600}
      />

      {/* WACHAI lower-third (transparent, render as ProRes 4444): 6 s @ 120 fps. */}
      <Composition
        id="WachAILowerThird"
        component={WachAILowerThird}
        width={1920}
        height={1080}
        fps={120}
        durationInFrames={720}
        defaultProps={{ name: "Your Name" }}
      />

      {/* WACHAI vertical (portrait) cut of the same film: 1080x1920 @ 120 fps, 30 s. */}
      <Composition
        id="WachAIVertical"
        component={WachAIFilm}
        width={1080}
        height={1920}
        fps={120}
        durationInFrames={3600}
      />

      {/* WACHAI lower-third, portrait: 1080x1920 @ 120 fps, 6 s, transparent. */}
      <Composition
        id="WachAILowerThirdVertical"
        component={WachAILowerThird}
        width={1080}
        height={1920}
        fps={120}
        durationInFrames={720}
        defaultProps={{ name: "Your Name" }}
      />

      {/* @new-composition-registrations (scripts/new-composition.mjs inserts above this line) */}

      <Folder name="Templates">
        <Composition
          id="Template"
          component={Template}
          width={VIDEO.width}
          height={VIDEO.height}
          fps={VIDEO.fps}
          durationInFrames={seconds(TEMPLATE_SECONDS, VIDEO.fps)}
        />
      </Folder>
    </>
  );
};
