import { useState, useMemo } from "react";
import { View, FlatList, TextInput, Text, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import StudentCard from "../components/StudentCard";
import { students } from "../data/students";

export default function DirectoryScreen() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return students;
    return students.filter((s) => s.name.toLowerCase().includes(q));
  }, [query]);

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.search}
        placeholder="Search by name..."
        value={query}
        onChangeText={setQuery}
        autoCapitalize="none"
        clearButtonMode="while-editing"
      />

      <FlatList
        key="single-column"
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <StudentCard
            item={item}
            onPress={() => router.push(`/students/${item.id}`)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>No students match "{query}"</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    paddingTop: 12,
  },
  search: {
    marginHorizontal: 16,
    marginBottom: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#e0e0e0",
    fontSize: 15,
  },
  list: {
    paddingHorizontal: 8,
    paddingBottom: 24,
  },
  empty: {
    marginTop: 48,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 15,
    color: "#888",
  },
});