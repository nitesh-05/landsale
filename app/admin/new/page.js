import { requireAdmin } from '@/lib/auth';
import PlotForm from '../PlotForm';
export const metadata = { title: 'Add plot', robots: { index: false } };
export default async function New() {
  await requireAdmin();
  return <main className="w"><h1>Add plot</h1><PlotForm /></main>;
}
