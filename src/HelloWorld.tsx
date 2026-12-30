
import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  Easing,
  spring,
  staticFile,
} from "remotion";

export type HelloWorldProps = {
  readonly titleText: string;
  readonly titleColor: string;
};

// 统一的橙色线性图标
const LineIcon: React.FC<{
  type: "equipment" | "station" | "air" | "water" | "cold";
}> = ({ type }) => {
  const common = {
    fill: "none",
    stroke: "#E87524",
    strokeWidth: 3,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <svg width="100" height="100" viewBox="0 0 100 100">
      {type === "equipment" && (
        <>
          <rect x="18" y="18" width="64" height="64" {...common} />
          <path d="M18 39 H82 M18 61 H82 M39 18 V82 M61 18 V82" {...common} />
        </>
      )}

      {type === "station" && (
        <>
          <path d="M15 80 H85 M22 80 V43 L50 20 L78 43 V80" {...common} />
          <path d="M42 80 V55 H58 V80" {...common} />
          <path d="M50 20 V10" {...common} />
        </>
      )}

      {type === "air" && (
        <>
          <path d="M15 65 H85 V82 H15 Z" {...common} />
          <path d="M25 54 H60 C70 54 76 46 76 37" {...common} />
          <path d="M30 43 H52 M30 32 H62" {...common} />
          <path d="M76 24 V13 M86 30 L94 23 M65 30 L58 23" {...common} />
        </>
      )}

      {type === "water" && (
        <>
          <path d="M50 12 C42 28 23 48 23 63 A27 27 0 0 0 77 63 C77 48 58 28 50 12 Z" {...common} />
          <path d="M38 66 C40 76 48 80 56 79" {...common} />
        </>
      )}

      {type === "cold" && (
        <>
          <path d="M50 12 V88 M17 31 L83 69 M17 69 L83 31" {...common} />
          <path d="M50 12 L42 22 M50 12 L58 22 M50 88 L42 78 M50 88 L58 78" {...common} />
          <path d="M17 31 L30 30 M17 31 L22 43 M83 69 L70 70 M83 69 L78 57" {...common} />
          <path d="M17 69 L30 70 M17 69 L22 57 M83 31 L70 30 M83 31 L78 43" {...common} />
        </>
      )}
    </svg>
  );
};

