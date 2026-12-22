import { useSite } from '../App.jsx';
import { ScrollWords } from '../components/ui.jsx';

export default function Statement() {
  const { t } = useSite();
  return (
    <section className="pad wrap statement-sec">
      <ScrollWords text={t.statement} className="statement" />
    </section>
  );
}
