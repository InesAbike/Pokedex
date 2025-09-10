import { useThemeColors } from '@/hooks/useThemeColors'
import { Text, type TextProps, StyleSheet } from 'react-native'
import { Colors } from '../constants/Colors'

const styles = StyleSheet.create({
    body3: {
        fontSize: 10,
        lineHeight: 16
    },
    body2: {
        fontSize: 14,
        lineHeight: 16
    },
    body1: {
        fontSize: 14,
        lineHeight: 16
    },
    subtitle1: {
        fontSize: 14,
        lineHeight: 24,
        fontWeight: 'bold'
    },
    subtitle2: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: 'bold'
    },
    subtitle3: {
        fontSize: 10,
        lineHeight: 16,
        fontWeight: 'bold'
    },
    headline: {
        fontSize: 24,
        lineHeight: 32,
        fontWeight: 'bold'
    },
    caption: {
        fontSize: 8,
        lineHeight: 12
    }
})

type Propos = TextProps & {
    variants?: keyof typeof styles,
    color?: keyof typeof Colors['light']
}
export default function ThemedText({ variants, color, style, ...rest }: Propos) {
    const colors = useThemeColors()
    return <Text {...rest} style={[styles[variants ?? 'body3'], { color: colors[color ?? "grayDark"]}, style]} />
}
