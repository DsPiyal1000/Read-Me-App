import Header from '../components/Header'
import SearchBar from '../components/SearchBar'
import SuggestedTopics from '../components/SuggestedTopics'
import CastList from '../components/CastList'
import { AppProvider, useApp } from '../contexts/AppContext'
import { useTopicCasts } from '../hooks/useTopicCasts'
import ApiKeyWarning from '../components/ApiKeyWarning'
import { sdk } from '@farcaster/miniapp-sdk';
import { useEffect } from 'react';

function Main(){
      useEffect(() => {
        sdk.actions.ready();
    }, []);

  const { selectedTopic } = useApp()
  const { casts, loading, error } = useTopicCasts(selectedTopic)

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-6">
      <Header />
      <ApiKeyWarning />
      <SearchBar />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1">
          <SuggestedTopics />
        </div>
        <div className="md:col-span-2">
          <CastList casts={casts} loading={loading} error={error} topic={selectedTopic} />
        </div>
      </div>
    </div>
  )
}

export default function App(){
  return (
    <AppProvider>
      <Main />
    </AppProvider>
  )
}
