import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from '@/app/components/layout';
import { SystemHealthOverview } from '@/app/components/pages/system-health-overview';
import { TrendsExplorer } from '@/app/components/pages/trends-explorer';
import { OperationalStress } from '@/app/components/pages/operational-stress';
import { PriorityRanking } from '@/app/components/pages/priority-ranking';
import { Recommendations } from '@/app/components/pages/recommendations';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Navigate to="/system-health" replace />} />
          <Route path="/system-health" element={<SystemHealthOverview />} />
          <Route path="/trends" element={<TrendsExplorer />} />
          <Route path="/operational-stress" element={<OperationalStress />} />
          <Route path="/priority-ranking" element={<PriorityRanking />} />
          <Route path="/recommendations" element={<Recommendations />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
