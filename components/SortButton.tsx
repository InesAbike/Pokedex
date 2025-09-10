import { useThemeColors } from "@/hooks/useThemeColors"
import { useState, useRef } from "react"
import { Image, Modal, Pressable, StyleSheet, View, Text, Dimensions } from "react-native"
import ThemedText from "./ThemedText"
import { Card } from "./Card"
import { Row } from "./Row"
import { Radio } from "./Radio"
import { Shadows } from "@/constants/Shadows"

type Props = {
    value: "id" | "name",
    onChange: (value: "id" | "name") => void
}

const options = [
    { label: "Number", value: "id" },
    { label: "Name", value: "name" }
] as const

export function SortButton({ value, onChange }: Props) {
    const colors = useThemeColors()
    const buttonRef = useRef<View>(null)
    const [isModaleVisible, setModaleVisibility] = useState(false)
    const [position, setPosition] = useState<null | {
        top: number;
        right: number;
    }>(null)
    const onPressButton = () => {
        buttonRef.current?.measureInWindow((x, y, width, height) => {
            setPosition({
                top: y + height,
                right: Dimensions.get("window").width - x - width
            })
        })
        setModaleVisibility(true)
    }
    const onClose = () => {
        setModaleVisibility(false)
    }
    return (
        <>
            <Pressable
                onPress={onPressButton}
                ref={buttonRef}
            >
                <View style={[styles.button, { backgroundColor: colors.grayWhite }]}>
                    <Image source={
                        value === "id" ?
                            require("@/assets/images/number.png") :
                            require("@/assets/images/alpha.png")}
                        width={24} height={24} />
                </View>
            </Pressable>
            <Modal
                transparent
                visible={isModaleVisible}
                onRequestClose={onClose}
                animationType="fade"
            >
                <Pressable style={styles.backdrop} onPress={onClose} />
                <View style={[styles.popup, {backgroundColor: colors.tint, ...position}]}>
                    <ThemedText variants="subtitle2" style={styles.title} color="grayWhite">Sort by</ThemedText>
                    <Card style={styles.card}>
                        {
                            options.map(o =>
                                <Pressable key={o.value} onPress={() => onChange(o.value)}>
                                    <Row gap={8}>
                                        <Radio checked={o.value === value} />
                                        <ThemedText>{o.label}</ThemedText>
                                    </Row>
                                </Pressable>

                            )
                        }
                    </Card>
                </View>
            </Modal>
        </>
    )
}

const styles = StyleSheet.create({
    button: {
        width: 32,
        height: 32,
        borderRadius: 16,
        alignItems: "center",
        justifyContent: "center",
    },
    backdrop: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.3)"
    },
    popup: {
        position:'absolute',
        width:113,
        padding: 4,
        paddingTop: 16,
        gap: 16,
        borderRadius: 12,
        ...Shadows.dp2
    },
    title: {
        paddingLeft: 20
    },
    card: {
        paddingVertical: 16,
        paddingHorizontal: 16,
        gap: 16
    }
})
