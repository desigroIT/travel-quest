import { useState, useEffect } from 'react';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from './firebase';
import { tours as defaultInboundTours, outboundTours as defaultOutboundTours } from './data';
import type { Tour } from '@/types';

export function useTours() {
  const [inboundTours, setInboundTours] = useState<Tour[]>(defaultInboundTours);
  const [outboundTours, setOutboundTours] = useState<Tour[]>(defaultOutboundTours);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Subscribe to Inbound Tours
    const inboundRef = collection(db, 'packages', 'inbound', 'tours');
    const unsubscribeInbound = onSnapshot(
      inboundRef,
      (snapshot) => {
        if (!snapshot.empty) {
          const fetched: Tour[] = [];
          snapshot.forEach((doc) => {
            fetched.push({ id: doc.id, ...doc.data() } as Tour);
          });
          // Sort by title or any other deterministic field to maintain order
          fetched.sort((a, b) => a.title.localeCompare(b.title));
          setInboundTours(fetched);
        } else {
          setInboundTours(defaultInboundTours);
        }
      },
      (err) => {
        console.error('Error fetching inbound tours:', err);
        setInboundTours(defaultInboundTours);
      }
    );

    // 2. Subscribe to Outbound Tours
    const outboundRef = collection(db, 'packages', 'outbound', 'tours');
    const unsubscribeOutbound = onSnapshot(
      outboundRef,
      (snapshot) => {
        if (!snapshot.empty) {
          const fetched: Tour[] = [];
          snapshot.forEach((doc) => {
            fetched.push({ id: doc.id, ...doc.data() } as Tour);
          });
          fetched.sort((a, b) => a.title.localeCompare(b.title));
          setOutboundTours(fetched);
        } else {
          setOutboundTours(defaultOutboundTours);
        }
        setLoading(false);
      },
      (err) => {
        console.error('Error fetching outbound tours:', err);
        setOutboundTours(defaultOutboundTours);
        setLoading(false);
      }
    );

    return () => {
      unsubscribeInbound();
      unsubscribeOutbound();
    };
  }, []);

  return { inboundTours, outboundTours, loading };
}
