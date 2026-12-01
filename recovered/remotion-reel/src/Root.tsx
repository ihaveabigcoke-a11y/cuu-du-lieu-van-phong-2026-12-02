import { Composition, Folder } from "remotion";
import { InstagramTextPill } from "./components/InstagramTextPill";
import {
  DenSuaV7Timeline,
  DenSuaV7TimelineSchema,
} from "./compositions/DenSuaV7Timeline";
import {
  DenSuaV8Timeline,
  DenSuaV8TimelineSchema,
} from "./compositions/DenSuaV8Timeline";
import {
  ReelFromEdl,
  calculateReelMetadata,
} from "./compositions/ReelFromEdl";
import { ReelPropsSchema } from "./types/reel";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Reels">
        <Composition
          id="DenSuaV7-Timeline"
          component={DenSuaV7Timeline}
          durationInFrames={453}
          fps={30}
          width={1080}
          height={1920}
          schema={DenSuaV7TimelineSchema}
          defaultProps={{
            pillTheme: "white",
            ctaText: "comment JELLY 🪼",
            bgmFile: "audio/night-jellyfish-lofi.mp3",
            bgmVolume: 0.22,
            showSafeZoneGuides: false,
          }}
        />

        <Composition
          id="DenSuaV7-EDL"
          component={ReelFromEdl}
          durationInFrames={453}
          fps={30}
          width={1080}
          height={1920}
          schema={ReelPropsSchema}
          calculateMetadata={calculateReelMetadata}
          defaultProps={{
            projectName: "Den sua v7b - Meo bi thoi mien",
            pillTheme: "white",
            captions: [],
            ctaText: "comment JELLY 🪼",
            ctaStartSeconds: 11.3,
            ctaDurationSeconds: 3.8,
            bgmFile: "audio/night-jellyfish-lofi.mp3",
            bgmVolume: 0.22,
            bgmStartSeconds: 2.7,
            bgmFadeInSeconds: 0.6,
            bgmFadeOutSeconds: 0.8,
            showSafeZoneGuides: false,
            shots: [
              {
                id: "S1",
                clipFile: "clips/S1.mp4",
                trimStartSeconds: 0,
                durationSeconds: 1.2,
                overlayText: "what's he staring at",
                textPosition: "upper",
                clipVolume: 1,
                note: "Can mat Mochi dung hinh nhin cham cham, phong toi",
              },
              {
                id: "S2",
                clipFile: "clips/S2.mp4",
                trimStartSeconds: 1.0,
                durationSeconds: 1.5,
                overlayText: "he ignored me",
                textPosition: "upper",
                clipVolume: 1,
                note: "Mia bung tay vo goi goi, Mochi khong quay dau",
              },
              {
                id: "S3",
                clipFile: "clips/S3.mp4",
                trimStartSeconds: 0.5,
                durationSeconds: 1.5,
                overlayText: "the jellyfish lamp",
                textPosition: "upper",
                clipVolume: 1,
                note: "Thap sau dau meo nhin ra ban: lo den sua sang",
              },
              {
                id: "S4",
                clipFile: "clips/S4.mp4",
                trimStartSeconds: 1.5,
                durationSeconds: 2.0,
                overlayText: "fresh out the box",
                textPosition: "upper",
                clipVolume: 1,
                note: "Mia cam den vua lay khoi hop carton nau tron",
              },
              {
                id: "S5",
                clipFile: "clips/S5.mp4",
                trimStartSeconds: 0,
                durationSeconds: 1.8,
                overlayText: "no tank to clean",
                textPosition: "upper",
                clipVolume: 1,
                note: "Can den: mot con sua co bop troi len",
              },
              {
                id: "S6",
                clipFile: "clips/S6.mp4",
                trimStartSeconds: 2.5,
                durationSeconds: 1.8,
                overlayText: "",
                textPosition: "upper",
                clipVolume: 1,
                note: "Toan den: 2 sua luot qua nhau trong phong toi",
              },
              {
                id: "S7",
                clipFile: "clips/S7.mp4",
                trimStartSeconds: 1.2,
                durationSeconds: 1.5,
                overlayText: "hypnotized",
                textPosition: "upper",
                clipVolume: 1,
                note: "Cuc can mat Mochi: bong sua phan chieu trong mat",
              },
              {
                id: "S8",
                clipFile: "clips/S8.mp4",
                trimStartSeconds: 2.0,
                durationSeconds: 1.8,
                overlayText: "",
                textPosition: "upper",
                clipVolume: 1,
                note: "Mia nam nghieng canh Mochi cung xem sua",
              },
              {
                id: "S10",
                clipFile: "clips/S10.mp4",
                trimStartSeconds: 3.0,
                durationSeconds: 2.0,
                overlayText: "gift idea: solved",
                textPosition: "upper",
                clipVolume: 1,
                note: "Den ben hop buoc ruy bang do, duoi meo o mep khung",
              },
            ],
          }}
        />

        <Composition
          id="DenSuaV8-Timeline"
          component={DenSuaV8Timeline}
          durationInFrames={441}
          fps={30}
          width={1080}
          height={1920}
          schema={DenSuaV8TimelineSchema}
          defaultProps={{
            pillTheme: "white",
            ctaText: "comment JELLY 🪼",
            bgmFile: "audio/night-jellyfish-lofi.mp3",
            bgmVolume: 0.22,
            showSafeZoneGuides: false,
          }}
        />

        <Composition
          id="DenSuaV8-EDL"
          component={ReelFromEdl}
          durationInFrames={441}
          fps={30}
          width={1080}
          height={1920}
          schema={ReelPropsSchema}
          calculateMetadata={calculateReelMetadata}
          defaultProps={{
            projectName: "Den sua v8 - Meo bo qua do an vat",
            pillTheme: "white",
            captions: [],
            ctaText: "comment JELLY 🪼",
            ctaStartSeconds: 10.5,
            ctaDurationSeconds: 4.2,
            bgmFile: "audio/night-jellyfish-lofi.mp3",
            bgmVolume: 0.22,
            bgmStartSeconds: 2.7,
            bgmFadeInSeconds: 0.6,
            bgmFadeOutSeconds: 0.8,
            showSafeZoneGuides: false,
            shots: [
              {
                id: "S1",
                clipFile: "clips/S1.mp4",
                trimStartSeconds: 0,
                durationSeconds: 1.2,
                overlayText: "what's he staring at",
                textPosition: "upper",
                clipVolume: 1,
                note: "Can mat Mochi dung hinh nhin cham cham, phong toi",
              },
              {
                id: "S2",
                clipFile: "clips/S2.mp4",
                trimStartSeconds: 1.0,
                durationSeconds: 1.5,
                overlayText: "he ignored me",
                textPosition: "upper",
                clipVolume: 1,
                note: "Mia bung tay vo goi goi, Mochi khong quay dau",
              },
              {
                id: "S3",
                clipFile: "clips/S3.mp4",
                trimStartSeconds: 0.5,
                durationSeconds: 1.5,
                overlayText: "the jellyfish lamp",
                textPosition: "upper",
                clipVolume: 1,
                note: "Thap sau dau meo nhin ra ban: lo den sua sang",
              },
              {
                id: "S4",
                clipFile: "",
                trimStartSeconds: 0,
                durationSeconds: 1.5,
                overlayText: "flip one switch",
                textPosition: "upper",
                clipVolume: 1,
                note: "Drop Meosu v8 clip into public/clips/S4-v8.mp4 (POV switch on)",
              },
              {
                id: "S5",
                clipFile: "clips/S5.mp4",
                trimStartSeconds: 0,
                durationSeconds: 1.8,
                overlayText: "no tank to clean",
                textPosition: "upper",
                clipVolume: 1,
                note: "Can den: mot con sua co bop troi len",
              },
              {
                id: "S6",
                clipFile: "clips/S6.mp4",
                trimStartSeconds: 2.5,
                durationSeconds: 1.8,
                overlayText: "",
                textPosition: "upper",
                clipVolume: 1,
                note: "Toan den: 2 sua luot qua nhau trong phong toi",
              },
              {
                id: "S7",
                clipFile: "",
                trimStartSeconds: 0,
                durationSeconds: 1.6,
                overlayText: "ignored the treat",
                textPosition: "upper",
                clipVolume: 1,
                note: "Drop Meosu v8 clip into public/clips/S7-v8.mp4 (ignores orange treat)",
              },
              {
                id: "S8",
                clipFile: "clips/S8.mp4",
                trimStartSeconds: 2.0,
                durationSeconds: 1.8,
                overlayText: "",
                textPosition: "upper",
                clipVolume: 1,
                note: "Mia nam nghieng canh Mochi cung xem sua",
              },
              {
                id: "S10",
                clipFile: "clips/S10.mp4",
                trimStartSeconds: 3.0,
                durationSeconds: 2.0,
                overlayText: "gift idea: solved",
                textPosition: "upper",
                clipVolume: 1,
                note: "Den ben hop buoc ruy bang do, duoi meo o mep khung",
              },
            ],
          }}
        />

        <Composition
          id="ProductReel-Template"
          component={ReelFromEdl}
          durationInFrames={450}
          fps={30}
          width={1080}
          height={1920}
          schema={ReelPropsSchema}
          calculateMetadata={calculateReelMetadata}
          defaultProps={{
            projectName: "Product Reel Template",
            pillTheme: "white",
            ctaText: "",
            ctaStartSeconds: 0,
            ctaDurationSeconds: 0,
            bgmFile: "audio/night-jellyfish-lofi.mp3",
            bgmVolume: 0.45,
            bgmStartSeconds: 0,
            bgmFadeInSeconds: 0.4,
            bgmFadeOutSeconds: 0.8,
            showSafeZoneGuides: false,
            shots: [
              {
                id: "S1",
                clipFile: "",
                trimStartSeconds: 0,
                durationSeconds: 2.5,
                overlayText: "",
                textPosition: "upper",
                clipVolume: 1,
                note: "S1 Hook 0.5s: cảnh tối / sự cố gây tò mò ngay khung hình đầu",
              },
              {
                id: "S2",
                clipFile: "",
                trimStartSeconds: 0,
                durationSeconds: 2.5,
                overlayText: "",
                textPosition: "upper",
                clipVolume: 1,
                note: "S2 Phản ứng: mèo hoặc người phản ứng tự nhiên trước cảnh mở đầu",
              },
              {
                id: "S3",
                clipFile: "",
                trimStartSeconds: 0,
                durationSeconds: 2.5,
                overlayText: "",
                textPosition: "upper",
                clipVolume: 1,
                note: "S3 Cận sản phẩm: quay gần có tay cầm/đặt cạnh để so kích cỡ thật",
              },
              {
                id: "S4",
                clipFile: "",
                trimStartSeconds: 0,
                durationSeconds: 2.5,
                overlayText: "",
                textPosition: "upper",
                clipVolume: 1,
                note: "S4 Dùng thật trong nhà Mỹ: bối cảnh phòng khách / bàn ngủ tự nhiên",
              },
              {
                id: "S5",
                clipFile: "",
                trimStartSeconds: 0,
                durationSeconds: 2.5,
                overlayText: "",
                textPosition: "upper",
                clipVolume: 1,
                note: "S5 Thao tác / chi tiết USP: bấm nút, đổi màu, hiệu ứng nổi bật",
              },
              {
                id: "S6",
                clipFile: "",
                trimStartSeconds: 0,
                durationSeconds: 2.5,
                overlayText: "",
                textPosition: "upper",
                clipVolume: 1,
                note: "S6 Toàn cảnh đặt giữa bàn + kết: gọn gàng, chừa khoảng đặt CTA",
              },
            ],
            captions: [
              {
                id: "Hook",
                text: "my cat hasn't moved in 20 min",
                startSeconds: 0,
                durationSeconds: 2.5,
                position: "upper",
                isCta: false,
              },
              {
                id: "Reveal",
                text: "this is why",
                startSeconds: 2.5,
                durationSeconds: 3.0,
                position: "upper",
                isCta: false,
              },
              {
                id: "Specs",
                text: "USB · 7 colors · 12 in",
                startSeconds: 5.5,
                durationSeconds: 5.5,
                position: "upper",
                isCta: false,
              },
              {
                id: "CTA",
                text: "comment KEYWORD",
                startSeconds: 11.0,
                durationSeconds: 4.0,
                position: "lower",
                isCta: true,
              },
            ],
          }}
        />

        <Composition
          id="GoKeoV1-Template"
          component={ReelFromEdl}
          durationInFrames={450}
          fps={30}
          width={1080}
          height={1920}
          schema={ReelPropsSchema}
          calculateMetadata={calculateReelMetadata}
          defaultProps={{
            projectName: "Go keo v1 - 4pc Small Leaf Acacia",
            pillTheme: "white",
            ctaText: "",
            ctaStartSeconds: 0,
            ctaDurationSeconds: 0,
            bgmFile: "audio/night-jellyfish-lofi.mp3",
            bgmVolume: 0.45,
            bgmStartSeconds: 0,
            bgmFadeInSeconds: 0.4,
            bgmFadeOutSeconds: 0.8,
            showSafeZoneGuides: false,
            shots: [
              {
                id: "S1",
                clipFile: "",
                trimStartSeconds: 0,
                durationSeconds: 1.5,
                overlayText: "",
                textPosition: "upper",
                clipVolume: 1,
                note: "Hook: lat/be xeng go cu bong son bong & nut duong keo, nem thung rac",
              },
              {
                id: "S2",
                clipFile: "",
                trimStartSeconds: 0,
                durationSeconds: 1.7,
                overlayText: "",
                textPosition: "upper",
                clipVolume: 1,
                note: "Mo hop kraft nau tron + flat-lay tu tren xuong du 4 mon go keo nguyen khoi",
              },
              {
                id: "S3",
                clipFile: "",
                trimStartSeconds: 0,
                durationSeconds: 2.0,
                overlayText: "",
                textPosition: "upper",
                clipVolume: 1,
                note: "Macro 2 giot nuoc dong tron truot khoi mat go ly dau khong son PU",
              },
              {
                id: "S4",
                clipFile: "",
                trimStartSeconds: 0,
                durationSeconds: 1.8,
                overlayText: "",
                textPosition: "upper",
                clipVolume: 1,
                note: "Chao chong dinh nong: xeng phang lat trung/ca hoi, khong tray chao",
              },
              {
                id: "S5",
                clipFile: "",
                trimStartSeconds: 0,
                durationSeconds: 1.8,
                overlayText: "",
                textPosition: "upper",
                clipVolume: 1,
                note: "Goc nghieng 35 do: xeng vat (wok spatula) dao rau cu xeo trong chao sau",
              },
              {
                id: "S6",
                clipFile: "",
                trimStartSeconds: 0,
                durationSeconds: 1.8,
                overlayText: "",
                textPosition: "upper",
                clipVolume: 1,
                note: "Noi nuoc soi: thia ranh (slotted spoon) vot mi/rau rao nuoc",
              },
              {
                id: "S7",
                clipFile: "",
                trimStartSeconds: 0,
                durationSeconds: 2.0,
                overlayText: "",
                textPosition: "upper",
                clipVolume: 1,
                note: "Muoi sau (deep ladle) muc canh nong vao bat cho bua toi gia dinh My",
              },
              {
                id: "S8",
                clipFile: "",
                trimStartSeconds: 0,
                durationSeconds: 2.4,
                overlayText: "",
                textPosition: "upper",
                clipVolume: 1,
                note: "Toan canh bua toi am cung, ca 4 mon go keo gon canh bep + CTA",
              },
            ],
            captions: [
              {
                id: "Hook",
                text: "peeling wood? toss it",
                startSeconds: 0,
                durationSeconds: 2.5,
                position: "upper",
                isCta: false,
              },
              {
                id: "Proof",
                text: "1-pc acacia · no PU",
                startSeconds: 2.5,
                durationSeconds: 3.0,
                position: "upper",
                isCta: false,
              },
              {
                id: "Demo",
                text: "4 tools · every meal",
                startSeconds: 5.5,
                durationSeconds: 5.5,
                position: "upper",
                isCta: false,
              },
              {
                id: "CTA",
                text: "comment WOOD",
                startSeconds: 11.0,
                durationSeconds: 4.0,
                position: "lower",
                isCta: true,
              },
            ],
          }}
        />
      </Folder>

      <Folder name="Components">
        <Composition
          id="InstagramTextPill"
          component={InstagramTextPill}
          durationInFrames={60}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{
            children: "what's he staring at",
            position: "upper",
            theme: "white",
          }}
        />
      </Folder>
    </>
  );
};
