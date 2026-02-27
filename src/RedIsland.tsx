import React from "react";
import {
    AbsoluteFill,
    Img,
    interpolate,
    spring,
    useCurrentFrame,
    useVideoConfig,
} from "remotion";

export const RedIsland: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    // Animations timings
    const bgScale = interpolate(frame, [0, 150], [1, 1.1]);

    const cloudProgress = spring({
        frame: frame - 5,
        fps,
        config: { damping: 12 },
    });

    const ribbonProgress = spring({
        frame: frame - 15,
        fps,
        config: { damping: 14 },
    });

    const badgeProgress = spring({
        frame: frame - 25,
        fps,
        config: { damping: 10 },
    });
    const badgeRotate = interpolate(badgeProgress, [0, 1], [-45, 15]);

    const rockProgress = spring({
        frame: frame - 10,
        fps,
        config: { damping: 16 },
    });

    const buttonProgress = spring({
        frame: frame - 35,
        fps,
        config: { damping: 14 },
    });
    const buttonY = interpolate(buttonProgress, [0, 1], [50, 0]);

    return (
        <AbsoluteFill style={{ backgroundColor: "#ff7e5f" }}>
            {/* Background  */}
            <AbsoluteFill style={{ transform: `scale(${bgScale})` }}>
                <Img
                    src="https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?ixlib=rb-4.0.3&auto=format&fit=crop&w=1080&q=80"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                {/* Color overlay to enhance sunset feel */}
                <div
                    style={{
                        position: "absolute",
                        inset: 0,
                        background:
                            "linear-gradient(to bottom, rgba(0,0,50,0.1) 0%, rgba(255,100,50,0.4) 50%, rgba(50,10,0,0.6) 100%)",
                    }}
                />
            </AbsoluteFill>

            {/* Main Island Rock Cutout (Placeholder with white border effect) */}
            <AbsoluteFill
                style={{ alignItems: "center", justifyContent: "center", top: "10%" }}
            >
                <div
                    style={{
                        transform: `translateY(${interpolate(rockProgress, [0, 1], [100, 0])}px) scale(${rockProgress})`,
                        opacity: rockProgress,
                        position: "relative",
                        // Mimic the white cutout using drop-shadow
                        filter: "drop-shadow(6px 6px 0px white) drop-shadow(-6px -6px 0px white) drop-shadow(6px -6px 0px white) drop-shadow(-6px 6px 0px white)",
                    }}
                >
                    <Img
                        src="https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                        style={{
                            width: 900,
                            height: 600,
                            objectFit: "cover",
                            clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)", // Triangle mountain shape
                        }}
                    />
                    {/* Base for mountain to make it look grounded */}
                    <div style={{
                        position: "absolute",
                        bottom: -5,
                        left: "-10%",
                        width: "120%",
                        height: 30,
                        backgroundColor: "#422",
                        borderRadius: "50%",
                        zIndex: -1
                    }}></div>
                </div>
            </AbsoluteFill>

            {/* Cloud Title Container */}
            <AbsoluteFill style={{ alignItems: "center", top: 120 }}>
                <div
                    style={{
                        position: "relative",
                        transform: `scale(${cloudProgress})`,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                    }}
                >
                    {/* Cloud Background Construction */}
                    <div
                        style={{
                            position: "absolute",
                            background: "white",
                            borderRadius: "100px",
                            width: "110%",
                            height: "130%",
                            top: "-15%",
                            left: "-5%",
                            boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
                            zIndex: 0,
                        }}
                    />
                    <div
                        style={{
                            position: "absolute",
                            background: "white",
                            borderRadius: "50%",
                            width: "220px",
                            height: "220px",
                            top: "-80%",
                            left: "15%",
                            zIndex: 0,
                        }}
                    />
                    <div
                        style={{
                            position: "absolute",
                            background: "white",
                            borderRadius: "50%",
                            width: "280px",
                            height: "280px",
                            top: "-100%",
                            right: "10%",
                            zIndex: 0,
                        }}
                    />

                    {/* Text Content */}
                    <div
                        style={{ position: "relative", zIndex: 1, textAlign: "center" }}
                    >
                        <h1
                            style={{
                                fontFamily: "Arial Black, Impact, sans-serif",
                                fontSize: 85,
                                color: "#0066cc",
                                margin: 0,
                                lineHeight: 1,
                                letterSpacing: 2,
                            }}
                        >
                            EXPLORE
                        </h1>
                        <h1
                            style={{
                                fontFamily: "Arial Black, Impact, sans-serif",
                                fontSize: 95,
                                color: "#0066cc",
                                margin: 0,
                                lineHeight: 1,
                                letterSpacing: 2,
                            }}
                        >
                            RED ISLAND
                        </h1>
                    </div>

                    {/* Ribbon */}
                    <div
                        style={{
                            position: "absolute",
                            bottom: -90,
                            zIndex: 2,
                            transform: `translateY(${interpolate(ribbonProgress, [0, 1], [-80, 0])}px) scale(${ribbonProgress})`,
                            backgroundColor: "#0066cc",
                            padding: "15px 50px",
                            borderRadius: "8px",
                            border: "6px solid white",
                            boxShadow: "0 8px 15px rgba(0,0,0,0.3)",
                        }}
                    >
                        {/* Ribbon sides */}
                        <div
                            style={{
                                position: "absolute",
                                left: -40,
                                top: 20,
                                borderRight: "40px solid #004499",
                                borderTop: "20px solid transparent",
                                borderBottom: "20px solid transparent",
                                zIndex: -1,
                            }}
                        />
                        <div
                            style={{
                                position: "absolute",
                                right: -40,
                                top: 20,
                                borderLeft: "40px solid #004499",
                                borderTop: "20px solid transparent",
                                borderBottom: "20px solid transparent",
                                zIndex: -1,
                            }}
                        />

                        <h2
                            style={{
                                color: "white",
                                margin: 0,
                                fontSize: 42,
                                fontFamily: "Arial, sans-serif",
                                fontWeight: "bold",
                            }}
                        >
                            1 Day Trip
                        </h2>
                    </div>
                </div>
            </AbsoluteFill>

            {/* Price Badge Sticker */}
            <AbsoluteFill
                style={{
                    alignItems: "flex-end",
                    justifyContent: "flex-start",
                    padding: "200px 80px",
                }}
            >
                <div
                    style={{
                        width: 260,
                        height: 260,
                        backgroundColor: "#FFD700", // Yellow gold
                        borderRadius: "50% 50% 50% 10%", // Folded corner trick
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        alignItems: "center",
                        transform: `scale(${badgeProgress}) rotate(${badgeRotate}deg)`,
                        boxShadow:
                            "0 15px 30px rgba(0,0,0,0.3), inset -15px -15px 25px rgba(255,140,0,0.4)",
                        border: "8px solid white",
                    }}
                >
                    <span
                        style={{
                            fontSize: 38,
                            fontWeight: "bold",
                            color: "#222",
                            marginBottom: -10,
                            fontFamily: "Arial, sans-serif",
                        }}
                    >
                        Mulai
                    </span>
                    <span
                        style={{
                            fontSize: 64,
                            fontWeight: "900",
                            color: "#222",
                            fontFamily: "Arial Black, sans-serif",
                        }}
                    >
                        200rb
                    </span>
                </div>
            </AbsoluteFill>

            {/* Booking Button */}
            <AbsoluteFill
                style={{
                    alignItems: "center",
                    justifyContent: "flex-end",
                    paddingBottom: 100,
                }}
            >
                <div
                    style={{
                        transform: `translateY(${buttonY}px)`,
                        opacity: buttonProgress,
                    }}
                >
                    <button
                        style={{
                            background: "transparent",
                            border: "6px solid white",
                            borderRadius: "50px",
                            padding: "20px 70px",
                            fontSize: 42,
                            fontWeight: "bold",
                            color: "white",
                            fontFamily: "Arial, sans-serif",
                            cursor: "pointer",
                            backdropFilter: "blur(5px)", // Glassmorphism effect
                            backgroundColor: "rgba(0,0,0,0.3)",
                            boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
                        }}
                    >
                        BOOKING NOW
                    </button>
                </div>
            </AbsoluteFill>
        </AbsoluteFill>
    );
};
