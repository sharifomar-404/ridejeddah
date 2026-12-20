import { Info } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

// Thin strip at the very top so nobody mistakes this for a real company
function DemoBanner() {
  const { t } = useLanguage();

  return (
    <div className="bg-ink px-4 py-2 text-center text-xs font-medium text-paper">
      <Info className="me-1.5 inline h-3.5 w-3.5 align-[-2px]" aria-hidden="true" />
      {t('demo.banner')}
    </div>
  );
}

export default DemoBanner;
