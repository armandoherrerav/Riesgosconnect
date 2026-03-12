
'use client';

import { useMemoFirebase, useDoc, useUser } from '@/firebase';
import { doc } from 'firebase/firestore';

export interface UserProfile {
  id: string;
  companyId: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'inspector' | 'admin';
  profileImageUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export function useUserProfile() {
  const { user, isUserLoading: isAuthLoading } = useUser();
  const { firestore } = useMemoFirebase(() => {
    // This is a bit of a hack since useUser doesn't return firestore, 
    // but initializeFirebase is idempotent.
    const { firestore } = require('@/firebase').initializeFirebase();
    return { firestore };
  }, []);

  const userDocRef = useMemoFirebase(() => {
    if (!firestore || !user?.uid) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user?.uid]);

  const { data: profile, isLoading: isProfileLoading, error } = useDoc<UserProfile>(userDocRef);

  return {
    profile,
    isLoading: isAuthLoading || isProfileLoading,
    user,
    error
  };
}