export const HelloWorld: React.FC<HelloWorldProps> = ({
  titleText,
  titleColor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const orange = "#E87524";
  const dark = "#55565A";
  const gray = "#858585";
  const border = "#EAE5DF";

  // 数字递增
  const deviceCount = Math.round(
    interpolate(frame, [150, 225], [0, 887], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    })
  );

  const stationCount = Math.round(
    interpolate(frame, [170, 245], [0, 21], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    })
  );

  // 顶部横线
  const lineWidth = interpolate(frame, [0, 40], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 主标题
  const titleProgress = spring({
    frame: frame - 35,
    fps,
    config: { damping: 20, stiffness: 80 },
  });

  // 数据卡片
  const card1 = spring({
    frame: frame - 85,
    fps,
    config: { damping: 18, stiffness: 90 },
  });

  const card2 = spring({
    frame: frame - 105,
    fps,
    config: { damping: 18, stiffness: 90 },
  });

  // 动力介质
  const utility1 = spring({
    frame: frame - 270,
    fps,
    config: { damping: 18 },
  });

  const utility2 = spring({
    frame: frame - 285,
    fps,
    config: { damping: 18 },
  });

  const utility3 = spring({
    frame: frame - 300,
    fps,
    config: { damping: 18 },
  });

  // 保障说明
  const descriptionOpacity = interpolate(frame, [350, 385], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 结束淡出
  const fadeOut = interpolate(frame, [570, 600], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cardStyle: React.CSSProperties = {
    flex: 1,
    height: 205,
    backgroundColor: "#FFFFFF",
    border: `1px solid ${border}`,
    borderRadius: 22,
    display: "flex",
    alignItems: "center",
    paddingLeft: 65,
    gap: 45,
    boxSizing: "border-box",
  };

  const utilityStyle: React.CSSProperties = {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  };

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FFFFFF",
        fontFamily: "Microsoft YaHei, Arial, sans-serif",
        color: dark,
        opacity: fadeOut,
      }}
    >

      {/* 动画音效：顶部橙色横线展开 */}
      <Audio
        src={staticFile("audio/01_line_reveal.wav")}
        from={0}
        volume={0.7}
      />

      {/* 动画音效：887套设备数字卡片出现 */}
      <Audio
        src={staticFile("audio/02_number_pop.wav")}
        from={85}
        volume={0.65}
      />

      {/* 动画音效：21座站房数字卡片出现 */}
      <Audio
        src={staticFile("audio/02_number_pop.wav")}
        from={105}
        volume={0.65}
      />

      {/* 动画音效：压缩空气图标出现 */}
      <Audio
        src={staticFile("audio/03_icon_chime.wav")}
        from={270}
        volume={0.65}
      />

      {/* 动画音效：循环水图标出现 */}
      <Audio
        src={staticFile("audio/03_icon_chime.wav")}
        from={285}
        volume={0.65}
      />

      {/* 动画音效：冷冻水图标出现 */}
      <Audio
        src={staticFile("audio/03_icon_chime.wav")}
        from={300}
        volume={0.65}
      />

      {/* 顶部栏目 */}
      <div
        style={{
          position: "absolute",
          top: 38,
          left: 85,
          fontSize: 30,
          fontWeight: 700,
          fontStyle: "italic",
          letterSpacing: 4,
          color: "#777777",
          lineHeight: 1.2,
        }}
      >
        KEY
        <br />
        FIGURES
      </div>

      <div
        style={{
          position: "absolute",
          top: 48,
          right: 100,
          fontSize: 27,
          fontWeight: 700,
          color: orange,
        }}
      >
        长春整车制造部
        <span style={{ color: dark, marginLeft: 8 }}>工厂服务科</span>
      </div>

      {/* 顶部橙色横线 */}
      <div
        style={{
          position: "absolute",
          top: 125,
          left: 0,
          width: `${lineWidth}%`,
          height: 2,
          backgroundColor: orange,
        }}
      />

      {/* 主标题 */}
      <div
        style={{
          position: "absolute",
          top: 175,
          left: 120,
          right: 120,
          textAlign: "center",
          opacity: titleProgress,
          transform: `translateY(${(1 - titleProgress) * 25}px)`,
        }}
      >
        <div
          style={{
            fontSize: 25,
            color: orange,
            letterSpacing: 5,
            marginBottom: 15,
          }}
        >
          全厂动力设施统筹管理与运行保障
        </div>

        <div
          style={{
            fontSize: 37,
            fontWeight: 600,
            color: titleColor || dark,
          }}
        >
          动力保障 · 稳定运行 · 持续供应
        </div>
      </div>

      {/* 核心数据卡片 */}
      <div
        style={{
          position: "absolute",
          top: 330,
          left: 155,
          right: 155,
          display: "flex",
          gap: 75,
        }}
      >
        {/* 887套设备 */}
        <div
          style={{
            ...cardStyle,
            opacity: card1,
            transform: `translateY(${(1 - card1) * 30}px)`,
          }}
        >
          <LineIcon type="equipment" />

          <div>
            <div
              style={{
                fontSize: 92,
                lineHeight: 1.05,
                fontWeight: 500,
                color: dark,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {deviceCount}
            </div>
            <div style={{ fontSize: 31, color: gray }}>
              套设备
            </div>
          </div>
        </div>

        {/* 21座站房 */}
        <div
          style={{
            ...cardStyle,
            opacity: card2,
            transform: `translateY(${(1 - card2) * 30}px)`,
          }}
        >
          <LineIcon type="station" />

          <div>
            <div
              style={{
                fontSize: 92,
                lineHeight: 1.05,
                fontWeight: 500,
                color: dark,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {stationCount}
            </div>
            <div style={{ fontSize: 31, color: gray }}>
              座站房
            </div>
          </div>
        </div>
      </div>

      {/* 三种动力介质 */}
      <div
        style={{
          position: "absolute",
          top: 620,
          left: 160,
          right: 160,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-around",
        }}
      >
        {[
          {
            name: "压缩空气",
            type: "air" as const,
            progress: utility1,
          },
          {
            name: "循环水",
            type: "water" as const,
            progress: utility2,
          },
          {
            name: "冷冻水",
            type: "cold" as const,
            progress: utility3,
          },
        ].map((item) => (
          <div
            key={item.name}
            style={{
              ...utilityStyle,
              opacity: item.progress,
              transform: `translateY(${(1 - item.progress) * 20}px)`,
            }}
          >
            <LineIcon type={item.type} />
            <div
              style={{
                fontSize: 30,
                fontWeight: 600,
                marginTop: 10,
                color: dark,
              }}
            >
              {item.name}
            </div>
          </div>
        ))}
      </div>

      {/* 底部说明 */}
      <div
        style={{
          position: "absolute",
          bottom: 145,
          left: 120,
          right: 120,
          textAlign: "center",
          opacity: descriptionOpacity,
        }}
      >
        <div
          style={{
            fontSize: 30,
            fontWeight: 600,
            color: dark,
          }}
        >
          动力介质昼夜不间断供应
        </div>

        <div
          style={{
            fontSize: 24,
            color: gray,
            marginTop: 16,
          }}
        >
          为全厂生产提供坚实可靠的动力保障
        </div>
      </div>

      {/* 底部细线 */}
      <div
        style={{
          position: "absolute",
          bottom: 100,
          left: 85,
          right: 85,
          height: 1,
          backgroundColor: border,
        }}
      />

      <div
        style={{
          position: "absolute",
          bottom: 65,
          right: 100,
          fontSize: 17,
          color: gray,
        }}
      >
        FACTORY SERVICE DEPARTMENT
      </div>
    </AbsoluteFill>
  );
};
