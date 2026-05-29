import BasePage from "@/components/pages/BasePage";
import ThemedLink from "@/components/ThemedLink";

export default function HomeScreen() {
  return (
    <BasePage header="Home">
      <ThemedLink link={"/shoes/create"}>Create shoe</ThemedLink>
    </BasePage>
  );
}
