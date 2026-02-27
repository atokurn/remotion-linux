import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";

const barData = [
  {
    year: "2019",
    percentage: 50,
    dataNumber: "01",
    title: "TITLE HERE",
    description:
      "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut",
    color: "#4CAF50",
    yearColor: "#4CAF50",
    icon: "home",
  },
  {
    year: "2020",
    percentage: 80,
    dataNumber: "02",
    title: "TITLE HERE",
    description:
      "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut",
    color: "#2196F3",
    yearColor: "#2196F3",
    icon: "gear",
  },
  {
    year: "2021",
    percentage: 60,
    dataNumber: "03",
    title: "TITLE HERE",
    description:
      "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut",
    color: "#1565C0",
    yearColor: "#1565C0",
    icon: "chat",
  },
  {
    year: "2022",
    percentage: 75,
    dataNumber: "04",
    title: "TITLE HERE",
    description:
      "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut",
    color: "#8BC34A",
    yearColor: "#8BC34A",
    icon: "briefcase",
  },
  {
    year: "2023",
    percentage: 45,
    dataNumber: "05",
    title: "TITLE HERE",
    description:
      "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut",
    color: "#E91E63",
    yearColor: "#E91E63",
    icon: "bulb",
  },
];

const IconSVG: React.FC<{ icon: string }> = ({ icon }) => {
  const style: React.CSSProperties = {
    width: 36,
    height: 36,
    fill: "white",
  };

  switch (icon) {
    case "home":
      return (
        <svg viewBox="0 0 24 24" style={style}>
          <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
        </svg>
      );
    case "gear":
      return (
        <svg viewBox="0 0 24 24" style={style}>
          <path d="M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61 l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41 h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87 C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.07,0.94l-2.03,1.58 c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54 c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96 c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6 s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z" />
        </svg>
      );
    case "chat":
      return (
        <svg viewBox="0 0 24 24" style={style}>
          <path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z" />
        </svg>
      );
    case "briefcase":
      return (
        <svg viewBox="0 0 24 24" style={style}>
          <path d="M20 7h-4V5c0-1.1-.9-2-2-2h-4c-1.1 0-2 .9-2 2v2H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V9c0-1.1-.9-2-2-2zm-6 0h-4V5h4v2z" />
        </svg>
      );
    case "bulb":
      return (
        <svg viewBox="0 0 24 24" style={style}>
          <path d="M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7z" />
        </svg>
      );
    default:
      return null;
  }
};

// ---- Animation Constants ----
const HEADER_DURATION = 15;
const BAR_STAGGER = 10;
const BAR_BASE_DELAY = 20;
const LABEL_EXTRA_DELAY = 12;

