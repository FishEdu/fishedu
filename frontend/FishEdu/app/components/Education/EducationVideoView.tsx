
import { AppColors } from "@/app/constants/theme";
import { useTheme } from "@/app/hooks/useTheme/useTheme";
import { useLanguage } from "@/app/hooks/useLanguage/useLanguage";
import { getTranslation } from "@/app/utils/translation/getTranslation";
import EducationFeedback from "./EducationFeedback";
import { VideoView, useVideoPlayer } from "expo-video";
import { StyleSheet, View } from "react-native";

export default function EducationVideoView({ url }: { url: string }) {
  const { colors } = useTheme();
  const { language } = useLanguage();
  const styles = createStyles(colors);

  const player = useVideoPlayer(url, videoPlayer => {
    videoPlayer.loop = false;
  });

  return url ? (
    <View style={styles.videoContainer}>
      <VideoView
        contentFit="contain"
        fullscreenOptions={{ enable: true }}
        nativeControls
        player={player}
        style={styles.video}
      />
    </View>
  ) : (
    <EducationFeedback
      fullScreen={false}
      icon="videocam-off-outline"
      message={getTranslation("education.video.notFound", language)}
    />
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    videoContainer: {
      aspectRatio: 960 / 544,
      backgroundColor: "#000000",
      borderRadius: 14,
      overflow: "hidden",
      width: "100%",
    },
    video: {
      backgroundColor: "#000000",
      height: "100%",
      width: "100%",
    },
  });
