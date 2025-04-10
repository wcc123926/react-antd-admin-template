import { Layout, theme } from "antd"
import { Link, Outlet } from "react-router-dom";
import AuthFooter from "./Footer/AuthFooter";
import { bgMainImg, logoImg } from "../assets";

const { Content } = Layout;

const AuthWrapper = () => {

    const {
        token: { colorBgLayout }
    } = theme.useToken();

    return (
        <div
            style={{ backgroundColor: colorBgLayout }}
            className="p-2"
        >
            <div
                style={{
                    backgroundImage: `url("${bgMainImg}")`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
                className="overflow-hidden rounded-lg w-full h-[600px] md:h-[550px] 2xl:h-[800px] relative duration-200"
            >
                <div className="absolute inset-0 z-[5] bg-black/30" />

                <div className="z-10 relative p-4">
                    <div className="w-fit">
                        <Link to={'/'} className="w-fit">
                            <img className="w-36 asp object-contain" src={logoImg} alt="Logo" />
                        </Link>
                    </div>
                    <div></div>

                </div>
            </div>

            <div className="z-10 w-full absolute top-[200px] 2xl:top-[280px] left-1/2 -translate-x-1/2">
                <Content>
                    <Outlet />
                </Content>

                <AuthFooter />
            </div>
        </div >
    )
}

export default AuthWrapper;
