import { createFileRoute } from '@tanstack/react-router';
import { BookSession } from '../components/BookSession';

export const Route = createFileRoute('/booking')({
  component: BookSession,
});
