import { useEffect, useState } from "react";
import { Layout } from "antd";
import HeaderBar from "../components/HeaderBar";
import BannerCarousel from "../components/BannerCarousel";
import RecommendedMovies from "../components/RecommendedMovies";
import Footer from "../components/Footer"; 

const { Content } = Layout;

function Home() {

  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);

  useEffect(() => {
    fetch("https://backend-crud-one.vercel.app/product")
      .then((res) => res.json())
      .then((data) => setMovies(data))
      .catch((err) => console.log(err));
  }, []);

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().startsWith(search.trim().toLowerCase())
  );

  return (
    <Layout style={{ minHeight: "100vh" }}>
      
      <HeaderBar onSearch={setSearch} cartCount={cart.length} />

      <Content>
        <BannerCarousel />

        <div style={{ padding: "20px" }}>
          <RecommendedMovies
            movies={filteredMovies}
            cart={cart}
            setCart={setCart}
          />
        </div>
      </Content>

     
      <Footer />

    </Layout>
  );
}

export default Home;
