import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';

interface TooltipProps {
  children: React.ReactNode;
  content: string;
  position?: 'top' | 'bottom' | 'left' | 'right';
  delay?: number;
}

export const Tooltip: React.FC<TooltipProps> = ({ 
  children, 
  content, 
  position = 'top',
  delay = 500 
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [fadeAnim] = useState(new Animated.Value(0));

  const showTooltip = () => {
    setIsVisible(true);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 200,
      useNativeDriver: true,
    }).start();
  };

  const hideTooltip = () => {
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true,
    }).start(() => setIsVisible(false));
  };

  const handlePressIn = () => {
    showTooltip();
  };

  const handlePressOut = () => {
    hideTooltip();
  };

  const handleLongPress = () => {
    showTooltip();
  };

  const getTooltipPosition = () => {
    switch (position) {
      case 'top':
        return {
          bottom: '100%',
          left: '50%',
          transform: [{ translateX: -50 }],
          marginBottom: 8,
        };
      case 'bottom':
        return {
          top: '100%',
          left: '50%',
          transform: [{ translateX: -50 }],
          marginTop: 8,
        };
      case 'left':
        return {
          right: '100%',
          top: '50%',
          transform: [{ translateY: -50 }],
          marginRight: 8,
        };
      case 'right':
        return {
          left: '100%',
          top: '50%',
          transform: [{ translateY: -50 }],
          marginLeft: 8,
        };
      default:
        return {
          bottom: '100%',
          left: '50%',
          transform: [{ translateX: -50 }],
          marginBottom: 8,
        };
    }
  };

  const getArrowPosition = () => {
    switch (position) {
      case 'top':
        return {
          top: '100%',
          left: '50%',
          transform: [{ translateX: -5 }],
          borderTopColor: '#333',
          borderBottomColor: 'transparent',
          borderLeftColor: 'transparent',
          borderRightColor: 'transparent',
        };
      case 'bottom':
        return {
          bottom: '100%',
          left: '50%',
          transform: [{ translateX: -5 }],
          borderBottomColor: '#333',
          borderTopColor: 'transparent',
          borderLeftColor: 'transparent',
          borderRightColor: 'transparent',
        };
      case 'left':
        return {
          left: '100%',
          top: '50%',
          transform: [{ translateY: -5 }],
          borderLeftColor: '#333',
          borderRightColor: 'transparent',
          borderTopColor: 'transparent',
          borderBottomColor: 'transparent',
        };
      case 'right':
        return {
          right: '100%',
          top: '50%',
          transform: [{ translateY: -5 }],
          borderRightColor: '#333',
          borderLeftColor: 'transparent',
          borderTopColor: 'transparent',
          borderBottomColor: 'transparent',
        };
      default:
        return {
          top: '100%',
          left: '50%',
          transform: [{ translateX: -5 }],
          borderTopColor: '#333',
          borderBottomColor: 'transparent',
          borderLeftColor: 'transparent',
          borderRightColor: 'transparent',
        };
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onLongPress={handleLongPress}
        activeOpacity={1}
        delayLongPress={300}
      >
        {children}
      </TouchableOpacity>
      
      {isVisible && (
        <Animated.View
          style={[
            styles.tooltip,
            getTooltipPosition(),
            { opacity: fadeAnim }
          ]}
        >
          <Text style={styles.tooltipText}>{content}</Text>
          <View style={[styles.arrow, getArrowPosition()]} />
        </Animated.View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  tooltip: {
    position: 'absolute',
    backgroundColor: '#333',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    maxWidth: 200,
    zIndex: 1000,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  tooltipText: {
    color: '#ffffff',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 18,
  },
  arrow: {
    position: 'absolute',
    width: 0,
    height: 0,
    borderWidth: 5,
    borderStyle: 'solid',
  },
});
