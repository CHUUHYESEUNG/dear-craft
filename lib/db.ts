// Firestore DB 헬퍼 함수
import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  addDoc,
  updateDoc,
  query,
  where,
  orderBy,
  Timestamp,
} from 'firebase/firestore';
import { db } from './firebase';
import { WeddingInfo, GuestbookEntry, GameResult } from './types';

// 컬렉션 이름
const COLLECTIONS = {
  WEDDINGS: 'weddings',
  GUESTBOOK: 'guestbook',
  GAME_RESULTS: 'game_results',
};

// Wedding 관련 함수
export async function getWedding(id: string): Promise<WeddingInfo | null> {
  try {
    const docRef = doc(db, COLLECTIONS.WEDDINGS, id);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      const data = docSnap.data();
      return {
        ...data,
        id: docSnap.id,
        date: data.date.toDate(),
        created_at: data.created_at.toDate(),
        updated_at: data.updated_at.toDate(),
      } as WeddingInfo;
    }
    return null;
  } catch (error) {
    console.error('Error getting wedding:', error);
    return null;
  }
}

export async function createWedding(
  weddingData: Omit<WeddingInfo, 'id' | 'created_at' | 'updated_at'>
): Promise<string> {
  try {
    const docRef = doc(collection(db, COLLECTIONS.WEDDINGS));
    const now = Timestamp.now();

    await setDoc(docRef, {
      ...weddingData,
      date: Timestamp.fromDate(weddingData.date),
      created_at: now,
      updated_at: now,
    });

    return docRef.id;
  } catch (error) {
    console.error('Error creating wedding:', error);
    throw error;
  }
}

export async function updateWedding(
  id: string,
  weddingData: Partial<WeddingInfo>
): Promise<void> {
  try {
    const docRef = doc(db, COLLECTIONS.WEDDINGS, id);
    const updateData: any = {
      ...weddingData,
      updated_at: Timestamp.now(),
    };

    if (weddingData.date) {
      updateData.date = Timestamp.fromDate(weddingData.date);
    }

    await updateDoc(docRef, updateData);
  } catch (error) {
    console.error('Error updating wedding:', error);
    throw error;
  }
}

// Guestbook 관련 함수
export async function getGuestbookEntries(
  weddingId: string
): Promise<GuestbookEntry[]> {
  try {
    const q = query(
      collection(db, COLLECTIONS.GUESTBOOK),
      where('wedding_id', '==', weddingId),
      orderBy('timestamp', 'desc')
    );

    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map((doc) => ({
      ...doc.data(),
      id: doc.id,
      timestamp: doc.data().timestamp.toDate(),
    })) as GuestbookEntry[];
  } catch (error) {
    console.error('Error getting guestbook entries:', error);
    return [];
  }
}

export async function addGuestbookEntry(
  entry: Omit<GuestbookEntry, 'id' | 'timestamp'>
): Promise<string> {
  try {
    const docRef = await addDoc(collection(db, COLLECTIONS.GUESTBOOK), {
      ...entry,
      timestamp: Timestamp.now(),
    });

    return docRef.id;
  } catch (error) {
    console.error('Error adding guestbook entry:', error);
    throw error;
  }
}

// Game Results 관련 함수
export async function saveGameResult(
  result: Omit<GameResult, 'id' | 'timestamp'>
): Promise<string> {
  try {
    const docRef = await addDoc(collection(db, COLLECTIONS.GAME_RESULTS), {
      ...result,
      timestamp: Timestamp.now(),
    });

    return docRef.id;
  } catch (error) {
    console.error('Error saving game result:', error);
    throw error;
  }
}

export async function getGameResults(
  weddingId: string
): Promise<GameResult[]> {
  try {
    const q = query(
      collection(db, COLLECTIONS.GAME_RESULTS),
      where('wedding_id', '==', weddingId),
      orderBy('timestamp', 'desc')
    );

    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map((doc) => ({
      ...doc.data(),
      id: doc.id,
      timestamp: doc.data().timestamp.toDate(),
    })) as GameResult[];
  } catch (error) {
    console.error('Error getting game results:', error);
    return [];
  }
}
