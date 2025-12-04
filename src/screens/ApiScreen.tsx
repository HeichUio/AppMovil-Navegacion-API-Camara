import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ScrollView, ActivityIndicator } from "react-native";

export default function ApiScreen() {
  const [post, setPost] = useState<any>(null);
  const [user, setUser] = useState<any>(null);
  const [todo, setTodo] = useState<any>(null);
  const [comment, setComment] = useState<any>(null);
  const [photo, setPhoto] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAPI = async () => {
      try {
        const resPost = await fetch("https://jsonplaceholder.typicode.com/posts/1");
        const resUser = await fetch("https://jsonplaceholder.typicode.com/users/1");
        const resTodo = await fetch("https://jsonplaceholder.typicode.com/todos/1");
        const resComment = await fetch("https://jsonplaceholder.typicode.com/comments/1");
        const resPhoto = await fetch("https://jsonplaceholder.typicode.com/photos/1");

        setPost(await resPost.json());
        setUser(await resUser.json());
        setTodo(await resTodo.json());
        setComment(await resComment.json());
        setPhoto(await resPhoto.json());

      } catch (err) {
        console.log("Error al consultar API:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAPI();
  }, []);

  if (loading)
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Cargando datos...</Text>
      </View>
    );

  return (
    <ScrollView style={styles.container}>
      
      {/* 1️⃣ Primera consulta */}
      <View style={styles.card}>
        <Text style={styles.title}>Consulta 1: Post</Text>
        <Text style={styles.text}>{post.title}</Text>
      </View>

      {/* 2️⃣ Segunda consulta */}
      <View style={styles.card}>
        <Text style={styles.title}>Consulta 2: Usuario</Text>
        <Text style={styles.text}>{user.name}</Text>
        <Text style={styles.text}>{user.email}</Text>
      </View>

      {/* 3️⃣ Tercera consulta */}
      <View style={styles.card}>
        <Text style={styles.title}>Consulta 3: Tarea</Text>
        <Text style={styles.text}>Tarea: {todo.title}</Text>
        <Text style={styles.text}>Completada: {todo.completed ? "Sí" : "No"}</Text>
      </View>

      {/* 4️⃣ Cuarta consulta */}
      <View style={styles.card}>
        <Text style={styles.title}>Consulta 4: Comentario</Text>
        <Text style={styles.text}>{comment.body}</Text>
      </View>

      {/* 5️⃣ Quinta consulta */}
      <View style={styles.card}>
        <Text style={styles.title}>Consulta 5: Foto</Text>
        <Text style={styles.text}>{photo.title}</Text>
        <Text style={styles.text}>URL: {photo.url}</Text>
      </View>
      
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 15,
  },
  card: {
    backgroundColor: "#F2F2F2",
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#CCC",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },
  text: {
    fontSize: 16,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
