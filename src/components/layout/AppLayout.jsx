import Sidebar from './Sidebar';
import ChatArea from '../chat/ChatArea';
import ContextPanel from '../context/ContextPanel';
import SettingsModal from './SettingsModal';
import { useApp } from '../../context/AppContext';
import './AppLayout.css';

export default function AppLayout() {
  const { activeConversation } = useApp();

  return (
    <div className="app-layout">
      <Sidebar />
      <ChatArea />
      <ContextPanel context={activeConversation?.context} />
      <SettingsModal />
    </div>
  );
}
