import type { Metadata } from 'next';
import Panel from '@/components/admin/Panel';

export const metadata: Metadata = {
  title: 'Panel',
  robots: { index: false, follow: false },
};

/**
 * MAQUETA navegable del panel del nivel "Autónomo" (700 €).
 * No guarda nada: sirve para enseñarlo en la visita y validar el flujo antes de construir el backend.
 * La arquitectura propuesta está en docs/PANEL_ADMIN.md.
 */
export default function AdminPage() {
  return <Panel />;
}
