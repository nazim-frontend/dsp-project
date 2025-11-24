import { Layout } from "antd";
import Slider from "../components/UI/Slider";
const { Content } = Layout;

export default function About() {
  return (
    <Layout className="site-layout">
      <Content>
        <h1>Welcome, About!</h1>
        <Slider />
      </Content>
    </Layout>
  );
}
