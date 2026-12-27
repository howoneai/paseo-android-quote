import { androidSelection } from "./android";
import type { PluginClientContext } from "@getpaseo/plugin/client";
import { SideChatPanel } from "./side-chat-panel";
import { Platform } from "react-native";
import { messages } from "./messages";

export default function contribute(client: PluginClientContext) {
  if (Platform.OS !== "android") return () => {};
  const removePanel = client.addWorkspacePanel({
    id: "side-chat",
    title: messages.message("panelTitle"),
    icon: "MessagesSquare",
    context: "agent",
    locations: ["explorer", "workspace"],
    Component: SideChatPanel,
  });
  const stopAndroid = androidSelection(client);

  return () => {
    stopAndroid?.();

    removePanel();
  };
}
