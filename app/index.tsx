import { Text, View } from "react-native";
import 'react-native-gesture-handler';
import 'react-native-reanimated';

export default function Index() {
  // Start
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Edit app/index.tsx to edit this screen.</Text>
    </View>
  );
}