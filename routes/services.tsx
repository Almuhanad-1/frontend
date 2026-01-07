import { createFileRoute } from '@tanstack/react-router';
import { ServicesPage } from '../components/ServicesPage';

export const Route = createFileRoute('/services')({
  component: ServicesPage,
});
