import { createFileRoute } from '@tanstack/react-router';
import { BlogList } from '../../components/BlogList';

export const Route = createFileRoute('/blog/')({
  component: BlogList,
});
