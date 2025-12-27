
'use client';
import Link from 'next/link';
import { Card, CardContent } from './ui/card';
import { FileQuestion } from 'lucide-react';
import type { allQuests } from '@/lib/quests-data';

type Quest = (typeof allQuests)[0];

interface SearchResultsProps {
  results: Quest[];
  query: string;
}

export default function SearchResults({ results, query }: SearchResultsProps) {
  return (
    <Card className="absolute top-full mt-2 w-full max-h-96 overflow-y-auto z-50 shadow-lg">
      <CardContent className="p-2">
        {results.length > 0 ? (
          <ul>
            {results.map((quest) => (
              <li key={quest.id}>
                <Link href={`/dashboard/quests/${quest.id}`}>
                  <div className="block p-3 hover:bg-muted rounded-md">
                    <p className="font-semibold">{quest.title}</p>
                    <p className="text-sm text-muted-foreground">{quest.category}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="p-6 text-center text-muted-foreground">
            <FileQuestion className="mx-auto h-8 w-8 mb-2" />
            <p>No results found for "{query}"</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
