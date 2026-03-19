import { db } from '../firebase/config';
import { collection, addDoc, getDocs,getDoc, query, orderBy, Timestamp, doc, updateDoc, deleteDoc } from 'firebase/firestore';

const moviesCollectionRef = collection(db, 'movies');

// Добавить фильм
export const addMovie = async (movieData) => {
  try {
    const docRef = await addDoc(moviesCollectionRef, {
      ...movieData,
      pinned: false, // по умолчанию не закреплён
      createdAt: Timestamp.now(),
    });
    return { id: docRef.id, ...movieData, pinned: false };
  } catch (error) {
    console.error('Ошибка добавления фильма: ', error);
    throw error;
  }
};

// Получить все фильмы
export const getMovies = async () => {
  try {
    const q = query(moviesCollectionRef, orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    const movies = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate(),
    }));
    return movies;
  } catch (error) {
    console.error('Ошибка получения фильмов: ', error);
    throw error;
  }
};

// Получить один фильм по ID
export const getMovieById = async (id) => {
  console.log('getMovieById called with id:', id)
  try {
    const docRef = doc(db, 'movies', id);
    const docSnap = await getDoc(docRef);
     console.log('docSnap exists?', docSnap.exists())
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data(), createdAt: docSnap.data().createdAt?.toDate() };
    } else {
      return null;
    }
  } catch (error) {
    console.error('Ошибка получения фильма: ', error);
    throw error;
  }
};

// Обновить фильм (например, изменить pinned)
export const updateMovie = async (id, updatedData) => {
  try {
    const movieRef = doc(db, 'movies', id);
    await updateDoc(movieRef, updatedData);
    return { id, ...updatedData };
  } catch (error) {
    console.error('Ошибка обновления фильма: ', error);
    throw error;
  }
};

// Удалить фильм
export const deleteMovie = async (id) => {
  try {
    const movieRef = doc(db, 'movies', id);
    await deleteDoc(movieRef);
    return id;
  } catch (error) {
    console.error('Ошибка удаления фильма: ', error);
    throw error;
  }
};