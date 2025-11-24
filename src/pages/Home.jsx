import { useEffect, useState } from "react";
import userService from "../services/userService";
import { Layout, Segmented, Tabs } from "antd";
import TableContent from "../components/UI/TableContent";
import GroupCards from "../components/UI/GroupCards";

const { Content } = Layout;

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeKey, setActiveKey] = useState("1");

  useEffect(() => {
    userService
      .getUsers()
      .then((data) => setProducts(Array.isArray(data) ? data : []))
      .catch((err) => setError(err.message || "Failed to load products"))
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (key) => {
    setActiveKey(key);
  };
  const items = [
    { key: "1", children: <TableContent /> },
    { key: "2", children: <TableContent /> },
  ];

  if (loading) return <div style={{ padding: 20 }}>Loading products…</div>;
  if (error)
    return <div style={{ padding: 20, color: "crimson" }}>Error: {error}</div>;
  if (!products.length)
    return <div style={{ padding: 20 }}>No products found.</div>;

  return (
    <Layout className="site-layout">
      <Content>
        <h1>Welcome, Paritosh!</h1>
        <GroupCards />
        <Segmented
          value={activeKey}
          onChange={handleChange}
          options={[
            { label: "Active Projects", value: "1" },
            { label: "Archived", value: "2" },
          ]}
          className="tabsSpace"
        />
        <Tabs
          activeKey={activeKey}
          items={items}
          onChange={handleChange}
          tabBarStyle={{ display: "none" }}
        />
      </Content>
    </Layout>
  );
}
