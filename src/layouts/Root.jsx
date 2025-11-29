import Header from "../components/header/Header";
import { Outlet, useNavigation } from "react-router";
import Footer from "../components/Footer";
import { ToastContainer } from "react-toastify";
import Loading from "../components/Loading";

const Root = () => {
  const navigation = useNavigation();

  return (
    <div className="bg-gray-50">
      <ToastContainer />
      <Header></Header>
      <main>
        {navigation.state === "loading" ? (
          <Loading></Loading>
        ) : (
          <Outlet></Outlet>
        )}
      </main>
      <Footer></Footer>
    </div>
  );
};

export default Root;
