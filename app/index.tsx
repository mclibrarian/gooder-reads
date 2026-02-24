import { ScrollView, Text, StyleSheet, View, Image, TextInput, TouchableOpacity } from "react-native";
import { useState, useEffect } from "react";
import { Stack } from "expo-router";
import { doc, updateDoc, collection, onSnapshot } from "firebase/firestore";
import { db } from "../firebaseConfig";

const BOOKS = [
  { id: '1', title: 'Ella Enchanted', cover: require('../assets/images/covers/ella-enchanted.jpg'), rating: 0, review: '' },
  { id: '2', title: 'Half a Soul', cover: require('../assets/images/covers/half-a-soul.jpg'), rating: 0, review: '' },
  { id: '3', title: "Howl's Moving Castle", cover: require('../assets/images/covers/howls-moving-castle.jpg'), rating: 0, review: '' },
  { id: '4', title: 'Pride and Prejudice', cover: require('../assets/images/covers/pride-and-prejudice.jpg'), rating: 0, review: '' },
  { id: '5', title: 'Sorcery & Cecelia', cover: require('../assets/images/covers/sorcery-and-cecelia.jpg'), rating: 0, review: '' }
]

export default function Index() {
  const [bookshelf, setBookshelf] = useState(BOOKS);
  const [rating, setRating] = useState('');
  const [review, setReview] = useState('');
  const [selectedID, setSelectedID] = useState('');
  const renderStars = (rating: number) => {
    return rating > 0 ? "⭐".repeat(rating) : "No rating yet";
  };

  useEffect(() => {
    const manyBooks = collection(db, 'books');

    const listen = onSnapshot(manyBooks, (snapshot) => {
      const cloudInfo = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      const smushBooks = BOOKS.map(localBook => {
        const match = cloudInfo.find(ci => ci.id === localBook.id);
        return match ? { ...localBook, ...match } : localBook;
      });

      setBookshelf(smushBooks);
    });

    return () => listen();
  }, []);

  async function handleAddReview() {
    if (!selectedID) {
      alert("Please select a book to review first!");
      return;
    }

    if (Number(rating) == 10) {
      const bookRef = doc(db, "books", selectedID);
      await updateDoc(bookRef, {
        rating: Number(rating),
        review: review
      })

      setRating('');
      setReview('');
    }
    else if (Number(rating) < 1 || Number(rating) > 5) {
      alert("Please enter a rating between 1 and 5");
      return;
    }
    else if (review == '') {
      alert("Please add text to your review");
      return;
    }
    else {
      const bookRef = doc(db, "books", selectedID);
      await updateDoc(bookRef, {
        rating: Number(rating),
        review: review
      })
      // const updated = bookshelf.map(b => b.id === selectedID ? { ...b, rating: Number(rating), review: review } : b);
      // setBookshelf(updated);

      setRating('');
      setReview('');
    }
  }

  return (
    <ScrollView style={styles.container}>
      <Stack.Screen options={{ title: 'GooderReads' }} />
      <Text style={styles.header}>Review a book (or 5)!</Text>
      <View style={styles.formBox}>
        <Text style={{ fontWeight: 'bold' }}>
          Currently reviewing: {bookshelf.find(b => b.id === selectedID)?.title || 'Select a book below'}
        </Text>
        <TextInput style={styles.input}
          onChangeText={setRating}
          value={rating}
          keyboardType={'numeric'}
          placeholder="enter rating (1-5)"
        />
        <TextInput style={styles.input}
          onChangeText={setReview}
          value={review}
          multiline={true}
          placeholder="enter review text"
        />
        <TouchableOpacity style={styles.submit}
          onPress={handleAddReview}>
          <Text style={{ color: 'white' }}>
            Submit Review
          </Text>
        </TouchableOpacity>
      </View>
      <View>
        {
          bookshelf.map((book) => {
            return (
              <TouchableOpacity
                onPress={() => setSelectedID(book.id)}
                key={book.id}
              >
                <View style={styles.card}>
                  <View style={styles.image}>
                    <Image source={book.cover} style={{ width: '100%', height: '100%' }} />
                  </View>
                  <View style={styles.review}>
                    <Text style={styles.title}>
                      {book.title}
                    </Text>
                    <Text>
                      Rating: {renderStars(book.rating)}
                    </Text>
                    <Text>
                      Review: {book.review}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            )
          })
        }
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: '#faf7dc', flex: 1, padding: 20 },
  header: { fontWeight: 'bold', fontSize: 20, textAlign: 'center', margin: 20, },
  formBox: { backgroundColor: 'white', padding: 20, borderWidth: 1, borderRadius: 8, },
  card: { flexDirection: 'row' },
  image: { backgroundColor: '#368f58', width: 80, height: 120, margin: 10 },
  review: { backgroundColor: 'white', padding: 10, margin: 10, flex: 1, marginLeft: 15, borderRadius: 8 },
  submit: { backgroundColor: '#368f58', padding: 10, alignItems: 'center' },
  input: { height: 40, borderBottomWidth: 1, marginBottom: 10 },
  title: { fontWeight: 'bold' }
  // input section
  // cards, image on left with title up top, then rating, then review text

})

//pink #faafd8
//cream #faf7dc