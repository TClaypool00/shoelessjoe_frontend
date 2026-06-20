import BasePage from "@/components/pages/BasePage";
import ThemedLink from "@/components/ThemedLink";

const IndexScreen = () => {
  return (
    <BasePage header="Home">
      <ThemedLink link={"/shoes/create"}>Create shoe</ThemedLink>
      <ThemedLink link={"/shoes"}>My shoes</ThemedLink>
    </BasePage>
  );
};

export default IndexScreen;
