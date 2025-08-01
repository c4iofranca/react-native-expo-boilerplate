import React from "react";
import { View, Text } from "react-native";

/**
 * Props for the GreetingCard component.
 */
interface GreetingCardProps {
  /**
   * The name of the person to greet.
   */
  name: string;

  /**
   * A custom message to display below the greeting.
   * If not provided, a default message is shown.
   */
  message?: string;
}

/**
 * A simple component that displays a greeting card with a name and an optional message.
 *
 * @param {GreetingCardProps} props - Props containing the name and optional message.
 * @returns {JSX.Element} A styled greeting card.
 *
 * @example
 * <GreetingCard name="Alice" message="Welcome to the app!" />
 */
export function GreetingCard({
  name,
  message,
}: GreetingCardProps): JSX.Element {
  return (
    <View className="p-4 bg-[#F1F1F1] border rounded-xl items-center shadow-black">
      <Text className="text-xl font-bold">Hello, {name}!</Text>
      <Text className="text-base mt-1">{message || "Have a great day!"}</Text>
    </View>
  );
}
