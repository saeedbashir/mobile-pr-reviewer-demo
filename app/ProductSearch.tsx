import React, { useState } from 'react';
import { FlatList, Text, TextInput } from 'react-native';
import { searchProducts } from './api';

type Product = { id: string; title: string };

export function ProductSearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);

  async function onChangeText(text: string) {
    setQuery(text);
    const found = await searchProducts(text);
    setResults(found);
  }

  return (
    <>
      <TextInput value={query} onChangeText={onChangeText} placeholder="Search" />
      <FlatList data={results} keyExtractor={(p) => p.id} renderItem={({ item }) => <Text>{item.title}</Text>} />
    </>
  );
}
