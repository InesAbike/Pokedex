import { Image, TextInput } from "react-native"
import { Row } from "./Row"
import { useThemeColors } from "@/hooks/useThemeColors"

type Props = {
    value: string,
    onChange: (value: string) => void
}

export function SearchBar({ value, onChange }: Props) {
    const colors = useThemeColors()

    return (
        <Row style={[styles.wrapper, { backgroundColor: colors.grayWhite }]} gap={8}>
            <Image source={require("@/assets/images/search.png")} width={24} height={24} />
            <TextInput value={value} onChangeText={onChange} style={styles.input} />
        </Row>
    )
}
const styles = {
    wrapper: {
        flex: 1,
        height: 32,
        borderRadius: 16,
        paddingHorizontal: 12,
    },
    input: {
        flex: 1,
        height: 16,
        fontSize: 10,
        lineHeight: 16,
        borderWidth: 0,
    }
}