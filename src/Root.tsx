import React from "react";
import { Composition, Still } from "remotion";
import { TraceReel } from "./trace/TraceReel";
import { TraceCover } from "./trace/TraceCover";
import { TFPS, TH, TTOTAL, TW } from "./trace/theme";
import { HopkeyReel } from "./hopkey/HopkeyReel";
import { HopkeyCover } from "./hopkey/HopkeyCover";
import { HFPS, HH, HTOTAL, HW } from "./hopkey/theme";
import { AiNewsReel } from "./ainews/AiNewsReel";
import { AiNewsCover } from "./ainews/AiNewsCover";
import { NFPS, NH, NTOTAL, NW } from "./ainews/theme";
import { TejaModelReel } from "./tejamodel/TejaModelReel";
import { TejaModelCover } from "./tejamodel/TejaModelCover";
import { MFPS, MH, MTOTAL, MW } from "./tejamodel/theme";
import { GlitchRoomReel } from "./glitchroom/GlitchRoomReel";
import { GlitchRoomCover } from "./glitchroom/GlitchRoomCover";
import { GFPS, GH, GTOTAL, GW } from "./glitchroom/theme";
import { TypecraftReel } from "./typecraft/TypecraftReel";
import { TypecraftCover } from "./typecraft/TypecraftCover";
import { CFPS, CH, CTOTAL, CW } from "./typecraft/theme";

export const Root: React.FC = () => (
  <>
    <Composition
      id="TypecraftReel"
      component={TypecraftReel}
      durationInFrames={CTOTAL}
      fps={CFPS}
      width={CW}
      height={CH}
      defaultProps={{
        voiceover: "audio/typecraft_vo.mp3",
        music: "audio/typecraft_music.wav",
        voVolume: 1,
        musicVolume: 0.24,
      }}
    />
    <Still id="TypecraftCover" component={TypecraftCover} width={CW} height={CH} />
    <Composition
      id="GlitchRoomReel"
      component={GlitchRoomReel}
      durationInFrames={GTOTAL}
      fps={GFPS}
      width={GW}
      height={GH}
      defaultProps={{
        voiceover: "audio/glitchroom_vo.mp3",
        music: "audio/glitchroom_music.wav",
        voVolume: 1,
        musicVolume: 0.24,
      }}
    />
    <Still id="GlitchRoomCover" component={GlitchRoomCover} width={GW} height={GH} />
    <Composition
      id="TejaModelReel"
      component={TejaModelReel}
      durationInFrames={MTOTAL}
      fps={MFPS}
      width={MW}
      height={MH}
      defaultProps={{
        voiceover: "audio/tejamodel_vo.mp3",
        music: "audio/tejamodel_music.wav",
        voVolume: 1,
        musicVolume: 0.22,
      }}
    />
    <Still id="TejaModelCover" component={TejaModelCover} width={MW} height={MH} />
    <Composition
      id="AiNewsReel"
      component={AiNewsReel}
      durationInFrames={NTOTAL}
      fps={NFPS}
      width={NW}
      height={NH}
      defaultProps={{
        voiceover: "audio/ainews_vo.mp3",
        music: "audio/ainews_music.wav",
        voVolume: 1,
        musicVolume: 0.22,
      }}
    />
    <Still id="AiNewsCover" component={AiNewsCover} width={NW} height={NH} />
    <Composition
      id="TraceReel"
      component={TraceReel}
      durationInFrames={TTOTAL}
      fps={TFPS}
      width={TW}
      height={TH}
      defaultProps={{
        voiceover: "audio/trace_vo.mp3",
        music: "audio/trace_music.wav",
        voVolume: 1,
        musicVolume: 0.24,
      }}
    />
    <Still id="TraceCover" component={TraceCover} width={TW} height={TH} />
    <Composition
      id="HopkeyReel"
      component={HopkeyReel}
      durationInFrames={HTOTAL}
      fps={HFPS}
      width={HW}
      height={HH}
      defaultProps={{
        voiceover: "audio/hopkey_vo.mp3",
        music: "audio/hopkey_music.wav",
        voVolume: 1,
        musicVolume: 0.22,
      }}
    />
    <Still id="HopkeyCover" component={HopkeyCover} width={HW} height={HH} />
  </>
);
