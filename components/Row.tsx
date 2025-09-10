
import { ViewProps, View } from "react-native";
import { ViewStyle } from "react-native/Libraries/StyleSheet/StyleSheetTypes";

type Props = ViewProps & {
    gap?: number
}
export function Row({ style, gap, ...rest }: Props) {
    return (
        <View style={[rowStyle, style, gap ? { gap: gap } : undefined]} {...rest} />
    )
}

const rowStyle = {
    flexDirection: 'row',
    alignItems: 'center',
} satisfies ViewStyle