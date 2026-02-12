import React, { useContext } from "react";
import { Layout, Badge, Button, Row, Col } from "antd";
import { ShoppingCartOutlined, UserOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import "./HeaderBar.css";

const { Header } = Layout;

function HeaderBar({ onSearch }) {
  const { cartCount } = useContext(CartContext);

  return (
    <Header className="header-container">
      <Row align="middle" justify="space-between" style={{ width: "100%" }}>
        
        <Col xs={16} sm={16} md={14} lg={16}>
          <div className="left-section">
            <Link to="/">
              <img
                src="/assets/images/logo.png"
                alt="Logo"
                className="logo-img"
                style={{ cursor: "pointer" }}
              />
            </Link>

            <input
              type="text"
              placeholder="Search movies..."
              className="search-input"
              onChange={(e) => onSearch(e.target.value)}
            />
          </div>
        </Col>

        <Col xs={8} sm={8} md={10} lg={8} style={{ textAlign: "right" }}>
          <div className="buttons-wrapper">
            <Link to="/login">
              <Button type="primary" icon={<UserOutlined />}>
                Login
              </Button>
            </Link>

            <Link to="/cart">
              <Badge
                count={cartCount}
                size="small"
                style={{ backgroundColor: "#f5222d" }}
              >
                <Button icon={<ShoppingCartOutlined />}>
                  Cart
                </Button>
              </Badge>
            </Link>
          </div>
        </Col>

      </Row>
    </Header>
  );
}

export default HeaderBar;
