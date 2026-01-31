import { useSharedValue, withSpring, withTiming, WithSpringConfig, WithTimingConfig } from 'react-native-reanimated';
import { springConfigs } from '../theme';

export const useAnimation = () => {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);
  const translateY = useSharedValue(0);

  const animateScale = (
    toValue: number,
    config: WithSpringConfig = springConfigs.snappy
  ) => {
    scale.value = withSpring(toValue, config);
  };

  const animateOpacity = (
    toValue: number,
    config?: WithTimingConfig
  ) => {
    opacity.value = withTiming(toValue, config);
  };

  const animateTranslateY = (
    toValue: number,
    config: WithSpringConfig = springConfigs.gentle
  ) => {
    translateY.value = withSpring(toValue, config);
  };

  const reset = () => {
    scale.value = 1;
    opacity.value = 1;
    translateY.value = 0;
  };

  return {
    scale,
    opacity,
    translateY,
    animateScale,
    animateOpacity,
    animateTranslateY,
    reset,
  };
};
