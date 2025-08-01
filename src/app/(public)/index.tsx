import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { GreetingCard } from "../../components/example";

export default function Page() {
  return (
    <SafeAreaView className="flex-1">
      <GreetingCard name="World" />
    </SafeAreaView>
  );
}
