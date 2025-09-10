import { ViewStyle, Image, StyleSheet, View, Pressable } from "react-native"
import { Card } from "../Card"
import ThemedText from "../ThemedText"
import { useThemeColors } from "@/hooks/useThemeColors"
import { Link } from "expo-router"

interface Props {
    style?: ViewStyle
    id: number
    name: string
}

type PokemonRouteParams = {
    id: string
}

export function PokemonCard({ style, id, name }: Props) {
    const colors = useThemeColors()
    
    return (
        <Link 
            href={{
                pathname: "/pokemon/[id]" as any,
                params: { id: id.toString() }
            }}
            asChild
        >
            <Pressable style={style}>
                <Card style={styles.card}>
                    <ThemedText variants='caption' style={styles.id} color="grayMedium">
                        #{id.toString().padStart(3, '0')}
                    </ThemedText>
                    <Image
                        source={{ 
                            uri: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png` 
                        }}
                        style={{ width: 72, height: 72 }}
                    />
                    <ThemedText>{name}</ThemedText>
                    <View style={[styles.shadow, { backgroundColor: colors.grayBackground }]} />
                </Card>
            </Pressable>
        </Link>
    )
}

const styles = StyleSheet.create({
    card: {
        alignItems: 'center',
        padding: 4,
        position: 'relative'
    },
    id: {
        alignSelf: 'flex-start'
    },
    shadow: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        left: 0,
        height: 44,
        borderRadius: 7,
        zIndex: -1
    }
})