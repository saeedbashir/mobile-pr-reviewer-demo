import React, { useState } from 'react';
import { FlatList, Text, TextInput } from 'react-native';

type Product = { id: string; title: string };

export function ProductSearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);

  return (
    <>
      <TextInput value={query} onChangeText={setQuery} placeholder="Search" />
      <FlatList data={results} keyExtractor={(p) => p.id} renderItem={({ item }) => <Text>{item.title}</Text>} />
    </>
  );
}
