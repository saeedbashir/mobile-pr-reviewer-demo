import React, { useEffect, useState } from 'react';
import { AppState, Text, View } from 'react-native';
import { fetchOrderStatus } from './api';

export function OrderStatus({ orderId }: { orderId: string }) {
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    fetchOrderStatus(orderId).then(setStatus);

    // Refresh when the user returns to the app.
    AppState.addEventListener('change', (state) => {
      if (state === 'active') fetchOrderStatus(orderId).then(setStatus);
    });
  }, [orderId]);

  return (
    <View>
      <Text>Order {orderId}: {status}</Text>
    </View>
  );
}
