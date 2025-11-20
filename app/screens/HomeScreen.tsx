import { Button } from '@react-navigation/elements';
import { router } from 'expo-router';
import { Text, View } from 'react-native';

export default function HomeScreen({ navigation }: any) {
  return (
    <View>
      <Text>Welcome to TrackCraft!</Text>
      <Button onPressIn={() => router.navigate('/screens/InventoryScreen')}>
        View Inventory
      </Button>
    </View>
  );
}
