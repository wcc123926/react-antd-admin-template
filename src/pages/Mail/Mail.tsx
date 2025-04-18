import React, { Suspense, useEffect } from "react";
import { Layout, theme } from "antd";
import { useAppDispatch } from "../../redux/store";
import { menuCollapse } from "../../redux/slices/storageSlice";
import SuspenseLoading from "../../components/Loading/SuspenseLoading";

const MailFilters = React.lazy(() => import("./components/MailFilters"));
const MailListing = React.lazy(() => import("./components/MailListing"));

const { Content } = Layout;

const Mail = () => {

    const dispatch = useAppDispatch();
    const {
        token: {
            colorBgContainer,
            colorBgLayout,
            colorBorder,
        }
    } = theme.useToken();

    useEffect(() => {
        dispatch(menuCollapse(true))
    }, [dispatch])


    return (
        <>
            {/* LG Screen contents */}
            {/*Components which doesn't pass through HeaderComp component need to import Content for <main> tag */}
            <Content style={{
                margin: 0,
                padding: 0,
                backgroundColor: colorBgLayout,
            }}
                className="!hidden lg:!flex justify-center items-start w-full overflow-auto"
            >
                <div style={{ borderColor: colorBorder }} className="w-[256px] h-full">
                    <Suspense fallback={<SuspenseLoading />}>
                        <MailFilters />
                    </Suspense>
                </div>
                <div style={{ borderColor: colorBorder }} className="reduce-userlist-width flex-grow flex justify-center items-start divide-x ">
                    <div style={{ borderColor: colorBorder }} className={`w-full min-w-[400px] duration-150`}>
                        <Suspense fallback={<SuspenseLoading />}>
                            <MailListing />
                        </Suspense>
                    </div>
                </div>
            </Content >


            {/* BELOW LG SCREEN CONTENTS */}
            <Content style={{
                margin: 0,
                padding: 0,
                backgroundColor: colorBgContainer,
            }}
                className="w-full lg:!hidden content-responsive-height overflow-auto"
            >
                <Layout style={{ borderColor: colorBorder }} className="w-full h-full">
                    <Suspense fallback={<SuspenseLoading />}>
                        <MailListing />
                    </Suspense>
                </Layout>

            </Content >

        </>
    )
}

export default Mail
