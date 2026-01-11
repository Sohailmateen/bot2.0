import { useState, useMemo } from 'react';
import DATASET from '@/data/amc_embedding_based_dataset.json';

export function useSuggestions() {
    const allQuestions = useMemo(() => {
        return DATASET.map((item: any) => item.question).filter(Boolean);
    }, []);

    const getSuggestions = (query: string, limit = 5) => {
        if (!query || query.length < 2) return [];

        const lowerQuery = query.toLowerCase();

        return allQuestions
            .filter((q) => q.toLowerCase().includes(lowerQuery))
            .slice(0, limit);
    };

    return { getSuggestions };
}