export const MyComposition: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const maxBarHeight = 340;

  // Header animation
  const headerProgress = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 80 },
    durationInFrames: HEADER_DURATION,
  });
  const headerOpacity = interpolate(headerProgress, [0, 1], [0, 1]);
  const headerY = interpolate(headerProgress, [0, 1], [-30, 0]);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "linear-gradient(180deg, #e8e8e8 0%, #f5f5f5 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        padding: 30,
      }}
    >
      {/* Header */}
      <div
        style={{
          textAlign: "center",
          marginBottom: 20,
          opacity: headerOpacity,
          transform: `translateY(${headerY}px)`,
        }}
      >
        {/* Mini bars icon */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-end",
            gap: 3,
            marginBottom: 6,
          }}
        >
          {[16, 22, 28].map((h, i) => {
            const miniBarProgress = spring({
              frame: frame - (5 + i * 3),
              fps,
              config: { damping: 12, stiffness: 100 },
            });
            return (
              <div
                key={i}
                style={{
                  width: 8,
                  height: h * miniBarProgress,
                  backgroundColor: ["#FF9800", "#E91E63", "#2196F3"][i],
                  borderRadius: 2,
                }}
              />
            );
          })}
        </div>
        <h1
          style={{
            fontSize: 22,
            fontWeight: 800,
            color: "#333",
            margin: 0,
            letterSpacing: 3,
          }}
        >
          BAR GRAPH
        </h1>
        <p
          style={{
            fontSize: 11,
            color: "#666",
            margin: "2px 0 0 0",
            letterSpacing: 4,
            fontWeight: 500,
          }}
        >
          INFOGRAPHIC
        </p>
        <p
          style={{
            fontSize: 8,
            color: "#999",
            margin: "4px 0 0 0",
            maxWidth: 280,
            lineHeight: 1.4,
          }}
        >
          Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam
          nonummy
        </p>
      </div>

      {/* Chart Area */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          gap: 14,
          marginBottom: 12,
        }}
      >
        {barData.map((item, index) => {
          const barDelay = BAR_BASE_DELAY + index * BAR_STAGGER;

          // Year tab animation - drops in from above
          const yearProgress = spring({
            frame: frame - barDelay,
            fps,
            config: { damping: 14, stiffness: 120 },
          });
          const yearOpacity = interpolate(yearProgress, [0, 1], [0, 1]);
          const yearY = interpolate(yearProgress, [0, 1], [-25, 0]);

          // Bar grow animation - grows from bottom
          const barGrowProgress = spring({
            frame: frame - (barDelay + 5),
            fps,
            config: { damping: 20, stiffness: 60 },
            durationInFrames: 40,
          });

          // Percentage label - fades in after bar reaches its height
          const percentDelay = barDelay + LABEL_EXTRA_DELAY;
          const percentProgress = spring({
            frame: frame - percentDelay,
            fps,
            config: { damping: 15, stiffness: 100 },
          });

          // Icon pop animation
          const iconDelay = barDelay + LABEL_EXTRA_DELAY + 4;
          const iconProgress = spring({
            frame: frame - iconDelay,
            fps,
            config: { damping: 10, stiffness: 150 },
          });
          const iconScale = interpolate(iconProgress, [0, 1], [0, 1]);

          // Data box slide up
          const dataBoxDelay = barDelay + LABEL_EXTRA_DELAY + 8;
          const dataBoxProgress = spring({
            frame: frame - dataBoxDelay,
            fps,
            config: { damping: 14, stiffness: 100 },
          });
          const dataBoxY = interpolate(dataBoxProgress, [0, 1], [20, 0]);

          // Title & description
          const textDelay = barDelay + LABEL_EXTRA_DELAY + 12;
          const textProgress = spring({
            frame: frame - textDelay,
            fps,
            config: { damping: 15, stiffness: 80 },
          });
          const textOpacity = interpolate(textProgress, [0, 1], [0, 1]);
          const textY = interpolate(textProgress, [0, 1], [10, 0]);

          const barHeight = (item.percentage / 100) * maxBarHeight;
          const currentBarHeight = barHeight * barGrowProgress;
          const currentEmptyHeight = maxBarHeight - currentBarHeight;

          return (
            <div
              key={index}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                width: 140,
              }}
            >
              {/* Year Tab */}
              <div
                style={{
                  backgroundColor: "white",
                  borderRadius: 6,
                  padding: "6px 16px",
                  marginBottom: 8,
                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                  position: "relative",
                  width: "100%",
                  textAlign: "center",
                  opacity: yearOpacity,
                  transform: `translateY(${yearY}px)`,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: 5,
                    backgroundColor: item.yearColor,
                    borderRadius: "6px 0 0 6px",
                  }}
                />
                <span
                  style={{
                    fontSize: 20,
                    fontWeight: 800,
                    color: item.yearColor,
                  }}
                >
                  {item.year}
                </span>
              </div>

              {/* Bar */}
              <div
                style={{
                  width: "100%",
                  height: maxBarHeight,
                  borderRadius: 6,
                  overflow: "hidden",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-end",
                  position: "relative",
                }}
              >
                {/* Empty (gray) portion */}
                <div
                  style={{
                    height: currentEmptyHeight,
                    backgroundColor: "#d9d9d9",
                    position: "relative",
                    transition: "height 0.1s",
                  }}
                >
                  {/* Percentage label */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: 8,
                      left: "50%",
                      transform: `translateX(-50%) scale(${interpolate(percentProgress, [0, 1], [0.5, 1])})`,
                      fontSize: 16,
                      fontWeight: 700,
                      color: "#555",
                      opacity: interpolate(percentProgress, [0, 1], [0, 1]),
                    }}
                  >
                    {Math.round(item.percentage * barGrowProgress)}%
                  </div>
                </div>

                {/* Colored portion */}
                <div
                  style={{
                    height: currentBarHeight,
                    backgroundColor: item.color,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "flex-end",
                    padding: "10px 0",
                    position: "relative",
                  }}
                >
                  {/* Icon Circle */}
                  <div
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: "50%",
                      border: "3px solid rgba(255,255,255,0.5)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: 8,
                      transform: `scale(${iconScale})`,
                      opacity: iconProgress,
                    }}
                  >
                    <IconSVG icon={item.icon} />
                  </div>

                  {/* Data Box */}
                  <div
                    style={{
                      backgroundColor: "rgba(255,255,255,0.25)",
                      borderRadius: 12,
                      padding: "4px 8px",
                      border: "2px solid rgba(255,255,255,0.6)",
                      textAlign: "center",
                      width: 80,
                      opacity: dataBoxProgress,
                      transform: `translateY(${dataBoxY}px)`,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 9,
                        color: "white",
                        fontWeight: 600,
                        letterSpacing: 2,
                      }}
                    >
                      DATA
                    </div>
                    <div
                      style={{
                        fontSize: 28,
                        fontWeight: 800,
                        color: "white",
                        lineHeight: 1,
                      }}
                    >
                      {item.dataNumber}
                    </div>
                  </div>
                </div>
              </div>

              {/* Title */}
              <h3
                style={{
                  fontSize: 12,
                  fontWeight: 800,
                  color: item.color,
                  marginTop: 10,
                  marginBottom: 4,
                  letterSpacing: 1,
                  opacity: textOpacity,
                  transform: `translateY(${textY}px)`,
                }}
              >
                {item.title}
              </h3>

              {/* Description */}
              <p
                style={{
                  fontSize: 7,
                  color: "#888",
                  textAlign: "center",
                  lineHeight: 1.5,
                  margin: 0,
                  padding: "0 4px",
                  opacity: textOpacity,
                  transform: `translateY(${textY}px)`,
                }}
              >
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
