import Card from "./components/Card";
import "./App.css";
import Footer from "./components/Footer";
import Button from "./components/Button";
import Navbar from "./components/Navabar";
import Profile from "./components/Profile";
import Counter from "./components/Counter";
import Message from "./components/Message";
import List from "./components/List";
import Dashboard from "./components/Dashboard";
import BlogPost from "./components/BlogPost";
import CounterMessage from "./usestate/CounterMessage";
import ToggleText from "./usestate/ToggleText";
import ChangeColor from "./usestate/ChangeColor";
import Input from "./usestate/Input";
import Products from "./useEffect/Products";
import TodoList from "./usestate/TodoList";
import CharCounterSimple from "./usestate/CharCounterSimple";
import PasswordToggle from "./usestate/PasswordToggle";
import ThemeSwitcher from "./usestate/ThemeSwitcher";
import ShoppingCart from "./usestate/ShoppingCart";
import Tabs from "./usestate/Tabs";
import Accordion from "./usestate/Accordion";
import UseEffect from "./useEffect/UseEffect";
import FormLocalstorage from "./useEffect/FormLocalstorage";
import FetchData from "./useEffect/FetchData";
import WindowWidth from "./useEffect/WindowWidth";
import IntervalCounter from "./useEffect/IntervalCounter";
import Dependency from "./useEffect/Dependency";
import KeydownListner from "./useEffect/KeydownListner";
import ArrayRemove from "./usestate/ArrayRemove";
import ArrayUpdate from "./usestate/ArrayUpdate";
import FavoriteList from "./usestate/FavoriteList";
import FilterSearch from "./usestate/FilterSearch";
import UndoExample from "./usestate/UndoExample";
import NestedObjectUpdate from "./usestate/NestedObjectUpdate";
import DynamicForm from "./usestate/DynamicForm";
import UseRef from "./useRef/UseRef";
import Timer from "./useRef/Timer";
import CountRef from "./useRef/CountRef";
import CounterPrevious from "./useRef/CounterPrevious";
import UncontrolledForm from "./useRef/UncontrolledForm";
import RenderCounter from "./useRef/RenderCounter";
import VideoPlayer from "./useRef/VideoPlayer";
import MeasureBox from "./useRef/MeasureBox";
import ChatBox from "./useRef/ChatBox";
import DebouncedSearch from "./useRef/DebouncedSearch";
import DrawingBoard from "./useRef/DrawingBoard";
import UseReducer from "./useReducer/UseReducer";
import TodoApp from "./useReducer/TodoApp";
import FormApp from "./useReducer/FormApp";
import ShoppingCartItem from "./useReducer/ShoppingCartItem";
import ThemeToggle from "./useReducer/ThemeToggle";
import AuthApp from "./useReducer/AuthApp";
import ModalApp from "./useReducer/ModalApp";
import ApiExample from "./useReducer/ApiExample";
import TextEditor from "./useReducer/TextEditor";
import Stepper from "./useReducer/Stepper";
import Parent from "./reactMemo/Parent";
import MemoizedParent from "./reactMemo/MemoizedParent";
import Parent1 from "./reactMemo/Parent1";
import TodoList1 from "./reactMemo/TodoList1";
import LargeList from "./reactMemo/LargeList";
import Parent2 from "./reactMemo/Parent2";
import CountMemo from "./reactMemo/CountMemo";
import ParentApp from "./reactMemo/ParentApp";
import ReactMemo from "./reactMemo/ReactMemo";
import TreeNode from "./reactMemo/TreeNode";
import UseMemo from "./useMemo/UseMemo";
import UserList from "./useMemo/UserList";
import SortedUserList from "./useMemo/SortedUserList";
import Concatenation from "./useMemo/Concatenation";
import ParentMemo from "./useMemo/ParentMemo";
import MemoizedChartApp from "./useMemo/MemoizedChartApp";
import ShoppingCartMemo from "./useMemo/ShoppingCartMemo";
import MemoizedTheme from "./useMemo/MemoizedTheme";
import PerformanceMemo from "./useMemo/PerformanceMemo";
import PerformanceWithMemo from "./useMemo/PerformanceWithMemo";
import UseCallback from "./useCallback/UseCallback";
import ButtonClickHandler from "./useCallback/ButtonClickHandler";
import UseDebounce from "./useCallback/UseDebounce";
import SearchBox from "./useCallback/SearchBox";
import ButtonClick from "./useCallback/ButtonClick";
import DataFetcher from "./useCallback/DataFetcher";
import Form from "./useCallback/Form";
import FormInput from "./useCallback/FormInput";
import PaginationParent from "./useCallback/PaginationParent";
import DragDropExample from "./useCallback/DragDropExample";
import ToggleWrapper from "./useCallback/ToggleWrapper";
import { ThemedComponent, ThemeProvider } from "./context api/ThemedComponent";
import CustomHook from "./custom hooks/CustomHook";
import LocalStorage from "./custom hooks/LocalStorage";
import WindowSize from "./custom hooks/WindowSize";
import UsePrevious from "./custom hooks/UsePrevious";
import ToggleExample from "./custom hooks/ToggleExample";
import ModalExample from "./custom hooks/ModalExample";
import CounterExample from "./custom hooks/CounterExample";
import DarkMode from "./custom hooks/DarkMode";
import FormValidate from "./custom hooks/FormValidate";
import UserContext from "./context api/UserContext";
import ParentContext from "./context api/ParentContext";
// import { useState } from "react";
import ThemeContext from "./context api/ThemeContext";
import ToggleParent from "./context api/ToggleParent";
import ContextUser from "./context api/ContextUser";
import NavbarContext from "./context api/NavbarContext";
import ProfileContext from "./context api/ProfileContext";
import LanguageProvider from "./context api/LanguageProvider";
import Header from "./context api/Header";
import Content from "./context api/Content";
import LanguageButton from "./context api/LanguageButton";
import CartProvider from "./context api/CartProvider";
import AddItemButton from "./context api/AddItemButton";
import CartDisplay from "./context api/CartDisplay";
import NotificationProvider from "./context api/NotificationProvider";
import ExampleComponent from "./context api/ExampleComponent";
import SettingsProvider from "./context api/SettingsProvider";
import SettingsDisplay from "./context api/SettingsDisplay";
import SettingsControls from "./context api/SettingsControls";
import CombinedProvider from "./context api/CombinedProvider";
import NavbarToggle from "./context api/NavbarToggle";
import ProfileDisplay from "./context api/ProfileDisplay";
function App() {
  // const product1 = { id: 1, name: "Laptop", price: 1200 };
  // const product2 = { id: 2, name: "Phone", price: 800 };
  // const[user,setUser]=useState({name:"vinay",loggedIn:true})

  // const [theme, setTheme] = useState("light");
  // const toggleTheme = () => {
  //   setTheme((prev) => (prev === "light" ? "dark" : "light"));
  // };
  // const name = "vinay";
  // const [count, setCount] = useState(0);
  // const onCount = () => {
  //   setCount(count + 1);
  // };
  // const fruits = ["apple", "banana", "orange", "kiwi"];
  // const user = [
  //   { id: 1, name: "john", age: 25 },
  //   { id: 2, name: "Sarah", age: 30 },
  //   { id: 3, name: "Mike", age: 28 },
  // ];
  // const person = [{ name: "vinay", role: "frontend developer" }];

  // const mockSearch = (q) => {
  // console.log("Searching for:", q); // replace with fetch/api call

  return (
    <>
      {/* <UserContext.Provider value={{ name, count, onCount }}>
        <ParentContext name={name} />
      </UserContext.Provider>
      <ThemeContext.Provider value={{ theme, toggleTheme }}>
        <ToggleParent />
      </ThemeContext.Provider> */}
      {/* <ContextUser.Provider value={{ user, setUser }}>
         <NavbarContext/>
         <ProfileContext/>
     </ContextUser.Provider> */}
      {/* <LanguageProvider>
           <Header />
           <Content />
           <LanguageButton />
         </LanguageProvider> */}
      {/* <CartProvider>
      <h1>My Store</h1>
      <AddItemButton item={product1} />
      <AddItemButton item={product2} />
      <CartDisplay />
    </CartProvider> */}
      {/* <NotificationProvider>
      <ExampleComponent/>
    </NotificationProvider> */}
      {/* <SettingsProvider>
      <SettingsDisplay/>
      <SettingsControls/>
    </SettingsProvider> */}
      {/* <CombinedProvider>
      <div style={{ padding: "20px" }}>
        <h1> Multiple Context Example — Theme + Auth</h1>
        <NavbarToggle />
        <ProfileDisplay />
      </div>
    </CombinedProvider> */}
      <Navbar  /> 
      {/* <Header />
      <Card title="hello">
        <p>it is inside the card</p>
      </Card>
      <Profile
        name="vinay"
        imageUrl="https://t4.ftcdn.net/jpg/06/78/51/55/240_F_678515518_mBTG4aFYf8VCVWTL75PVaiMQhigbhhlY.jpg"
      />  */}
      {/* <Counter countNumber={6} />
      <Message text="hello react" obj={user} />
      <Button bgcolor="orange" data={person} /> 
      <List items={fruits} /> */}
      {/* <Input />
      <TodoList/>
      <CharCounterSimple/>
      <PasswordToggle/>
      <ThemeSwitcher/>
      <ShoppingCart/>
      <Tabs/>
      <Accordion/>
      <UseEffect/>
      <FormLocalstorage/> */}
      {/* <FetchData/> */}
      {/* <WindowWidth/>
      <IntervalCounter/> */}
      {/* <Dependency/>
      <KeydownListner/> */}
      {/* <ArrayRemove/>
      <ArrayUpdate/>
      <ArrayToggle/> */}
      {/* <FavoriteList/> */}
      {/* <FilterSearch/>
      <UndoExample/>
      <NestedObjectUpdate/>
      <DynamicForm/> */}
      {/* <Products /> */}
      {/* <CounterMessage/>
      <ToggleText/>
      <ChangeColor/>
      <BlogPost
        title="react"
        subtitle="props"
        content="hello props are you working"
      />
      <Dashboard />
      <Footer />  */}
      {/* <UseRef/>
       <Timer/>
       <CountRef/>
       <CounterPrevious/>
       <UncontrolledForm/> */}
      {/* <RenderCounter/>
       <VideoPlayer/> */}
      {/* <MeasureBox/>
       <ChatBox/> */}
      {/* <DebouncedSearch onSearch={mockSearch} delay={600}/>
      <DrawingBoard/> */}
      {/* <UseReducer/> */}
      {/* <TodoApp/> */}
      {/* <FormApp/> */}
      {/* <ShoppingCartItem/> */}
      {/* <ThemeToggle/> */}
      {/* <AuthApp/> */}
      {/* <ModalApp/> */}
      {/* <ApiExample/> */}
      {/* <TextEditor/> */}
      {/* <Stepper/> */}
      {/* <Parent/> */}
      {/* <MemoizedParent/> */}
      {/* <Parent1/> */}
      {/* <TodoList1/> */}
      {/* <LargeList/> */}
      {/* <Parent2/> */}
      {/* <CountMemo/> */}
      {/* <ParentApp/> */}
      {/* <ReactMemo/> */}
      {/* <TreeNode/> */}
      {/* <UseMemo/> */}
      {/* <UserList/> */}
      {/* <SortedUserList/> */}
      {/* <Concatenation/> */}
      {/* <ParentMemo/> */}
      {/* <MemoizedChartApp/> */}
      {/* <ShoppingCartMemo/> */}
      {/* <MemoizedTheme/> */}
      {/* <PerformanceMemo/>
      <PerformanceWithMemo/> */}
      {/* <UseCallback/> */}
      {/* <ButtonClickHandler/> */}
      {/* <SearchBox/> */}
      {/* <ButtonClick/> */}
      {/* <DataFetcher/> */}
      {/* <Form /> */}
      {/* <FormInput/> */}
      {/* <PaginationParent/> */}
      {/* <DragDropExample/> */}
      {/* <ToggleWrapper/> */}
      {/* <ThemeProvider>
        <ThemedComponent />
      </ThemeProvider> */}
      {/* <CustomHook/> */}
      {/* <LocalStorage/> */}
      {/* <WindowSize/> */}
      {/* <UsePrevious/> */}
      {/* <DebouncedSearch/> */}
      {/* <ToggleExample/> */}
      {/* <ModalExample/> */}
      {/* <CounterExample/> */}
      {/* <DarkMode/> */}
      {/* <FormValidate/> */}
      
    </>
  );
}
export default App;
