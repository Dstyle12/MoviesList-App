import { describe, it, expect, vi, beforeEach } from 'vitest';
import { addMovie, getMovies, getMovieById, updateMovie, deleteMovie } from './movieService';

// Мокаем Firebase с возвращаемыми значениями
vi.mock('firebase/firestore', () => ({
  collection: vi.fn(() => 'mock-collection'),
  addDoc: vi.fn(),
  getDocs: vi.fn(),
  getDoc: vi.fn(),
  doc: vi.fn(() => 'mock-doc'),
  updateDoc: vi.fn(),
  deleteDoc: vi.fn(),
  query: vi.fn(() => 'mock-query'),
  orderBy: vi.fn(() => 'mock-order'),
  Timestamp: { now: vi.fn(() => ({ seconds: 123, nanoseconds: 456 })) },
}));

vi.mock('../firebase/config', () => ({
  db: {},
}));

describe('movieService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('addMovie', () => {
    it('should add a movie and return it with id and pinned false', async () => {
      const { addDoc, Timestamp } = await import('firebase/firestore');
      const mockMovie = { title: 'Test', watchStatus: 'watched' };
      const mockDocRef = { id: '123' };
      addDoc.mockResolvedValue(mockDocRef);

      const result = await addMovie(mockMovie);

      expect(addDoc).toHaveBeenCalledWith('mock-collection', {
        ...mockMovie,
        pinned: false,
        createdAt: Timestamp.now(),
      });
      expect(result).toEqual({ id: '123', ...mockMovie, pinned: false });
    });
  });

  describe('getMovies', () => {
    it('should return array of movies', async () => {
      const { getDocs, query, orderBy } = await import('firebase/firestore');
      const mockDocs = [
        { id: '1', data: () => ({ title: 'A', createdAt: { toDate: () => new Date('2023-01-01') } }) },
        { id: '2', data: () => ({ title: 'B', createdAt: { toDate: () => new Date('2023-01-02') } }) },
      ];
      getDocs.mockResolvedValue({ docs: mockDocs });

      const movies = await getMovies();

      expect(query).toHaveBeenCalledWith('mock-collection', 'mock-order');
      expect(orderBy).toHaveBeenCalledWith('createdAt', 'desc');
      expect(movies).toHaveLength(2);
      expect(movies[0].id).toBe('1');
      expect(movies[0].title).toBe('A');
    });
  });

  describe('getMovieById', () => {
    it('should return movie when document exists', async () => {
      const { doc, getDoc } = await import('firebase/firestore');
      const mockId = '123';
      const mockData = { title: 'Inception', watchStatus: 'watched', rating: 8.5 };
      const mockDocSnap = {
        exists: () => true,
        id: mockId,
        data: () => mockData,
      };
      getDoc.mockResolvedValue(mockDocSnap);

      const result = await getMovieById(mockId);

      expect(doc).toHaveBeenCalledWith(expect.anything(), 'movies', mockId);
      expect(getDoc).toHaveBeenCalledWith('mock-doc');
      expect(result).toEqual({
        id: mockId,
        ...mockData,
        createdAt: undefined,
      });
    });

    it('should return null when document does not exist', async () => {
      const { doc, getDoc } = await import('firebase/firestore');
      const mockId = '456';
      const mockDocSnap = {
        exists: () => false,
      };
      getDoc.mockResolvedValue(mockDocSnap);

      const result = await getMovieById(mockId);

      expect(doc).toHaveBeenCalledWith(expect.anything(), 'movies', mockId);
      expect(getDoc).toHaveBeenCalledWith('mock-doc');
      expect(result).toBeNull();
    });

    it('should handle createdAt conversion if present', async () => {
      const { doc, getDoc } = await import('firebase/firestore');
      const mockId = '789';
      const mockDate = new Date('2024-01-01');
      const mockData = { 
        title: 'Test', 
        createdAt: { toDate: () => mockDate } 
      };
      const mockDocSnap = {
        exists: () => true,
        id: mockId,
        data: () => mockData,
      };
      getDoc.mockResolvedValue(mockDocSnap);

      const result = await getMovieById(mockId);

      expect(doc).toHaveBeenCalledWith(expect.anything(), 'movies', mockId);
      expect(getDoc).toHaveBeenCalledWith('mock-doc');
      expect(result.createdAt).toEqual(mockDate);
    });

    it('should throw error when getDoc fails', async () => {
      const { doc, getDoc } = await import('firebase/firestore');
      const mockId = 'error';
      getDoc.mockRejectedValue(new Error('Network error'));

      await expect(getMovieById(mockId)).rejects.toThrow('Network error');
      
      expect(doc).toHaveBeenCalledWith(expect.anything(), 'movies', mockId);
      expect(getDoc).toHaveBeenCalledWith('mock-doc');
    });
  });

  describe('updateMovie', () => {
    it('should update movie with given data', async () => {
      const { doc, updateDoc } = await import('firebase/firestore');
      const mockId = '123';
      const mockUpdateData = { title: 'New Title', rating: 9.0 };

      const result = await updateMovie(mockId, mockUpdateData);

      expect(doc).toHaveBeenCalledWith(expect.anything(), 'movies', mockId);
      expect(updateDoc).toHaveBeenCalledWith('mock-doc', mockUpdateData);
      expect(result).toEqual({ id: mockId, ...mockUpdateData });
    });

    it('should throw error when update fails', async () => {
      const { doc, updateDoc } = await import('firebase/firestore');
      const mockId = '123';
      updateDoc.mockRejectedValue(new Error('Update failed'));

      await expect(updateMovie(mockId, {})).rejects.toThrow('Update failed');
      
      expect(doc).toHaveBeenCalledWith(expect.anything(), 'movies', mockId);
      expect(updateDoc).toHaveBeenCalledWith('mock-doc', {});
    });
  });

  describe('deleteMovie', () => {
    it('should delete movie by id', async () => {
      const { doc, deleteDoc } = await import('firebase/firestore');
      const mockId = '123';

      const result = await deleteMovie(mockId);

      expect(doc).toHaveBeenCalledWith(expect.anything(), 'movies', mockId);
      expect(deleteDoc).toHaveBeenCalledWith('mock-doc');
      expect(result).toBe(mockId);
    });

    it('should throw error when delete fails', async () => {
      const { doc, deleteDoc } = await import('firebase/firestore');
      const mockId = '123';
      deleteDoc.mockRejectedValue(new Error('Delete failed'));

      await expect(deleteMovie(mockId)).rejects.toThrow('Delete failed');
      
      expect(doc).toHaveBeenCalledWith(expect.anything(), 'movies', mockId);
      expect(deleteDoc).toHaveBeenCalledWith('mock-doc');
    });
  });
});