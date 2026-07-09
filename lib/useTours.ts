import { useState, useEffect } from 'react';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from './firebase';
import { tours as wildlifeTours, outboundTours as defaultOutboundTours } from './data';
import { dummyInboundTours } from './dummy_inbound_data';
import { dummyOutboundTours } from './dummy_outbound_data';
import type { Tour } from '@/types';

// Combined default inbound tours: original wildlife tours + client-provided inbound packages
const defaultInboundTours: Tour[] = [...wildlifeTours, ...dummyInboundTours];

// Combined default outbound tours: original 4 tours + client-provided 5 outbound packages
const allDefaultOutboundTours: Tour[] = [...defaultOutboundTours, ...dummyOutboundTours];

export function useTours() {
  const [inboundTours, setInboundTours] = useState<Tour[]>(defaultInboundTours);
  const [outboundTours, setOutboundTours] = useState<Tour[]>(allDefaultOutboundTours);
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
            const data = doc.data() as Tour;
            const defaultTour = defaultInboundTours.find(t => t.id === doc.id);
            
            if (defaultTour && data.useDefault) {
              fetched.push({ ...defaultTour, id: doc.id, useDefault: true });
              return;
            }

            if (defaultTour && data.itinerary && defaultTour.itinerary) {
              data.itinerary = data.itinerary.map((part, partIndex) => {
                const defaultPart = defaultTour.itinerary?.[partIndex];
                if (!defaultPart) return part;
                return {
                  ...part,
                  days: part.days.map((day, dayIndex) => {
                    const defaultDay = defaultPart.days[dayIndex];
                    if (!defaultDay) return day;
                    return {
                      ...day,
                      images: day.images && day.images.length > 0 ? day.images : defaultDay.images
                    };
                  })
                };
              });
            }
            fetched.push({ ...data, id: doc.id });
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
            const data = doc.data() as Tour;
            const defaultTour = allDefaultOutboundTours.find(t => t.id === doc.id);
            
            if (defaultTour && data.useDefault) {
              fetched.push({ ...defaultTour, id: doc.id, useDefault: true });
              return;
            }

            if (defaultTour && data.itinerary && defaultTour.itinerary) {
              data.itinerary = data.itinerary.map((part, partIndex) => {
                const defaultPart = defaultTour.itinerary?.[partIndex];
                if (!defaultPart) return part;
                return {
                  ...part,
                  days: part.days.map((day, dayIndex) => {
                    const defaultDay = defaultPart.days[dayIndex];
                    if (!defaultDay) return day;
                    return {
                      ...day,
                      images: day.images && day.images.length > 0 ? day.images : defaultDay.images
                    };
                  })
                };
              });
            }
            fetched.push({ ...data, id: doc.id });
          });
          fetched.sort((a, b) => a.title.localeCompare(b.title));
          setOutboundTours(fetched);
        } else {
          setOutboundTours(allDefaultOutboundTours);
        }
        setLoading(false);
      },
      (err) => {
        console.error('Error fetching outbound tours:', err);
        setOutboundTours(allDefaultOutboundTours);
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
