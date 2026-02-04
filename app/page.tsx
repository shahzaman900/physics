import Sidebar from '../components/Sidebar';
import ContentArea from '../components/ContentArea';

export default function Home() {
  return (
    <div style={{ display: 'flex', flexDirection: 'row' }}>
      <Sidebar />
      <ContentArea />
    </div>
  );
}
