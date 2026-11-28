import React, { useState } from 'react';
import { Text, View } from 'react-native';

export function OrderStatus({ orderId }: { orderId: string }) {
  const [status, setStatus] = useState('loading');

  return (
    <View>
      <Text>Order {orderId}: {status}</Text>
    </View>
  );
}
