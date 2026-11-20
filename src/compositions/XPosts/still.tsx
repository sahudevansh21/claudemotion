import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";

/** Still-post host: design canvas (default 1080x1350), fps=1, frame N renders post N+1, scaled to the output width. */
export const PW = 1080;
export const PH = 1350;
export const makeStill = (posts: React.FC[], bg: string, dw = PW, dh = PH): React.FC => () => {
  const f = useCurrentFrame();
  const { width } = useVideoConfig();
  const Post = posts[f];
  return (
    <AbsoluteFill style={{ background: bg }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: dw, height: dh, transform: `scale(${width / dw})`, transformOrigin: "0 0", overflow: "hidden" }}>
        <Post />
      </div>
    </AbsoluteFill>
  );
};
