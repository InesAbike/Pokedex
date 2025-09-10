import { Card } from '@/components/Card';
import { PokemonCard } from '@/components/pokemons/PokemonCard';
import ThemedText from '@/components/ThemedText';
import { getPokemonId } from '@/functions/pokemon';
import { useFetchQuery, useInfiniteFetchQuery } from '@/hooks/useFetchQuery';
import { useThemeColors } from '@/hooks/useThemeColors';
import { Text, View, StyleSheet, Image, FlatList, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SearchBar } from '@/components/SearchBar';
import { useState } from 'react';
import { Row } from '@/components/Row';
import { SortButton } from '@/components/SortButton';


export default function HomeScreen() {
  const colors = useThemeColors();
  const { data, isFetching, fetchNextPage } = useInfiniteFetchQuery('/pokemon?limit=21');
  const [sortKey, setSortKey] = useState<'id' | 'name'>('id')
  const [search, setSearch] = useState('')
  const pokemons = data?.pages.flatMap(page => page.results.map((r: { name: any; url: string; }) => ({ name: r.name, id: getPokemonId(r.url) }))) ?? []
  const filteredPokemon = [
    ...(search ? pokemons.filter(p => p.name.includes(search.toLowerCase())
      || p.id.toString() === search) : pokemons),
  ].sort((a, b) => (a[sortKey] < b[sortKey] ? -1 : 1));

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.tint }]}>
      <View style={[styles.header]}>
        <Image source={require("@/assets/images/pokeball.png")} width={24} height={24} />
        <ThemedText variants='headline' color='grayBackground'>Pokedex</ThemedText>
      </View>
      <Row gap={16} style={styles.form}>
        <SearchBar onChange={setSearch} value={search} />
        <SortButton value={sortKey} onChange={setSortKey} />
      </Row>
      <Card style={styles.body}>
        <FlatList
          data={filteredPokemon}
          numColumns={3}
          contentContainerStyle={styles.list}
          columnWrapperStyle={[styles.gridGap, styles.list]}
          onEndReached={search ? undefined : () => fetchNextPage()}
          ListFooterComponent={
            isFetching ? <ActivityIndicator color={colors.tint} />
              : null
          }
          renderItem={({ item }) =>
            <PokemonCard
              id={item.id}
              name={item.name}
             style={{ flex: 1 / 3 }} />
          } keyExtractor={(item) => item.id.toString()} />
      </Card>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 4
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    paddingHorizontal: 12,
  paddingBottom: 8
  },
  body: {
    flex: 1,
    marginTop: 16
  },
  gridGap: {
    gap: 8
  },
  list: {
    padding: 12
  },
  form:{
    padding:12
  }
});
