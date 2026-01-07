import { createFileRoute } from '@tanstack/react-router';
import { BlogDetail } from '../../components/BlogDetail';

export const Route = createFileRoute('/blog/$slug')({
  component: BlogDetail,
});
