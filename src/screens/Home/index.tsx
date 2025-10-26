/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { View, Button, Text } from 'react-native';
import { loadMicrofrontend } from '@/microfrontends/loader';

export default function Home() {
  const [status, setStatus] = React.useState('Idle');

  const handleLoad = async () => {
    try {
      setStatus('Downloading...');
      const code = await loadMicrofrontend('SuperAppOne');
      setStatus(`Loaded ${code.length} chars`);
    } catch (err) {
      setStatus('Error: ' + (err as Error).message);
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Button title="Load SuperAppOne" onPress={handleLoad} />
      <Text>{status}</Text>
    </View>
  );
}
