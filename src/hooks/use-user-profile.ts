'use client';

import { useMemoFirebase, useDoc, useUser } from '@/firebase';
import { doc } from 'firebase/firestore';

export interface UserProfile {
  uid: string;
  companyId: string;
  email: string;
  name: string;
  role: 'gerente' | 'auditor' | 'operativo';
  createdAt: any;
}

export function useUserProfile() {
  const { user, isUserLoading: isAuthLoading } = useUser();
  
  const { firestore } = useMemoFirebase(() => {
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
    error,
    isGerente: profile?.role === 'gerente'
  };
}