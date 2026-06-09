import Todos from "./Todos";
import Courses from "./Courses";
import Counter from "./counter";
import ChangeTheme from "./ChangeTheme";
import GoogleTabs from "./GoogleTabs";
import TodosCrud from "./TodosCrud";
import Button from "./Button";
export default function App() {
  return (
    <>
    <header>header</header>
      <Counter/>
      <ChangeTheme/>
      <GoogleTabs>GoogleTabs</GoogleTabs>
      <TodosCrud>TodosCrud</TodosCrud>
      <Button>Button</Button>
    </>
  );
}
