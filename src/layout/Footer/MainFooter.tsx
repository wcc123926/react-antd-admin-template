import { Layout, Typography } from "antd";
import { Link } from "react-router-dom";

const { Text } = Typography;
const { Footer } = Layout;


const links = [
    { label: "About Us", path: "/about" },
    { label: "Blog", path: "/blog" },
];

const MainFooter = () => {
    return (
        <>
            <Footer style={{ padding: "0.75rem 0.5rem", backgroundColor: "transparent" }}>
                <div className="w-full flex flex-wrap justify-around lg:justify-between items-center gap-x-3">

                    <div className="flex justify-center items-center">
                        <Text type="secondary" className="text-center !text-base">
                            © 2025, made by  <a target="_blank" rel="noopener" href={"https://github.com/ChaiKeshab/"}>
                                <Text className="!text-base cursor-pointer hover:text-gray-800">
                                    ChaiKeshab
                                </Text>
                            </a> for  template.
                        </Text>
                    </div>

                    <div>
                        <ul className="flex flex-wrap justify-center gap-x-6">
                            <li>
                                <a target="_blank" rel="noopener" href={"https://github.com/ChaiKeshab/"}>
                                    <Text type="secondary" className="!text-base cursor-pointer hover:text-gray-800">
                                        ChaiKeshab
                                    </Text>
                                </a>
                            </li>
                            {links.map(({ label, path }) => (
                                <li key={label}>
                                    <Link to={path}>
                                        <Text type="secondary" className="!text-base cursor-pointer hover:text-gray-800">
                                            {label}
                                        </Text>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </Footer >
        </>
    )
}

export default MainFooter